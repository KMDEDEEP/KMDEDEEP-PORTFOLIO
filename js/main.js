/* ==========================================================================
   PORTFOLIO INTERACTIVITY — K M DEDEEP
   Pure Vanilla JavaScript | Zero Frameworks | Accessible & Fast
   ========================================================================== */

(function () {
  "use strict";

  const THEME_STORAGE_KEY = "portfolio-theme";
  const ICONS = {
    brain:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 3a3.5 3.5 0 0 0-3.3 2.35A3.5 3.5 0 0 0 4 8.6a3.5 3.5 0 0 0 .6 6.85A3.5 3.5 0 0 0 8 20.5a3.5 3.5 0 0 0 4-1.75V4.75A3.5 3.5 0 0 0 9.5 3Z"></path><path d="M14.5 3a3.5 3.5 0 0 1 3.3 2.35A3.5 3.5 0 0 1 20 8.6a3.5 3.5 0 0 1-.6 6.85A3.5 3.5 0 0 1 16 20.5a3.5 3.5 0 0 1-4-1.75V4.75A3.5 3.5 0 0 1 14.5 3Z"></path></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
    cap:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5Z"></path><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"></path></svg>',
    award:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="5"></circle><path d="M8.5 13 7 21l5-3 5 3-1.5-8"></path></svg>',
    spark:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Z"></path></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>'
  };

  /* Helper to create elements cleanly without raw HTML injection */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  /* ------------------------------------------------------------------------
     1. Toast Feedback Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     2. Populate Sections from PORTFOLIO_DATA (js/data.js)
     ------------------------------------------------------------------------ */
  function hydrateProfile() {
    if (typeof PORTFOLIO_DATA === "undefined") return;
    const { profile, aboutParagraphs, highlights, socialLinks } = PORTFOLIO_DATA;

    document.querySelectorAll("[data-bind]").forEach((node) => {
      const key = node.getAttribute("data-bind");
      if (profile[key]) {
        node.textContent = profile[key];
      }
    });

    const emailHref = `mailto:${profile.email}`;
    document.querySelectorAll("[data-bind-href='emailHref']").forEach((node) => {
      node.setAttribute("href", emailHref);
    });

    const aboutWrap = document.getElementById("about-paragraphs");
    if (aboutWrap && Array.isArray(aboutParagraphs) && aboutParagraphs.length) {
      aboutWrap.textContent = "";
      aboutParagraphs.forEach((paragraph) => {
        aboutWrap.appendChild(el("p", "", paragraph));
      });
    }

    const highlightsWrap = document.getElementById("about-highlights");
    if (highlightsWrap && Array.isArray(highlights) && highlights.length) {
      highlightsWrap.textContent = "";
      highlights.forEach((item) => {
        const card = el("div", "mini-card surface-card");
        card.appendChild(el("span", "mini-label", item.label));
        card.appendChild(el("p", "mini-value", item.value));
        highlightsWrap.appendChild(card);
      });
    }

    const socialWrap = document.getElementById("social-links");
    if (socialWrap && Array.isArray(socialLinks)) {
      socialWrap.textContent = "";
      socialLinks
        .filter((s) => s.url && s.url.trim().length > 0)
        .forEach((s) => {
          const link = el("a", "social-pill", s.label);
          link.href = s.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          socialWrap.appendChild(link);
        });
    }
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid || typeof PORTFOLIO_DATA === "undefined") return;
    grid.textContent = "";

    PORTFOLIO_DATA.skills.forEach((skill) => {
      const card = el("article", "skill-card surface-card reveal");

      const head = el("div", "skill-card-head");
      const iconBox = el("div", "skill-icon");
      iconBox.innerHTML = ICONS[skill.icon] || ICONS.code;
      head.appendChild(iconBox);

      if (skill.status) {
        const badgeClass =
          skill.status.toLowerCase() === "upcoming" ? "badge badge-muted" : "badge";
        head.appendChild(el("span", badgeClass, skill.status));
      }

      card.appendChild(head);
      card.appendChild(el("h3", "card-heading", skill.title));
      card.appendChild(el("p", "skill-desc", skill.description));

      if (Array.isArray(skill.tags) && skill.tags.length) {
        const list = el("div", "tag-list");
        skill.tags.forEach((tag) => list.appendChild(el("span", "tag", tag)));
        card.appendChild(list);
      }

      grid.appendChild(card);
    });
  }

  function renderProjects(activeCategory = "All") {
    const grid = document.getElementById("projects-grid");
    if (!grid || typeof PORTFOLIO_DATA === "undefined") return;

    const allProjects = PORTFOLIO_DATA.projects || [];
    const filtered =
      activeCategory === "All"
        ? allProjects
        : allProjects.filter((p) => p.category === activeCategory);

    grid.textContent = "";

    if (!filtered.length) {
      grid.appendChild(
        el("p", "empty-state surface-card", "No projects in this category yet — check back soon.")
      );
      return;
    }

    filtered.forEach((project, idx) => {
      const card = el("article", "project-card surface-card reveal visible");

      const top = el("div", "project-top");
      top.appendChild(
        el("span", "project-index", project.index || String(idx + 1).padStart(2, "0"))
      );
      const isUpcoming =
        project.status &&
        ["upcoming", "coming soon", "planned"].includes(project.status.toLowerCase());
      top.appendChild(
        el("span", isUpcoming ? "badge badge-muted" : "badge", project.status || "Project")
      );
      card.appendChild(top);

      card.appendChild(el("h3", "project-title", project.title));
      card.appendChild(el("p", "project-desc", project.description));

      if (Array.isArray(project.tags) && project.tags.length) {
        const tags = el("div", "tag-list");
        project.tags.forEach((t) => tags.appendChild(el("span", "tag", t)));
        card.appendChild(tags);
      }

      const footer = el("div", "project-footer");
      const hasLinks =
        (project.githubUrl && project.githubUrl.trim()) ||
        (project.liveUrl && project.liveUrl.trim());

      if (hasLinks) {
        const links = el("div", "project-links");
        if (project.githubUrl && project.githubUrl.trim()) {
          const gh = el("a", "project-link");
          gh.href = project.githubUrl;
          gh.target = "_blank";
          gh.rel = "noopener noreferrer";
          gh.textContent = "Source ";
          gh.insertAdjacentHTML("beforeend", ICONS.external);
          links.appendChild(gh);
        }
        if (project.liveUrl && project.liveUrl.trim()) {
          const live = el("a", "project-link");
          live.href = project.liveUrl;
          live.target = "_blank";
          live.rel = "noopener noreferrer";
          live.textContent = "Live Demo ";
          live.insertAdjacentHTML("beforeend", ICONS.external);
          links.appendChild(live);
        }
        footer.appendChild(links);
      } else {
        footer.appendChild(
          el("span", "project-placeholder-note", "Repository & demo coming soon")
        );
      }

      card.appendChild(footer);
      grid.appendChild(card);
    });
  }

  function initProjectFilters() {
    const bar = document.getElementById("project-filters");
    if (!bar || typeof PORTFOLIO_DATA === "undefined") return;

    const categories = [
      "All",
      ...new Set((PORTFOLIO_DATA.projects || []).map((p) => p.category).filter(Boolean))
    ];

    bar.textContent = "";
    categories.forEach((category, i) => {
      const btn = el("button", i === 0 ? "filter-btn active" : "filter-btn", category);
      btn.type = "button";
      btn.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      btn.addEventListener("click", () => {
        bar.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        renderProjects(category);
      });
      bar.appendChild(btn);
    });

    renderProjects("All");
  }

  function renderEducation() {
    const timeline = document.getElementById("education-timeline");
    if (!timeline || typeof PORTFOLIO_DATA === "undefined") return;
    timeline.textContent = "";

    PORTFOLIO_DATA.education.forEach((edu) => {
      const item = el("article", "timeline-item surface-card reveal");

      const head = el("div", "timeline-head");
      const titleGroup = el("div");
      titleGroup.appendChild(el("h3", "timeline-role", edu.degree));
      titleGroup.appendChild(el("p", "timeline-org", edu.institution));
      head.appendChild(titleGroup);

      if (edu.status) {
        head.appendChild(el("span", "badge", edu.status));
      }
      item.appendChild(head);

      const metaParts = [edu.period, edu.location].filter(Boolean);
      if (metaParts.length) {
        item.appendChild(el("p", "timeline-meta", metaParts.join(" · ")));
      }

      if (edu.description) {
        item.appendChild(el("p", "timeline-desc", edu.description));
      }

      timeline.appendChild(item);
    });
  }

  function renderAchievements() {
    const grid = document.getElementById("achievements-grid");
    if (!grid || typeof PORTFOLIO_DATA === "undefined") return;
    grid.textContent = "";

    PORTFOLIO_DATA.achievements.forEach((item) => {
      const card = el("article", "achievement-card surface-card reveal");

      const top = el("div", "achievement-top");
      const iconBox = el("div", "achievement-icon");
      iconBox.innerHTML = ICONS[item.icon] || ICONS.award;
      top.appendChild(iconBox);

      if (item.status) {
        const isUpcoming = item.status.toLowerCase() === "upcoming";
        top.appendChild(el("span", isUpcoming ? "badge badge-muted" : "badge", item.status));
      }
      card.appendChild(top);

      card.appendChild(el("h3", "achievement-title", item.title));
      card.appendChild(el("p", "achievement-desc", item.description));
      if (item.date) {
        card.appendChild(el("p", "achievement-date", item.date));
      }

      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     3. Dark / Light Theme Toggle (persisted in localStorage)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const root = document.documentElement;
    const toggle = document.getElementById("theme-toggle");
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      if (themeMeta) {
        themeMeta.setAttribute("content", theme === "light" ? "#F8FAFC" : "#080D1A");
      }
      if (toggle) {
        toggle.setAttribute(
          "aria-label",
          theme === "light" ? "Switch to dark mode" : "Switch to light mode"
        );
      }
    }

    applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch (e) {
          // Ignore storage errors
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Sticky Header, Mobile Menu & Active Section Highlighting
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    function closeMenu() {
      if (!menuToggle || !navMenu) return;
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (menuToggle && navMenu) {
      menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
          "aria-label",
          isOpen ? "Close navigation menu" : "Open navigation menu"
        );
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });

      document.addEventListener("click", (event) => {
        if (!navMenu.classList.contains("open")) return;
        if (!header || !header.contains(event.target)) {
          closeMenu();
        }
      });
    }

    /* Sticky header elevation on scroll */
    function updateHeaderState() {
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 12);
    }
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });

    /* Active nav link highlighting */
    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        {
          rootMargin: "-35% 0px -55% 0px",
          threshold: 0
        }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     5. Subtle Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach((node) => node.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((node) => observer.observe(node));
  }

  /* ------------------------------------------------------------------------
     6. Copy Email Button
     ------------------------------------------------------------------------ */
  function initCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    if (!copyBtn) return;

    copyBtn.addEventListener("click", async () => {
      const email =
        (typeof PORTFOLIO_DATA !== "undefined" && PORTFOLIO_DATA.profile.email) ||
        "kmdedeep21@gmail.com";

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.setAttribute("readonly", "");
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        copyBtn.textContent = "Copied";
        showToast("Email copied to clipboard");
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 2000);
      } catch (e) {
        showToast(`Email: ${email}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Validation & mailto Composer
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    if (!form) return;

    const fields = {
      name: {
        input: document.getElementById("contact-name"),
        error: document.getElementById("error-name"),
        validate: (v) => (v.trim().length >= 2 ? "" : "Please enter your name.")
      },
      email: {
        input: document.getElementById("contact-email"),
        error: document.getElementById("error-email"),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
            ? ""
            : "Please enter a valid email address."
      },
      subject: {
        input: document.getElementById("contact-subject"),
        error: document.getElementById("error-subject"),
        validate: (v) => (v.trim().length >= 3 ? "" : "Please add a short subject.")
      },
      message: {
        input: document.getElementById("contact-message"),
        error: document.getElementById("error-message"),
        validate: (v) =>
          v.trim().length >= 10 ? "" : "Please write at least 10 characters."
      }
    };

    function validateField(key) {
      const f = fields[key];
      const msg = f.validate(f.input.value);
      f.error.textContent = msg;
      f.input.setAttribute("aria-invalid", msg ? "true" : "false");
      return !msg;
    }

    Object.keys(fields).forEach((key) => {
      fields[key].input.addEventListener("blur", () => validateField(key));
      fields[key].input.addEventListener("input", () => {
        if (fields[key].error.textContent) validateField(key);
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (status) status.textContent = "";

      const results = Object.keys(fields).map(validateField);
      if (results.includes(false)) {
        const firstInvalid = Object.values(fields).find(
          (f) => f.input.getAttribute("aria-invalid") === "true"
        );
        if (firstInvalid) firstInvalid.input.focus();
        return;
      }

      const recipient =
        (typeof PORTFOLIO_DATA !== "undefined" && PORTFOLIO_DATA.profile.email) ||
        "kmdedeep21@gmail.com";

      const subject = fields.subject.input.value.trim();
      const bodyLines = [
        `Hi K M DEDEEP,`,
        ``,
        fields.message.input.value.trim(),
        ``,
        `— ${fields.name.input.value.trim()}`,
        `Reply to: ${fields.email.input.value.trim()}`
      ];

      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      window.location.href = mailtoUrl;

      if (status) {
        status.textContent = "Opening your email app with this draft.";
      }
      showToast("Email draft ready in your mail app");
    });
  }

  /* ------------------------------------------------------------------------
     8. Footer Year & Bootstrap
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearNode = document.getElementById("current-year");
    if (yearNode) {
      yearNode.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateProfile();
    renderSkills();
    initProjectFilters();
    renderEducation();
    renderAchievements();
    initTheme();
    initNavigation();
    initScrollReveal();
    initCopyEmail();
    initContactForm();
    initFooterYear();
  });
})();
