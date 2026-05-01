// Nav toggle
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll(
  ".info-card, .service-detail, .case-study, .featured-post, " +
  ".feature-item, .trust-strip-grid > div, .section-heading, " +
  ".metrics-panel, .quote-card, .cta-panel, .founder-card, .trust-panel, " +
  ".contact-form, .contact-panel, .post-detail-grid > div"
);

revealEls.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement.children).filter(
          c => c.classList.contains("reveal") && !c.classList.contains("visible")
        );
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, Math.min(idx * 80, 320));
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);

revealEls.forEach(el => observer.observe(el));

// Sticky header shadow on scroll
const header = document.querySelector(".site-header");
if (header) {
  window.addEventListener("scroll", () => {
    header.style.boxShadow = window.scrollY > 10
      ? "0 4px 30px rgba(0,0,0,.35)"
      : "none";
  }, { passive: true });
}

// ── Contact form ──
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const nameInput    = document.getElementById("name");
  const emailInput   = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const submitBtn    = document.getElementById("submit-btn");
  const successBox   = document.getElementById("form-success");
  const charCount    = document.getElementById("message-count");

  // Character counter for message
  if (messageInput && charCount) {
    const MAX = 1000;
    messageInput.setAttribute("maxlength", MAX);
    messageInput.addEventListener("input", () => {
      const remaining = MAX - messageInput.value.length;
      charCount.textContent = `${messageInput.value.length} / ${MAX}`;
      charCount.style.color = remaining < 100 ? "#c0392b" : "";
    });
  }

  // Inline validation helpers
  function showError(input, errorId, msg) {
    input.classList.add("is-invalid");
    const el = document.getElementById(errorId);
    if (el) el.textContent = msg;
  }

  function clearError(input, errorId) {
    input.classList.remove("is-invalid");
    const el = document.getElementById(errorId);
    if (el) el.textContent = "";
  }

  function validateEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  // Live validation on blur
  if (nameInput) {
    nameInput.addEventListener("blur", () => {
      nameInput.value.trim()
        ? clearError(nameInput, "name-error")
        : showError(nameInput, "name-error", "Please enter your name.");
    });
  }

  if (emailInput) {
    emailInput.addEventListener("blur", () => {
      if (!emailInput.value.trim()) {
        showError(emailInput, "email-error", "Please enter your email address.");
      } else if (!validateEmail(emailInput.value.trim())) {
        showError(emailInput, "email-error", "Please enter a valid email address.");
      } else {
        clearError(emailInput, "email-error");
      }
    });
  }

  if (messageInput) {
    messageInput.addEventListener("blur", () => {
      messageInput.value.trim().length >= 10
        ? clearError(messageInput, "message-error")
        : showError(messageInput, "message-error", "Please describe your situation (at least 10 characters).");
    });
  }

  // Submit handler
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Validate all fields
    let valid = true;

    if (!nameInput.value.trim()) {
      showError(nameInput, "name-error", "Please enter your name.");
      valid = false;
    } else {
      clearError(nameInput, "name-error");
    }

    if (!emailInput.value.trim()) {
      showError(emailInput, "email-error", "Please enter your email address.");
      valid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
      showError(emailInput, "email-error", "Please enter a valid email address.");
      valid = false;
    } else {
      clearError(emailInput, "email-error");
    }

    if (messageInput.value.trim().length < 10) {
      showError(messageInput, "message-error", "Please describe your situation (at least 10 characters).");
      valid = false;
    } else {
      clearError(messageInput, "message-error");
    }

    if (!valid) {
      // Focus first invalid field
      contactForm.querySelector(".is-invalid")?.focus();
      return;
    }

    // Loading state
    submitBtn.classList.add("is-loading");
    submitBtn.disabled = true;

    try {
      const data = new FormData(contactForm);
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok || response.status === 200) {
        contactForm.reset();
        if (charCount) charCount.textContent = "";
        if (successBox) successBox.hidden = false;
        successBox?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        // Fall back to native submit if fetch fails
        contactForm.submit();
      }
    } catch {
      // Network error — fall back to native submit
      contactForm.submit();
    } finally {
      submitBtn.classList.remove("is-loading");
      submitBtn.disabled = false;
    }
  });
}
