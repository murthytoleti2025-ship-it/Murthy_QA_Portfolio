const projects = [
  {
    title: "Web App Test Automation Suite",
    description: "Implemented an automation suite for high-priority user journeys, improving regression consistency and reducing manual validation effort during release cycles.",
    tags: ["Selenium", "Regression Testing", "Automation"]
  },
  {
    title: "API Validation Project",
    description: "Developed API test scenarios for response codes, payload validation, and edge cases across critical endpoints, enabling earlier detection of backend defects.",
    tags: ["Postman", "API Testing", "Defect Reporting"]
  },
  {
    title: "End-to-End QA Cycle for Release",
    description: "Led end-to-end QA activities for a release, including test case preparation, defect triage in Jira, retesting, and UAT support to ensure production readiness.",
    tags: ["Manual Testing", "Jira", "Agile QA"]
  }
];

const projectsGrid = document.getElementById("projectsGrid");
const yearEl = document.getElementById("year");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function renderProjects() {
  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const tagsHtml = project.tags.map((tag) => `<span>${tag}</span>`).join("");

    card.innerHTML = `
      <h4>${project.title}</h4>
      <p>${project.description}</p>
      <div class="project-tags">${tagsHtml}</div>
    `;

    projectsGrid.appendChild(card);
  });
}

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

yearEl.textContent = new Date().getFullYear();
renderProjects();
