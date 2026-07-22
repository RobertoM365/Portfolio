// =========================================================
// CD & Designer — Portfolio Site
// Shared behavior for home.html, projects.html, about.html
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  initProjectFilters();
  initYear();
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
