// ── Scroll Reveal ────────────────────────────────────
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in-view"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach((el) => observer.observe(el));
}

// ── Active nav link on scroll ─────────────────────────
function initActiveNav() {
  const sections = document.querySelectorAll("section[id], footer[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  sections.forEach((s) => observer.observe(s));
}

// ── Mobile menu ───────────────────────────────────────
function initMobileMenu() {
  const hamburger = document.querySelector("#hamburger");
  const overlay   = document.querySelector("#mobileOverlay");
  const mobileLinks = document.querySelectorAll(".mobile-link, .mobile-cta");

  function openMenu() {
    hamburger.classList.add("open");
    hamburger.setAttribute("aria-expanded", "true");
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  hamburger.addEventListener("click", () => {
    hamburger.classList.contains("open") ? closeMenu() : openMenu();
  });

  mobileLinks.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) closeMenu();
  });
}

// ── Video filter ──────────────────────────────────────
function initVideoFilter() {
  const filters   = document.querySelectorAll(".vfilter");
  const cards     = document.querySelectorAll(".video-card");

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((f) => f.classList.remove("active"));
      btn.classList.add("active");

      const cat = btn.dataset.filter;
      cards.forEach((card, i) => {
        const match = cat === "todos" || card.dataset.cat === cat;
        card.classList.toggle("hidden", !match);
        if (match) {
          card.style.animationDelay = `${i * 60}ms`;
          card.style.animation = "none";
          void card.offsetWidth;
          card.style.animation = "";
        }
      });
    });
  });
}

// ── Animate stat numbers ──────────────────────────────
function animateStats() {
  const stats = document.querySelectorAll(".stat-number");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const el      = entry.target;
      const raw     = el.textContent.trim();
      const suffix  = raw.replace(/[\d.]/g, "");
      const num     = parseFloat(raw.replace(/[^\d.]/g, ""));
      const isFloat = raw.includes(".");

      let start = 0;
      const duration = 1600;
      const startTime = performance.now();

      function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        const current  = num * eased;
        el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });

  stats.forEach((el) => observer.observe(el));
}

// ── Header shrink on scroll ───────────────────────────
function initHeaderShrink() {
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    header.style.borderBottomColor = window.scrollY > 10
      ? "rgba(28, 34, 64, 0.9)"
      : "var(--border)";
  }, { passive: true });
}

// ── Init ─────────────────────────────────────────────
initScrollReveal();
initActiveNav();
initMobileMenu();
initVideoFilter();
animateStats();
initHeaderShrink();
