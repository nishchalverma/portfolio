// ===========================================================
// Nishchal Verma — Portfolio
// Shared script: theme toggle, mobile nav, form validation
// ===========================================================

document.addEventListener('DOMContentLoaded', () => {
  // ---- Footer year ----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Theme toggle ----
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    const root = document.documentElement;
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');

    function systemPrefersDark() {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    function currentTheme() {
      const explicit = root.getAttribute('data-theme');
      if (explicit === 'dark' || explicit === 'light') return explicit;
      return systemPrefersDark() ? 'dark' : 'light';
    }

    function reflectTheme(theme) {
      themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      if (metaThemeColor) {
        metaThemeColor.setAttribute('content', theme === 'dark' ? '#0B1220' : '#0B1B33');
      }
    }

    reflectTheme(currentTheme());

    themeToggle.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      reflectTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (err) {
        // localStorage unavailable (e.g. private browsing) — theme still
        // applies for this page view, it just won't persist.
      }
    });
  }

  // ---- Mobile nav toggle ----
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Accessible contact form validation ----
  const form = document.getElementById('contactForm');
  if (!form) return;

  const status = document.getElementById('formStatus');

  const validators = {
    name: (v) => v.trim().length > 0,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    subject: (v) => v.trim().length > 0,
    message: (v) => v.trim().length > 0
  };

  function setFieldError(fieldName, hasError) {
    const wrapper = document.getElementById('field-' + fieldName);
    const input = document.getElementById(fieldName);
    if (!wrapper || !input) return;
    wrapper.classList.toggle('has-error', hasError);
    input.setAttribute('aria-invalid', hasError ? 'true' : 'false');
  }

  function validateField(fieldName) {
    const input = document.getElementById(fieldName);
    if (!input) return true;
    const isValid = validators[fieldName](input.value);
    setFieldError(fieldName, !isValid);
    return isValid;
  }

  Object.keys(validators).forEach(fieldName => {
    const input = document.getElementById(fieldName);
    if (input) {
      input.addEventListener('blur', () => validateField(fieldName));
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let allValid = true;
    Object.keys(validators).forEach(fieldName => {
      const valid = validateField(fieldName);
      if (!valid) allValid = false;
    });

    if (!allValid) {
      status.textContent = 'Please fix the highlighted fields before sending.';
      status.className = 'form-status visible error';
      status.setAttribute('role', 'alert');
      const firstError = form.querySelector('.has-error input, .has-error textarea');
      if (firstError) firstError.focus();
      return;
    }

    // NOTE: There is no backend wired up here. This only confirms the
    // form is valid and accessible. To actually receive messages,
    // connect this form to a service such as Formspree, EmailJS, or
    // your own backend endpoint, and replace this block with the
    // real submission logic (e.g. fetch()).
    status.textContent = 'Thanks — your message looks good and is ready to send once a backend is connected.';
    status.className = 'form-status visible success';
    status.setAttribute('role', 'status');
    form.reset();
  });
});