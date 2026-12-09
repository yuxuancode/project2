// Render all project cards dynamically into index.html from PROJECTS_DATA
function renderProjectCards() {
  const grid = document.getElementById("projects-grid");
  if (!grid || typeof PROJECTS_DATA === "undefined") return;

  grid.innerHTML = PROJECTS_DATA.map((item) => `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card surface-card h-100 p-3 d-flex flex-column">
        <img src="${item.image}" alt="${item.alt}" class="card-img-top rounded mb-3" style="aspect-ratio: 16/9; object-fit: cover;">
        <span class="badge theme-secondary align-self-start mb-2">${item.category}</span>
        <h2 class="h5 mb-2">${item.title}</h2>
        <p class="text-muted-custom small mb-4">${item.description}</p>
        <div class="mt-auto d-flex gap-2">
          <a href="detail.html?id=${encodeURIComponent(item.id)}" class="btn btn-solid theme-primary flex-grow-1">Details</a>
          <button type="button" class="btn btn-outline theme-secondary save-item-btn" data-id="${item.id}" aria-pressed="false">
            Save
          </button>
        </div>
      </article>
    </div>
  `).join("");
}

// Populate detail.html content from URL query parameter
function initDetailPage() {
  const titleEl = document.getElementById("detail-title");
  if (!titleEl || typeof PROJECTS_DATA === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("id");
  const project = PROJECTS_DATA.find((item) => item.id === projectId) || PROJECTS_DATA[0];

  titleEl.textContent = project.title;

  const leadEl = document.getElementById("detail-lead");
  if (leadEl) leadEl.textContent = project.description;

  const imageEl = document.getElementById("detail-image");
  if (imageEl) {
    imageEl.src = project.image;
    imageEl.alt = project.alt;
  }

  const metaDateEl = document.getElementById("detail-meta-date");
  if (metaDateEl) metaDateEl.textContent = `${project.year} • ${project.category}`;

  const metaToolsEl = document.getElementById("detail-meta-tools");
  if (metaToolsEl) metaToolsEl.textContent = project.tools;

  const statsGridEl = document.getElementById("detail-stats-grid");
  if (statsGridEl && Array.isArray(project.highlights)) {
    statsGridEl.innerHTML = project.highlights.map((item) => `
      <div class="stat-tile">
        <span class="stat-value">${item.value}</span>
        <span class="stat-label">${item.label}</span>
      </div>
    `).join("");
  }

  const extraTextEl = document.getElementById("detail-extra-text");
  if (extraTextEl) extraTextEl.textContent = project.fullDetails;
}

// Initialize data rendering once the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  renderProjectCards();
  initDetailPage();
});