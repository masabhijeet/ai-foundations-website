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
  const toolItems = TOOLS.map((tool) => {
    const mark = tool.icon
      ? `<svg class="brand" viewBox="0 0 24 24" aria-hidden="true"><path d="${tool.icon}"/></svg>`
      : `<span class="brand" aria-hidden="true">${tool.glyph}</span>`;
    return `<li class="glass">${mark}${tool.name}</li>`;
  }).join("");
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

  /* ---------- Registration form ---------- */
  const form = $("registration-form");
  const submitButton = form.querySelector("[type=submit]");

  function setSubmitting(submitting) {
    submitButton.disabled = submitting;
    $("submit-label").textContent = submitting ? "Sending registration…" : "Submit registration enquiry";
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const value = (name) => String(data.get(name) ?? "").trim();
    $("form-error").hidden = true;

    // The browser checks required fields; this catches entries that are only spaces.
    if (value("fullName").length < 2 || value("phone").length < 7) {
      $("form-error").hidden = false;
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${CONFIG.supabaseUrl}/rest/v1/course_registrations`, {
        method: "POST",
        headers: {
          apikey: CONFIG.supabaseKey,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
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
      if (!response.ok) throw new Error(`Registration failed (${response.status})`);
      form.reset();
      form.hidden = true;
      $("form-success").hidden = false;
      $("form-success").focus();
    } catch (error) {
      console.error(error);
      $("form-error").hidden = false;
    } finally {
      setSubmitting(false);
    }
  });

  $("register-another").addEventListener("click", () => {
    $("form-success").hidden = true;
    form.hidden = false;
    form.elements.fullName.focus();
  });
})();
