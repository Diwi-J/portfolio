const projects = [
  {
    id: 0,
    title: "DID Global Cinema",
    tag: "Web App",
    category: "web-app",
    description:
      "A cinematic web experience built for a film and television production company, blending bold typography with immersive visual storytelling.",
    image: "../assets/images/project1.jpg",
    imageAlt: "DID Global Cinema website screenshot",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com",
    problem:
      "DID Global Cinema needed a digital presence that matched the scale and drama of their film productions. Existing portfolio sites in the industry felt generic and failed to capture the cinematic energy their brand demanded.",
    process:
      "The design process began with a deep study of film poster typography and cinematic colour theory. A dark background with high contrast imagery was chosen to mirror the experience of sitting in a darkened theatre. Layout decisions were driven by the idea of scenes — each section of the page feels like a different shot in a film.",
    solution:
      "The final site uses full-width imagery, bold uppercase typography, and a red and black colour palette to create an intense, cinematic atmosphere. Navigation is minimal to keep the focus on the visual content, and each section transitions with purpose.",
  },
  {
    id: 1,
    title: "DialWeb Agency",
    tag: "Landing Page",
    category: "landing-page",
    description:
      "A striking agency landing page that uses 3D visual elements and confident typography to communicate cutting-edge digital craft.",
    image: "../assets/images/project2.jpg",
    imageAlt: "DialWeb Agency website screenshot",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com",
    problem:
      "Digital agencies often struggle to differentiate themselves visually when their own website looks like every other agency site. DialWeb needed a landing page that immediately communicated innovation and technical capability before the visitor had read a single word.",
    process:
      "Research focused on how 3D elements could be used without requiring WebGL or heavy libraries. Abstract spherical shapes were chosen for their visual weight and neutrality — they suggest technology and precision without being literal. Typography was kept large and confident to anchor the composition.",
    solution:
      "The result is a bold, minimal landing page where a cluster of 3D spheres dominates the right side of the screen while clean left-aligned text delivers the message. The page loads fast, feels premium, and communicates mastery of modern digital design.",
  },
  {
    id: 2,
    title: "Timeless Craft",
    tag: "UI Concept",
    category: "ui-concept",
    description:
      "A UI concept for a documentary-style editorial platform celebrating the history and craftsmanship of analogue photography equipment.",
    image: "../assets/images/project3.jpg",
    imageAlt: "Timeless Craft UI concept screenshot",
    tags: ["Figma", "CSS", "HTML"],
    github: "https://github.com",
    problem:
      "Photography history is rich with stories of engineering and artistry, but most platforms present this content in bland, text-heavy formats that fail to honour the beauty of the objects being discussed. There was an opportunity to create an editorial UI that felt as considered as the cameras it documented.",
    process:
      "The concept was developed in Figma before being translated into HTML and CSS. A wireframe aesthetic — white outlines on black — was chosen to echo technical blueprints and engineering drawings, creating a visual language that felt appropriate for precision instruments. Monospace typography reinforced the technical theme.",
    solution:
      "The final concept uses a full-screen 3D wireframe render of the Canon F-1 as the hero element, with editorial text overlaid in a monospace font. The result feels like a page torn from a technical archive — precise, atmospheric, and deeply considered.",
  },
  {
    id: 3,
    title: "Monolith Studio",
    tag: "Web App",
    category: "web-app",
    description:
      "A premium web experience for a contemporary tattoo studio in Brooklyn, built around classical sculpture imagery and stark editorial typography.",
    image: "../assets/images/project4.jpg",
    imageAlt: "Monolith Studio website screenshot",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com",
    problem:
      "Tattoo studio websites typically fall into two traps — they either look overly dark and aggressive, or they look like generic booking platforms. Monolith Studio needed something that reflected the fine art pedigree of their artists and positioned the studio as a cultural destination, not just a service provider.",
    process:
      "The creative direction drew heavily from high-end fashion and gallery websites. Classical marble sculpture was chosen as the hero imagery to draw a direct line between ancient craftsmanship and contemporary tattoo artistry. A light neutral background was deliberately chosen to subvert expectations for the genre.",
    solution:
      "The site pairs an oversized logotype with a full-bleed sculpture photograph, creating immediate visual tension between the massive typographic forms and the organic human figure. The restrained colour palette and generous whitespace position the studio firmly in the fine art space, attracting a discerning clientele.",
  },
];

// ============================================
// PAGE LOGIC — reads URL, injects content
// ============================================

// Read the ?id= value from the URL
const params = new URLSearchParams(window.location.search);
const projectId = parseInt(params.get("id"));

// If no valid ID found, redirect to projects page
if (isNaN(projectId) || !projects[projectId]) {
  window.location.href = "projects.html";
}

const project = projects[projectId];

// Inject all content into the page
document.querySelector(".project-hero__title").textContent = project.title;
document.querySelector(".project-hero__description").textContent =
  project.description;
document.querySelector(".project-screenshot__image").src = project.image;
document.querySelector(".project-screenshot__image").alt = project.imageAlt;
document.querySelector(".project-github a").href = project.github;

// Inject technology pills
const tagsContainer = document.querySelector(".project-hero__tags");
tagsContainer.innerHTML = "";
project.tags.forEach((tag) => {
  const pill = document.createElement("span");
  pill.classList.add("pill");
  pill.textContent = tag;
  tagsContainer.appendChild(pill);
});

// Inject case study content
const caseSections = document.querySelectorAll(".case-study__text");
caseSections[0].textContent = project.problem;
caseSections[1].textContent = project.process;
caseSections[2].textContent = project.solution;

// Inject pagination
const prevLink = document.querySelector(".pagination__link--prev");
const nextLink = document.querySelector(".pagination__link--next");

if (projectId === 0) {
  prevLink.style.visibility = "hidden";
} else {
  const prevProject = projects[projectId - 1];
  prevLink.href = `project-detail.html?id=${projectId - 1}`;
  prevLink.querySelector(".pagination__title").textContent =
    `← ${prevProject.title}`;
}

if (projectId === projects.length - 1) {
  nextLink.style.visibility = "hidden";
} else {
  const nextProject = projects[projectId + 1];
  nextLink.href = `project-detail.html?id=${projectId + 1}`;
  nextLink.querySelector(".pagination__title").textContent =
    `${nextProject.title} →`;
}
