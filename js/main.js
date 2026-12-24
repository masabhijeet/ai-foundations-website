(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  /* ---------- Mobile menu ---------- */
  const menuToggle = $("menu-toggle");
  const mobileMenu = $("mobile-menu");

  function setMenu(open) {
    mobileMenu.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.innerHTML = icon(open ? "close" : "menu");
  }
  menuToggle.addEventListener("click", () => setMenu(mobileMenu.hidden));
  mobileMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  /* ---------- Tool strip (rendered twice for a seamless loop) ---------- */
  const toolItems = TOOLS.map((tool) =>
    `<li class="glass"><img class="brand" src="${tool.logo}" alt="" width="24" height="24">${tool.name}</li>`
  ).join("");
  $("tools").innerHTML = `<ul>${toolItems}</ul><ul aria-hidden="true">${toolItems}</ul>`;

  /* ---------- Curriculum: one session open at a time ---------- */
  const sessionsEl = $("sessions");
  sessionsEl.innerHTML = SESSIONS.map(([number, title, text]) => `
    <article class="session">
      <button type="button" aria-expanded="false" aria-controls="session-${number}">
        <span class="session-number">${number}</span>
        <span class="session-title">${escapeHtml(title)}</span>
        ${icon("chevron")}
      </button>
      <p id="session-${number}" hidden>${escapeHtml(text)}</p>
    </article>`).join("");

  function openSession(target) {
    for (const article of sessionsEl.children) {
      const open = article === target;
      article.classList.toggle("open", open);
      article.querySelector("button").setAttribute("aria-expanded", String(open));
      article.querySelector("p").hidden = !open;
    }
  }
  sessionsEl.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const article = button.parentElement;
    openSession(article.classList.contains("open") ? null : article);
  });
  openSession(sessionsEl.firstElementChild);

  /* ---------- Packages ---------- */
  let selectedPackage = PACKAGES[0];
  const packagesEl = $("packages");
  packagesEl.innerHTML = PACKAGES.map((item, index) => `
    <article class="package${item.recommended ? " recommended" : ""}">
      <div class="package-top">
        <span class="mono-label">Package ${String.fromCharCode(65 + index)}</span>
        ${item.recommended ? '<span class="badge">Recommended</span>' : ""}
      </div>
      <h3>${item.name}</h3>
      <div class="package-price"><span>AED</span><strong>${item.price}</strong></div>
      <p class="package-summary">${item.summary}</p>
      <ul>${item.features.map((feature) => `<li>${icon("check")}<span>${feature}</span></li>`).join("")}</ul>
      <button class="btn ${item.recommended ? "btn-neon" : "btn-glass"}" type="button" data-package="${item.id}" aria-label="Choose ${item.name}">Choose package</button>
    </article>`).join("");

  packagesEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-package]");
    if (!button) return;
    selectedPackage = PACKAGES.find((item) => item.id === button.dataset.package);
    $("selected-name").textContent = selectedPackage.name;
    $("selected-price").textContent = `AED ${selectedPackage.price}`;
    $("register").scrollIntoView();
  });

  /* ---------- Corporate trainings ---------- */
  const trainingsEl = $("trainings");
  const trainingSelect = $("training-select");
  trainingsEl.innerHTML = TRAININGS.map((item) => `
    <article class="glass training">
      <span class="mono-label">${escapeHtml(item.audience)}</span>
      <h3>${escapeHtml(item.name)}</h3>
      <p>${escapeHtml(item.summary)}</p>
      <button class="btn btn-glass" type="button" data-training="${item.id}" aria-label="Request ${escapeHtml(item.name)}">Request training</button>
    </article>`).join("");
  trainingSelect.insertAdjacentHTML("beforeend",
    TRAININGS.map((item) => `<option value="${item.id}">${escapeHtml(item.name)}</option>`).join("") +
    '<option value="not-sure">Not sure yet</option>');

  trainingsEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-training]");
    if (!button) return;
    trainingSelect.value = button.dataset.training;
    $("training-register").scrollIntoView();
  });

  /* ---------- Forms: save to Supabase, then show the success panel ---------- */
  function setupForm({ form, success, again, table, minimums, toRow }) {
    const submitButton = form.querySelector("[type=submit]");
    const submitLabel = submitButton.querySelector("span");
    const idleText = submitLabel.textContent;
    const errorEl = form.querySelector(".form-error");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const value = (name) => String(data.get(name) ?? "").trim();
      errorEl.hidden = true;

      // The browser checks required fields; this catches entries that are only spaces.
      if (Object.entries(minimums).some(([name, length]) => value(name).length < length)) {
        errorEl.hidden = false;
        return;
      }

      submitButton.disabled = true;
      submitLabel.textContent = "Sending…";
      try {
        const response = await fetch(`${CONFIG.supabaseUrl}/rest/v1/${table}`, {
          method: "POST",
          headers: {
            apikey: CONFIG.supabaseKey,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify(toRow(value)),
        });
        if (!response.ok) throw new Error(`Submission failed (${response.status})`);
        form.reset();
        form.hidden = true;
        success.hidden = false;
        success.focus();
      } catch (error) {
        console.error(error);
        errorEl.hidden = false;
      } finally {
        submitButton.disabled = false;
        submitLabel.textContent = idleText;
      }
    });

    again.addEventListener("click", () => {
      success.hidden = true;
      form.hidden = false;
      form.elements.fullName.focus();
    });
  }

  setupForm({
    form: $("registration-form"),
    success: $("form-success"),
    again: $("register-another"),
    table: "course_registrations",
    minimums: { fullName: 2, phone: 7 },
    toRow: (value) => ({
      full_name: value("fullName"),
      email: value("email"),
      phone: value("phone"),
      learner_type: value("learnerType"),
      package: selectedPackage.id,
      age_range: value("ageRange"),
      ai_experience: value("aiExperience"),
      preferred_contact: value("preferredContact"),
      goals: value("goals") || null,
      schedule_notes: value("scheduleNotes") || null,
    }),
  });

  setupForm({
    form: $("training-form"),
    success: $("training-success"),
    again: $("training-another"),
    table: "training_enquiries",
    minimums: { fullName: 2, organisation: 2, phone: 7 },
    toRow: (value) => ({
      full_name: value("fullName"),
      email: value("email"),
      phone: value("phone"),
      organisation: value("organisation"),
      training: value("training"),
      format: value("format"),
      group_size: value("groupSize"),
      preferred_date: value("preferredDate") || null,
      message: value("message") || null,
    }),
  });
})();
