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
    choose(`course:${button.dataset.package}`);
  });

  /* ---------- Corporate trainings ---------- */
  const trainingsEl = $("trainings");
  const checklist = (items) => `<ul>${items.map((item) => `<li>${icon("check")}<span>${escapeHtml(item)}</span></li>`).join("")}</ul>`;
  trainingsEl.innerHTML = TRAININGS.map((item) => `
    <article class="glass training">
      <div class="training-intro">
        <span class="mono-label">${escapeHtml(item.audience)}</span>
        <h3>${escapeHtml(item.name)}</h3>
        ${item.description.map((text) => `<p>${escapeHtml(text)}</p>`).join("")}
        <button class="btn btn-glass" type="button" data-training="${item.id}" aria-label="Register for ${escapeHtml(item.name)}">Register for this training</button>
      </div>
      <div><h4>What it covers</h4>${checklist(item.covers)}</div>
      <div><h4>What you get</h4>${checklist(item.outcomes)}</div>
    </article>`).join("");

  trainingsEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-training]");
    if (button) choose(`training:${button.dataset.training}`);
  });

  /* ---------- Registration: one form for the course and the trainings ---------- */
  const form = $("registration-form");
  const choiceEl = $("choice");
  const submitButton = form.querySelector("[type=submit]");
  const submitText = $("submit-label").textContent;

  // Option values look like "course:foundation" or "training:student-workshops".
  choiceEl.innerHTML = `
    <optgroup label="The AI Masterclass">
      ${PACKAGES.map((item) => `<option value="course:${item.id}">AI Masterclass: ${item.name} (AED ${item.price})</option>`).join("")}
    </optgroup>
    <optgroup label="Corporate and group training">
      ${TRAININGS.map((item) => `<option value="training:${item.id}">${escapeHtml(item.name)}</option>`).join("")}
      <option value="training:not-sure">Team training: not sure which yet</option>
    </optgroup>`;

  function showChoice() {
    const [type, id] = choiceEl.value.split(":");
    const isCourse = type === "course";
    const item = (isCourse ? PACKAGES : TRAININGS).find((entry) => entry.id === id);
    $("selected-name").textContent = item ? item.name : "Team training";
    $("selected-price").textContent = isCourse ? `AED ${item.price}` : "Fee on request";
    // A disabled fieldset is skipped by both validation and FormData.
    for (const [fieldset, active] of [[$("course-fields"), isCourse], [$("training-fields"), !isCourse]]) {
      fieldset.hidden = !active;
      fieldset.disabled = !active;
    }
    $("form-error").hidden = true;
  }

  function showForm() {
    $("form-success").hidden = true;
    form.hidden = false;
  }

  function choose(value) {
    showForm();
    choiceEl.value = value;
    showChoice();
    $("register").scrollIntoView();
  }

  choiceEl.addEventListener("change", showChoice);
  showChoice();

  function buildEntry(value) {
    const [type, id] = value("choice").split(":");
    const person = { full_name: value("fullName"), email: value("email"), phone: value("phone") };
    if (type === "course") {
      return {
        table: "course_registrations",
        row: {
          ...person,
          package: id,
          learner_type: value("learnerType"),
          age_range: value("ageRange"),
          ai_experience: value("aiExperience"),
          preferred_contact: value("preferredContact"),
          goals: value("goals") || null,
          schedule_notes: value("scheduleNotes") || null,
        },
      };
    }
    return {
      table: "training_enquiries",
      row: {
        ...person,
        training: id,
        organisation: value("organisation"),
        group_size: value("groupSize"),
        format: value("format"),
        preferred_date: value("preferredDate") || null,
        message: value("message") || null,
      },
    };
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const value = (name) => String(data.get(name) ?? "").trim();
    const { table, row } = buildEntry(value);
    $("form-error").hidden = true;

    // The browser checks required fields; this catches entries that are only spaces.
    if (row.full_name.length < 2 || row.phone.length < 7 || (row.organisation ?? "ok").length < 2) {
      $("form-error").hidden = false;
      return;
    }

    submitButton.disabled = true;
    $("submit-label").textContent = "Sending…";
    try {
      const response = await fetch(`${CONFIG.supabaseUrl}/rest/v1/${table}`, {
        method: "POST",
        headers: {
          apikey: CONFIG.supabaseKey,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(row),
      });
      if (!response.ok) throw new Error(`Registration failed (${response.status})`);
      form.reset();
      showChoice();
      form.hidden = true;
      $("form-success").hidden = false;
      $("form-success").focus();
    } catch (error) {
      console.error(error);
      $("form-error").hidden = false;
    } finally {
      submitButton.disabled = false;
      $("submit-label").textContent = submitText;
    }
  });

  $("register-another").addEventListener("click", () => {
    showForm();
    choiceEl.focus();
  });
})();
