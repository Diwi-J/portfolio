// ============================================================
//  SMOOTH SCROLL
//  Handles anchor links that point to an #id on the same page
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  // Do nothing if there are no anchor links on this page
  if (!anchorLinks.length) return;

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");

      // Ignore lone '#' links (no target)
      if (targetId === "#") return;

      const targetEl = document.querySelector(targetId);

      // Ignore if target element doesn't exist on this page
      if (!targetEl) return;

      e.preventDefault();

      targetEl.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });
});
