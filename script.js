/* ==========================================================================
   Northstar Studio — Interactive Landing Page Scripts
   Zero dependencies · Vanilla ES6+
   ========================================================================== */

(() => {
  "use strict";

  const CASE_STUDIES = {
    helios: {
      category: "B2B SaaS · Web Redesign",
      title: "Helios Analytics",
      summary:
        "Repositioned an enterprise analytics platform with clearer messaging, a guided product preview, and a fast marketing website built to convert technical buyers.",
      metrics: [
        { value: "+168%", label: "Qualified demos" },
        { value: "0.7s", label: "Avg. page load" },
        { value: "3 wks", label: "Kickoff to launch" },
      ],
      challenge:
        "Helios had a powerful product, but visitors struggled to understand how it differed from legacy BI tools. Their previous site loaded slowly and buried key calls to action.",
      solution:
        "We rewrote the positioning around concrete revenue outcomes, designed a crisp interactive dashboard showcase, and rebuilt the site with clean, lightweight code and streamlined demo booking.",
    },
    fieldwork: {
      category: "E-Commerce · Brand & Funnel",
      title: "Fieldwork Coffee Roasters",
      summary:
        "Created a warm, editorial brand identity and high-converting subscription landing page that turned first-time tasters into loyal monthly subscribers.",
      metrics: [
        { value: "3.4×", label: "Return on ad spend" },
        { value: "+61%", label: "Subscription signups" },
        { value: "99/100", label: "Mobile Lighthouse" },
      ],
      challenge:
        "Paid social campaigns were driving traffic, but bounce rates stayed high on mobile and shoppers rarely chose the recurring subscription option.",
      solution:
        "We paired refined storytelling with a simplified mobile-first product comparison, clear roast guides, and trust signals right beside the primary call to action.",
    },
    peakline: {
      category: "Local Services · Booking UX",
      title: "Peakline Health Studio",
      summary:
        "Replaced a clunky multi-step intake process with a calm, reassuring landing page and frictionless mobile booking experience.",
      metrics: [
        { value: "-42%", label: "Booking drop-off" },
        { value: "2.3×", label: "New patient calls" },
        { value: "4.9★", label: "Visitor feedback" },
      ],
      challenge:
        "Prospective clients had to click through five separate pages just to check pricing, hours, and availability—leading to high abandonment on phones.",
      solution:
        "We consolidated services, transparent pricing, practitioner highlights, FAQs, and instant appointment requests into one cohesive, accessible page.",
    },
  };

  /* ------------------------------------------------------------------------
     1. Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header & Mobile Navigation
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");

  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  const closeMenu = () => {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("open");
  };

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      siteNav.classList.toggle("open", !isOpen);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("open")) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  /* Active Nav Highlight */
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]')).filter(
    (link) => !link.classList.contains("nav-cta-mobile")
  );
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    trackedSections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     3. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Pricing Billing Toggle
     ------------------------------------------------------------------------ */
  const billingBtns = document.querySelectorAll(".toggle-btn[data-billing]");
  const planSelect = document.getElementById("plan");

  const updatePlanOptionLabels = (cycle) => {
    if (!planSelect) return;
    const labels =
      cycle === "monthly"
        ? {
            Starter: "Starter ($950/mo)",
            Growth: "Growth ($1,900/mo)",
            Enterprise: "Enterprise ($3,800/mo)",
          }
        : {
            Starter: "Starter ($2,400)",
            Growth: "Growth ($5,800)",
            Enterprise: "Enterprise (Custom)",
          };
    Array.from(planSelect.options).forEach((option) => {
      if (labels[option.value]) {
        option.textContent = labels[option.value];
      }
    });
  };

  billingBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cycle = btn.dataset.billing;
      billingBtns.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("active", active);
        other.setAttribute("aria-pressed", String(active));
      });

      document.querySelectorAll("[data-price-project]").forEach((priceEl) => {
        priceEl.textContent =
          cycle === "monthly" ? priceEl.dataset.priceMonthly : priceEl.dataset.priceProject;
      });

      document.querySelectorAll("[data-cycle-project]").forEach((cycleEl) => {
        cycleEl.textContent =
          cycle === "monthly" ? cycleEl.dataset.cycleMonthly : cycleEl.dataset.cycleProject;
      });

      updatePlanOptionLabels(cycle);
    });
  });

  /* ------------------------------------------------------------------------
     5. FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqTriggers = document.querySelectorAll(".faq-trigger");

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      // Close sibling items for a clean accordion feel
      faqTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute("aria-expanded", "false");
          const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) panel.hidden = isExpanded;
    });
  });

  /* ------------------------------------------------------------------------
     6. Contact Form Tabs, Plan Pre-Selection & Validation
     ------------------------------------------------------------------------ */
  const formTabs = document.querySelectorAll(".form-tab[data-form-mode]");
  const inquiryModeInput = document.getElementById("inquiry-mode");
  const scheduleField = document.getElementById("schedule-field");
  const submitBtn = document.getElementById("submit-btn");
  const contactForm = document.getElementById("contact-form");
  const formError = document.getElementById("form-error");
  const formSuccess = document.getElementById("form-success");
  const successMessage = document.getElementById("success-message");
  const resetFormBtn = document.getElementById("reset-form-btn");

  const setFormMode = (mode) => {
    const normalized = mode === "quote" ? "quote" : "call";
    formTabs.forEach((tab) => {
      const active = tab.dataset.formMode === normalized;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    if (inquiryModeInput) inquiryModeInput.value = normalized;
    if (scheduleField) scheduleField.hidden = normalized === "quote";
    if (submitBtn) {
      submitBtn.textContent =
        normalized === "quote" ? "Send Quote Request" : "Confirm Call Request";
    }
    if (formSuccess && !formSuccess.hidden && contactForm) {
      formSuccess.hidden = true;
      contactForm.hidden = false;
    }
  };

  formTabs.forEach((tab) => {
    tab.addEventListener("click", () => setFormMode(tab.dataset.formMode));
  });

  document.querySelectorAll("[data-tab-target]").forEach((trigger) => {
    trigger.addEventListener("click", () => setFormMode(trigger.dataset.tabTarget));
  });

  document.querySelectorAll("[data-select-plan]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const selectedPlan = trigger.dataset.selectPlan;
      if (planSelect && selectedPlan) {
        planSelect.value = selectedPlan;
      }
      setFormMode(selectedPlan === "Enterprise" ? "quote" : "call");
    });
  });

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (formError) formError.hidden = true;

      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();
      const mode = inquiryModeInput ? inquiryModeInput.value : "call";
      const plan = planSelect ? planSelect.value : "";

      if (!name) {
        showFormError("Please enter your name so we know who to reply to.");
        contactForm.elements.name.focus();
        return;
      }
      if (!email || !isValidEmail(email)) {
        showFormError("Please enter a valid email address.");
        contactForm.elements.email.focus();
        return;
      }
      if (message.length < 10) {
        showFormError("Please share a short note about your project (at least 10 characters).");
        contactForm.elements.message.focus();
        return;
      }

      if (successMessage) {
        const planNote = plan && plan !== "Not sure yet" ? ` for the ${plan} plan` : "";
        successMessage.textContent =
          mode === "quote"
            ? `Thanks, ${name}! We received your quote request${planNote} and will email ${email} within one business day.`
            : `Thanks, ${name}! We received your call request${planNote} and will send available times to ${email} shortly.`;
      }

      contactForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    });
  }

  function showFormError(msg) {
    if (!formError) return;
    formError.textContent = msg;
    formError.hidden = false;
  }

  if (resetFormBtn && contactForm && formSuccess) {
    resetFormBtn.addEventListener("click", () => {
      contactForm.reset();
      if (formError) formError.hidden = true;
      formSuccess.hidden = true;
      contactForm.hidden = false;
      contactForm.elements.name.focus();
    });
  }

  /* ------------------------------------------------------------------------
     7. Newsletter Signup
     ------------------------------------------------------------------------ */
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const newsletterFeedback = document.getElementById("newsletter-feedback");

  if (newsletterForm && newsletterEmail && newsletterFeedback) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = newsletterEmail.value.trim();
      newsletterFeedback.hidden = false;

      if (!email || !isValidEmail(email)) {
        newsletterFeedback.textContent = "Please enter a valid email address to subscribe.";
        newsletterEmail.focus();
        return;
      }

      newsletterFeedback.textContent = `You're on the list! We'll send our next note to ${email}.`;
      newsletterForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     8. Case Study Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("case-modal");
  const modalClose = document.getElementById("modal-close");
  const modalDismiss = document.getElementById("modal-dismiss");
  const modalCta = document.getElementById("modal-cta");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalMetrics = document.getElementById("modal-metrics");
  const modalChallenge = document.getElementById("modal-challenge");
  const modalSolution = document.getElementById("modal-solution");

  let lastTrigger = null;

  const openCaseStudy = (id, triggerEl) => {
    const data = CASE_STUDIES[id];
    if (!data || !modal) return;
    lastTrigger = triggerEl || null;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalChallenge.textContent = data.challenge;
    modalSolution.textContent = data.solution;

    modalMetrics.innerHTML = data.metrics
      .map(
        (m) =>
          `<div class="modal-metric-box"><strong>${m.value}</strong><span>${m.label}</span></div>`
      )
      .join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeCaseStudy = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  document.querySelectorAll("[data-case-id]").forEach((btn) => {
    btn.addEventListener("click", () => openCaseStudy(btn.dataset.caseId, btn));
  });

  if (modalClose) modalClose.addEventListener("click", closeCaseStudy);
  if (modalDismiss) modalDismiss.addEventListener("click", closeCaseStudy);
  if (modalCta) {
    modalCta.addEventListener("click", () => {
      closeCaseStudy();
      setFormMode("quote");
    });
  }
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeCaseStudy();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCaseStudy();
  });
})();
