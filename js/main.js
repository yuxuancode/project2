// Keys for remembering the theme and saved projects between pages
const SAVED_STORAGE_KEY = "yx_saved_projects";
const THEME_STORAGE_KEY = "yx_theme_mode";

/*
 * Gets the list of saved project IDs from localStorage. Returns an empty list if nothing is saved yet.
 */
function getSavedIds() {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
}

/*
 * Saves the updated list of project IDs to localStorage.
 */
function setSavedIds(ids) {
  localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(ids));
}

/*
 * Updates the saved projects count in the navbar so it stays in sync across all three pages.
 */
function updateSavedBadge() {
  const badge = document.getElementById("saved-count-badge");
  if (!badge) return;

  const count = getSavedIds().length;
  badge.textContent = `Saved: ${count}`;
}

/*
 * Loads the previously selected theme and lets the navbar button switch between light and dark mode.
 */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle-btn");
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "dark";

  // Apply the saved theme right away so the page doesn't briefly show the wrong colors
  htmlEl.setAttribute("data-bs-theme", savedTheme);
  if (!toggleBtn) return;

  // Set the button text and ARIA state to match the current theme
  const isLight = savedTheme === "light";
  toggleBtn.setAttribute("aria-pressed", String(isLight));
  toggleBtn.textContent = isLight ? "Dark mode" : "Light mode";

  // Switch themes when the navbar button is clicked
  toggleBtn.addEventListener("click", () => {
    const currentTheme = htmlEl.getAttribute("data-bs-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    htmlEl.setAttribute("data-bs-theme", nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);

    const nowLight = nextTheme === "light";
    toggleBtn.setAttribute("aria-pressed", String(nowLight));
    toggleBtn.textContent = nowLight ? "Dark mode" : "Light mode";
  });
}

/*
 * Builds the project cards using PROJECTS_DATA from js/data.js and handles clicks on the Save / Saved buttons.
 */
function renderProjectCards() {
  const grid = document.getElementById("projects-grid");
  if (!grid || typeof PROJECTS_DATA === "undefined") return;

  const savedIds = getSavedIds();

  // Turn each project into a responsive Bootstrap column and card
  grid.innerHTML = PROJECTS_DATA.map((item) => {
    const isSaved = savedIds.includes(item.id);
    const saveBtnClasses = isSaved ? "btn-solid theme-success" : "btn-outline theme-secondary";

    return `
      <div class="col-12 md:col-6 lg:col-4">
        <article class="card surface-card h-100 p-3 d-flex flex-column">
          <img src="${item.image}" alt="${item.alt}" class="card-img-top rounded mb-3" style="aspect-ratio: 16/9; object-fit: cover;">
          <span class="badge theme-secondary align-self-start mb-2">${item.category}</span>
          <h2 class="h5 mb-2">${item.title}</h2>
          <p class="text-muted-custom small mb-4">${item.description}</p>
          <div class="mt-auto d-flex gap-2">
            <a href="detail.html?id=${encodeURIComponent(item.id)}" class="btn btn-solid theme-primary flex-grow-1">Details</a>
            <button
              type="button"
              class="btn ${saveBtnClasses} save-item-btn"
              data-id="${item.id}"
              aria-pressed="${isSaved}">
              ${isSaved ? "Saved ✓" : "Save"}
            </button>
          </div>
        </article>
      </div>
    `;
  }).join("");

  // Listen for Save button clicks on the grid instead of adding a listener to every button
  grid.addEventListener("click", (event) => {
    const btn = event.target.closest(".save-item-btn");
    if (!btn) return;

    const projectId = btn.getAttribute("data-id");
    let currentSaved = getSavedIds();

    // Save or unsave the project, then update the button appearance and ARIA state
    if (currentSaved.includes(projectId)) {
      currentSaved = currentSaved.filter((id) => id !== projectId);
      btn.textContent = "Save";
      btn.setAttribute("aria-pressed", "false");
      btn.classList.remove("btn-solid", "theme-success");
      btn.classList.add("btn-outline", "theme-secondary");
    } else {
      currentSaved.push(projectId);
      btn.textContent = "Saved ✓";
      btn.setAttribute("aria-pressed", "true");
      btn.classList.remove("btn-outline", "theme-secondary");
      btn.classList.add("btn-solid", "theme-success");
    }

    setSavedIds(currentSaved);
    updateSavedBadge();
  });
}

/*
 * Gets the project ID from the URL and uses it to fill in the project details.
 */
function initDetailPage() {
  const titleEl = document.getElementById("detail-title");
  if (!titleEl || typeof PROJECTS_DATA === "undefined") return;

  // Find the project using the ID in the URL. Show the first project if no ID is provided.
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("id");
  const project = PROJECTS_DATA.find((item) => item.id === projectId) || PROJECTS_DATA[0];

  // Fill in the project title, summary, preview image, and sidebar details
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

  // Add the project's Role and Deliverable details to the sidebar grid
  const statsGridEl = document.getElementById("detail-stats-grid");
  if (statsGridEl && Array.isArray(project.highlights)) {
    statsGridEl.innerHTML = project.highlights.map((item) => `
      <div class="stat-tile">
        <span class="stat-value">${item.value}</span>
        <span class="stat-label">${item.label}</span>
      </div>
    `).join("");
  }

  // Make the Read more / Show less button expand or hide the extra project notes
  const extraTextEl = document.getElementById("detail-extra-text");
  const toggleBtn = document.getElementById("read-more-btn");
  if (extraTextEl && toggleBtn) {
    extraTextEl.textContent = project.fullDetails;
    toggleBtn.addEventListener("click", () => {
      const isHidden = extraTextEl.classList.toggle("d-none");
      toggleBtn.textContent = isHidden ? "Read more" : "Show less";
      toggleBtn.setAttribute("aria-expanded", String(!isHidden));
    });
  }
}

/*
 * Keeps track of how many characters are typed in the contact form and shows a confirmation message when it's submitted.
 */
function initContactCounter() {
  const textarea = document.getElementById("contact-message");
  const counter = document.getElementById("char-counter");
  const form = document.getElementById("contact-form");
  if (!textarea || !counter) return;

  const maxLen = textarea.getAttribute("maxlength") || 500;

  // Update the character count as the user types or pastes text
  textarea.addEventListener("input", () => {
    counter.textContent = `${textarea.value.length} / ${maxLen} characters`;
  });

  // Stop the page from reloading, show a success message, and reset the form
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = document.getElementById("form-status");
      if (status) {
        status.textContent = "Message validated and ready to send!";
        status.classList.remove("d-none");
      }
      form.reset();
      counter.textContent = `0 / ${maxLen} characters`;
    });
  }
}

// Run all page functions once the HTML has loaded
document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  updateSavedBadge();
  renderProjectCards();
  initDetailPage();
  initContactCounter();
});