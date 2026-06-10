// ============================================================
//  SCROLL ANIMATIONS
//  Uses Intersection Observer to trigger .is-visible
//  on elements with the .animate class
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".animate");

  // Do nothing if there are no animated elements on this page
  if (!animatedElements.length) return;

  // --- Observer configuration ---
  const options = {
    root: null, // viewport is the root
    rootMargin: "0px",
    threshold: 0.15, // trigger when 15% of the element is visible
  };

  // --- The callback that fires when an element enters/exits ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");

        // Stop observing once animated — no need to repeat
        observer.unobserve(entry.target);
      }
    });
  }, options);

  // --- Observe every .animate element ---
  animatedElements.forEach((el) => observer.observe(el));
});
