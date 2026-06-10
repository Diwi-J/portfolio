// ============================================================
//  NAV INJECTION
//  Builds the nav HTML and injects it into #nav-placeholder
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Detect the correct path prefix ---
  // Pages inside /pages/ need '../' to reach root-level assets.
  // index.html at root needs no prefix.
  const isSubPage = window.location.pathname.includes("/pages/");
  const prefix = isSubPage ? "../" : "";

  // --- 2. Build the nav HTML string ---
  const navHTML = `
    <nav class="nav">
      <div class="container">
        <div class="nav__inner">

          <a href="${prefix}index.html" class="nav__logo">
            Divan <span>Joubert</span>
          </a>

          <ul class="nav__links">
            <li><a href="${prefix}index.html">Home</a></li>
            <li><a href="${prefix}pages/about.html">About</a></li>
            <li><a href="${prefix}pages/projects.html">Projects</a></li>
            <li><a href="${prefix}pages/contact.html">Contact</a></li>
          </ul>

          <button class="nav__hamburger" aria-label="Open menu" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>

        <div class="nav__mobile" id="nav-mobile">
          <a href="${prefix}index.html">Home</a>
          <a href="${prefix}pages/about.html">About</a>
          <a href="${prefix}pages/projects.html">Projects</a>
          <a href="${prefix}pages/contact.html">Contact</a>
        </div>

      </div>
    </nav>
  `;

  // --- 3. Inject into the placeholder ---
  const placeholder = document.getElementById("nav-placeholder");
  if (placeholder) {
    placeholder.innerHTML = navHTML;
  }

  // --- 4. Highlight the active page link ---
  const currentPath = window.location.pathname;
  const allLinks = document.querySelectorAll(".nav__links a, .nav__mobile a");

  allLinks.forEach((link) => {
    if (
      link.getAttribute("href") &&
      currentPath.endsWith(link.getAttribute("href").replace(/^\.\.\//, ""))
    ) {
      link.classList.add("active");
    }
  });

  // --- 5. Hamburger toggle ---
  const hamburger = document.querySelector(".nav__hamburger");
  const mobileNav = document.getElementById("nav-mobile");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      hamburger.setAttribute("aria-expanded", isOpen);
    });
  }
});
