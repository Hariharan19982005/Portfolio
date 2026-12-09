/**
 * HARIHARAN S — Portfolio Interactive Script
 * Pure Vanilla JavaScript (ES6+)
 */
(() => {
  "use strict";

  const THEME_KEY = "hariharan_portfolio_theme";

  const dom = {
    root: document.documentElement,
    body: document.body,
    header: document.getElementById("site-header"),
    navMenu: document.getElementById("nav-menu"),
    navToggle: document.getElementById("nav-toggle"),
    navBackdrop: document.getElementById("nav-backdrop"),
    navLinks: Array.from(document.querySelectorAll(".nav-link")),
    sections: Array.from(document.querySelectorAll("main section[id]")),
    themeToggle: document.getElementById("theme-toggle"),
    backToTop: document.getElementById("back-to-top"),
    filterBtns: Array.from(document.querySelectorAll(".filter-btn")),
    skillCards: Array.from(document.querySelectorAll(".skill-card")),
    repoBtns: Array.from(document.querySelectorAll(".project-repo-btn")),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    contactForm: document.getElementById("contact-form"),
    messageInput: document.getElementById("contact-message"),
    messageCounter: document.getElementById("message-counter"),
    formStatus: document.getElementById("form-status"),
    toast: document.getElementById("toast"),
    currentYear: document.getElementById("current-year"),
  };

  let toastTimer = null;

  /**
   * Show temporary non-intrusive toast feedback.
   */
  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.classList.add("show");
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      dom.toast.classList.remove("show");
    }, 3200);
  }

  /* ========================================================================
     Theme Toggle (Dark Default + Light Option)
     ======================================================================== */
  function applyTheme(theme) {
    const safeTheme = theme === "light" ? "light" : "dark";
    dom.root.setAttribute("data-theme", safeTheme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", safeTheme === "light" ? "#f4f7fb" : "#070b14");
    }
    if (dom.themeToggle) {
      dom.themeToggle.setAttribute(
        "aria-label",
        safeTheme === "light" ? "Switch to dark theme" : "Switch to light theme"
      );
    }
    try {
      window.localStorage.setItem(THEME_KEY, safeTheme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function initTheme() {
    let saved = "dark";
    try {
      saved = window.localStorage.getItem(THEME_KEY) || "dark";
    } catch {
      saved = "dark";
    }
    applyTheme(saved);

    if (dom.themeToggle) {
      dom.themeToggle.addEventListener("click", () => {
        const current = dom.root.getAttribute("data-theme") === "light" ? "light" : "dark";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        showToast(next === "light" ? "Light theme enabled" : "Dark theme enabled");
      });
    }
  }

  /* ========================================================================
     Mobile Navigation Drawer
     ======================================================================== */
  function setMobileNav(open) {
    if (!dom.navMenu || !dom.navToggle || !dom.navBackdrop) return;
    dom.navMenu.classList.toggle("open", open);
    dom.navBackdrop.classList.toggle("open", open);
    dom.body.classList.toggle("nav-open", open);
    dom.navToggle.setAttribute("aria-expanded", String(open));
    dom.navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  function initMobileNav() {
    if (!dom.navToggle || !dom.navMenu) return;

    dom.navToggle.addEventListener("click", () => {
      const isOpen = dom.navMenu.classList.contains("open");
      setMobileNav(!isOpen);
    });

    if (dom.navBackdrop) {
      dom.navBackdrop.addEventListener("click", () => setMobileNav(false));
    }

    dom.navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setMobileNav(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dom.navMenu.classList.contains("open")) {
        setMobileNav(false);
        dom.navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && dom.navMenu.classList.contains("open")) {
        setMobileNav(false);
      }
    });
  }

  /* ========================================================================
     Active Navigation Highlighting & Scroll UI (Header + Back-to-Top)
     ======================================================================== */
  function setActiveNavLink(sectionId) {
    dom.navLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-section") === sectionId;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateScrollState() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (dom.header) {
      dom.header.classList.toggle("scrolled", scrollY > 20);
    }

    if (dom.backToTop) {
      dom.backToTop.classList.toggle("visible", scrollY > 360);
    }

    // Highlight current section reliably across all viewport sizes
    const offset = scrollY + 130;
    let activeId = dom.sections[0]?.id || "home";

    for (const section of dom.sections) {
      if (section.offsetTop <= offset) {
        activeId = section.id;
      }
    }

    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
      activeId = dom.sections[dom.sections.length - 1]?.id || activeId;
    }

    setActiveNavLink(activeId);
  }

  function initScrollHandlers() {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            updateScrollState();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    if (dom.backToTop) {
      dom.backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    updateScrollState();
  }

  /* ========================================================================
     Scroll Reveal Animations
     ======================================================================== */
  function initScrollReveal() {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (!revealEls.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    dom.root.classList.add("reveal-ready");

    const revealVisibleAndPassed = () => {
      revealEls.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add("is-visible");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    revealEls.forEach((el) => observer.observe(el));
    revealVisibleAndPassed();
    window.addEventListener("scroll", revealVisibleAndPassed, { passive: true });
    window.addEventListener("hashchange", () => window.setTimeout(revealVisibleAndPassed, 60));
  }

  /* ========================================================================
     Interactive Skill Filters & Card Selection
     ======================================================================== */
  function initSkills() {
    dom.filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        dom.filterBtns.forEach((item) => {
          const active = item === btn;
          item.classList.toggle("active", active);
          item.setAttribute("aria-selected", String(active));
        });

        dom.skillCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const visible = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !visible);
          if (visible) {
            card.classList.add("is-visible");
          }
        });
      });
    });

    dom.skillCards.forEach((card) => {
      const toggleSelect = () => {
        const wasSelected = card.classList.contains("is-selected");
        dom.skillCards.forEach((c) => c.classList.remove("is-selected"));
        if (!wasSelected) {
          card.classList.add("is-selected");
        }
      };

      card.addEventListener("click", toggleSelect);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleSelect();
        }
      });
    });
  }

  /* ========================================================================
     Project Placeholder Repository Feedback
     ======================================================================== */
  function initProjectPlaceholders() {
    dom.repoBtns.forEach((btn) => {
      btn.addEventListener("click", (event) => {
        if (btn.getAttribute("data-placeholder-repo") === "true") {
          event.preventDefault();
          const projectName = btn.getAttribute("data-project-name") || "this project";
          showToast(`Repository link placeholder for ${projectName} — update href in index.html.`);
        }
      });
    });
  }

  /* ========================================================================
     Copy Email Action
     ======================================================================== */
  function initCopyEmail() {
    if (!dom.copyEmailBtn) return;

    dom.copyEmailBtn.addEventListener("click", async () => {
      const email = dom.copyEmailBtn.getAttribute("data-copy") || "harisankar0809@gmail.com";
      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const helper = document.createElement("textarea");
        helper.value = email;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(helper);
      }

      if (copied) {
        const original = dom.copyEmailBtn.textContent;
        dom.copyEmailBtn.textContent = "Copied!";
        showToast(`Copied ${email} to clipboard`);
        window.setTimeout(() => {
          dom.copyEmailBtn.textContent = original;
        }, 2000);
      } else {
        showToast("Please copy manually: " + email);
      }
    });
  }

  /* ========================================================================
     Contact Form Validation
     ======================================================================== */
  function initContactForm() {
    if (!dom.contactForm) return;

    const fields = {
      name: {
        input: document.getElementById("contact-name"),
        error: document.getElementById("error-name"),
        validate(val) {
          if (!val) return "Please enter your name.";
          if (val.length < 2) return "Name must be at least 2 characters.";
          return "";
        },
      },
      email: {
        input: document.getElementById("contact-email"),
        error: document.getElementById("error-email"),
        validate(val) {
          if (!val) return "Please enter your email address.";
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if (!emailPattern.test(val)) return "Please enter a valid email address.";
          return "";
        },
      },
      subject: {
        input: document.getElementById("contact-subject"),
        error: document.getElementById("error-subject"),
        validate(val) {
          if (!val) return "Please enter a subject.";
          if (val.length < 3) return "Subject must be at least 3 characters.";
          return "";
        },
      },
      message: {
        input: document.getElementById("contact-message"),
        error: document.getElementById("error-message"),
        validate(val) {
          if (!val) return "Please enter a message.";
          if (val.length < 10) return "Message must be at least 10 characters.";
          return "";
        },
      },
    };

    const touched = new Set();

    function validateField(key) {
      const field = fields[key];
      if (!field || !field.input || !field.error) return true;
      const value = field.input.value.trim();
      const message = field.validate(value);
      const group = field.input.closest(".form-group");

      field.error.textContent = message;
      if (group) {
        group.classList.toggle("invalid", Boolean(message));
      }
      field.input.setAttribute("aria-invalid", String(Boolean(message)));
      return !message;
    }

    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      if (!field.input) return;

      field.input.addEventListener("blur", () => {
        touched.add(key);
        validateField(key);
      });

      field.input.addEventListener("input", () => {
        if (key === "message" && dom.messageCounter) {
          dom.messageCounter.textContent = `${field.input.value.length} / 500`;
        }
        if (touched.has(key)) {
          validateField(key);
        }
      });
    });

    dom.contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      let allValid = true;
      Object.keys(fields).forEach((key) => {
        touched.add(key);
        if (!validateField(key)) {
          allValid = false;
        }
      });

      if (!allValid) {
        if (dom.formStatus) {
          dom.formStatus.className = "form-status show error";
          dom.formStatus.textContent = "Please fix the highlighted fields before submitting.";
        }
        const firstInvalid = dom.contactForm.querySelector(".form-group.invalid input, .form-group.invalid textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const nameVal = fields.name.input.value.trim();
      const emailVal = fields.email.input.value.trim();
      const subjectVal = fields.subject.input.value.trim();
      const messageVal = fields.message.input.value.trim();

      const mailtoHref =
        `mailto:harisankar0809@gmail.com?subject=${encodeURIComponent(subjectVal)}` +
        `&body=${encodeURIComponent(`Name: ${nameVal}\nEmail: ${emailVal}\n\n${messageVal}`)}`;

      if (dom.formStatus) {
        dom.formStatus.className = "form-status show success";
        dom.formStatus.innerHTML = "";

        const textNode = document.createTextNode(
          `Thank you, ${nameVal}! Your message has been validated. `
        );
        const mailLink = document.createElement("a");
        mailLink.href = mailtoHref;
        mailLink.textContent = "Open in your email app to send directly";

        dom.formStatus.appendChild(textNode);
        dom.formStatus.appendChild(mailLink);
      }

      showToast("Message validated successfully!");
      dom.contactForm.reset();
      touched.clear();
      if (dom.messageCounter) {
        dom.messageCounter.textContent = "0 / 500";
      }
      Object.keys(fields).forEach((key) => {
        const group = fields[key].input?.closest(".form-group");
        if (group) group.classList.remove("invalid");
        if (fields[key].error) fields[key].error.textContent = "";
        fields[key].input?.removeAttribute("aria-invalid");
      });
    });
  }

  /* ========================================================================
     Initialize
     ======================================================================== */
  function init() {
    if (dom.currentYear) {
      dom.currentYear.textContent = String(new Date().getFullYear());
    }
    initTheme();
    initMobileNav();
    initScrollHandlers();
    initScrollReveal();
    initSkills();
    initProjectPlaceholders();
    initCopyEmail();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
