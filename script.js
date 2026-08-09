// =========================================================
// CD & Designer — Portfolio Site
// Shared behavior for home.html, projects.html, about.html
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  initProjectFilters();
  initYear();
  initNavScrollSpy();
  initSectionReveal();
});

/**
 * Filters the project grid on projects.html when a filter pill is clicked.
 * Each project card should carry a data-category attribute
 * (e.g. "design", "strategy"). Pills carry a matching data-filter attribute,
 * with "all" showing everything.
 */
function initProjectFilters() {
  const pills = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");

  if (!pills.length || !cards.length) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.getAttribute("data-filter");

      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const show = filter === "all" || category === filter;
        card.hidden = !show;
      });
    });
  });
}

/** Fills any element with data-current-year with the current year. */
function initYear() {
  const targets = document.querySelectorAll("[data-current-year]");
  const year = new Date().getFullYear();
  targets.forEach((el) => {
    el.textContent = year;
  });
}

/**
 * On the single-page layout, home/projects/about are now stacked
 * sections (#home, #projects, #about) instead of separate pages.
 * This watches which one is in view and:
 *   1. Toggles the "active" class on the matching nav link.
 *   2. Slides the .nav-indicator underline to sit beneath it.
 */
function initNavScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const indicator = document.querySelector(".nav-indicator");
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if (!navLinks.length || !indicator || !sections.length) return;

  function moveIndicatorTo(link) {
    if (!link) {
      indicator.classList.remove("is-visible");
      return;
    }
    const navRect = link.parentElement.parentElement.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    indicator.style.left = `${linkRect.left - navRect.left}px`;
    indicator.style.width = `${linkRect.width}px`;
    indicator.classList.add("is-visible");
  }

  function setActive(sectionId) {
    navLinks.forEach((link) => {
      const isActive = link.dataset.section === sectionId;
      link.classList.toggle("active", isActive);
      if (isActive) moveIndicatorTo(link);
    });
  }

  // Initial position (after fonts/layout settle).
  const initialActive = document.querySelector(".nav-link.active") || navLinks[0];
  requestAnimationFrame(() => moveIndicatorTo(initialActive));

  const observer = new IntersectionObserver(
    (entries) => {
      // Pick the entry closest to the top of the viewport that's intersecting.
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visible.length) {
        setActive(visible[0].target.id);
      }
    },
    {
      // Counts a section "active" once it occupies the middle band of the viewport.
      rootMargin: "-45% 0px -45% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));

  // Keep the indicator aligned on resize (link widths/positions can shift).
  window.addEventListener("resize", () => {
    const current = document.querySelector(".nav-link.active");
    moveIndicatorTo(current);
  });

  // Clicking a link still lets the browser's native #anchor + smooth
  // scroll (set in CSS) handle the motion; we just update state instantly
  // for a snappier-feeling indicator response.
  navLinks.forEach((link) => {
    link.addEventListener("click", () => setActive(link.dataset.section));
  });
}

/**
 * Fades + slides each stacked page-section's content into view the
 * first time it enters the viewport while scrolling.
 */
function initSectionReveal() {
  const sections = document.querySelectorAll(".page-section");
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  sections.forEach((section) => observer.observe(section));
}