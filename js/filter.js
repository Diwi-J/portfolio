// ============================================================
//  PROJECT FILTER
//  Shows/hides project cards based on matching data attributes
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const filterBtns = document.querySelectorAll(".filter__btn");
  const projectCards = document.querySelectorAll(".project-card");

  // Do nothing if we're not on the projects page
  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // --- 1. Update active button state ---
      filterBtns.forEach((b) => b.classList.remove("filter__btn--active"));
      btn.classList.add("filter__btn--active");

      // --- 2. Read which filter was clicked ---
      const filter = btn.getAttribute("data-filter");

      // --- 3. Show or hide each card ---
      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");

        if (filter === "all" || filter === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});
