import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { collection, getFirestore, onSnapshot, orderBy, query } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAqLbIw1m3mVQyHxq2qmhuIe6xrhegvV30",
  authDomain: "skyautomation-fafce.firebaseapp.com",
  projectId: "skyautomation-fafce",
  storageBucket: "skyautomation-fafce.firebasestorage.app",
  messagingSenderId: "978389398370",
  appId: "1:978389398370:web:1214fea487c6fd618b723b"
};

const app = initializeApp(firebaseConfig, "projects-page");
const db = getFirestore(app);

const INITIAL_VISIBLE_PROJECTS = 5;
const LOAD_MORE_STEP = 10;
const FALLBACK_IMAGE = "assets/ejemploProyecto3.webp";

let projects = [];
let visibleCount = INITIAL_VISIBLE_PROJECTS;

function escapeHTML(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function normalizeIcon(icon) {
  const value = String(icon || "fa-cogs").trim();
  return /^fa-[a-z0-9-]+$/.test(value) ? value : "fa-cogs";
}

function normalizeTechnologies(technologies) {
  if (!Array.isArray(technologies)) return [];

  return technologies
    .map((technology) => {
      if (typeof technology === "string") {
        return { name: technology, icon: "fa-cogs" };
      }

      return {
        name: technology?.name || "",
        icon: normalizeIcon(technology?.icon)
      };
    })
    .filter((technology) => technology.name);
}

function getStatus(project) {
  return project.status === "progress"
    ? { className: "badge--progress", label: "En Proceso" }
    : { className: "badge--delivered", label: "Entregado" };
}

function renderProject(project, index) {
  const status = getStatus(project);
  const technologies = normalizeTechnologies(project.technologies);
  const number = String(index + 1).padStart(2, "0");
  const imageUrl = project.imageUrl || FALLBACK_IMAGE;

  return `
    <div class="prj-card">
      <div class="prj-card__img-wrap">
        <img src="${escapeHTML(imageUrl)}" alt="${escapeHTML(project.title || "Proyecto Sky Automation")}" onerror="this.src='${FALLBACK_IMAGE}'">
        <div class="prj-card__number">${number}</div>
        <div class="prj-card__status-wrap">
          <span class="badge ${status.className}">${status.label}</span>
        </div>
      </div>
      <div class="prj-card__body">
        <span class="prj-card__tag">${escapeHTML(project.sector || "Proyecto Industrial")}</span>
        <h2 class="prj-card__title">${escapeHTML(project.title || "Proyecto sin título")}</h2>
        <p class="prj-card__desc">${escapeHTML(project.description || "")}</p>
        <div class="prj-card__specs">
          ${technologies.map((technology) => `
            <span class="prj-card__spec">
              <i class="fas ${normalizeIcon(technology.icon)}"></i> ${escapeHTML(technology.name)}
            </span>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderProjects() {
  const container = document.getElementById("projects-container");
  const loadMoreButton = document.getElementById("projects-load-more");
  if (!container || !loadMoreButton) return;

  if (!projects.length) {
    container.className = "prj-list__inner";
    container.innerHTML = '<div class="prj-list__feedback">Todavía no hay proyectos publicados.</div>';
    loadMoreButton.hidden = true;
    return;
  }

  const visibleProjects = projects.slice(0, visibleCount);
  container.className = "prj-list__inner";
  container.innerHTML = visibleProjects.map(renderProject).join("");
  loadMoreButton.hidden = visibleCount >= projects.length;
}

function subscribeToProjects() {
  const container = document.getElementById("projects-container");
  if (!container) return;

  const projectsQuery = query(collection(db, "projects"), orderBy("order", "asc"));

  onSnapshot(
    projectsQuery,
    (snapshot) => {
      projects = snapshot.docs
        .map((doc) => ({ firestoreId: doc.id, ...doc.data() }))
        .filter((project) => project.published !== false);

      renderProjects();
    },
    (error) => {
      console.error("Error cargando proyectos:", error);
      container.className = "prj-list__inner";
      container.innerHTML = '<div class="prj-list__feedback">No se pudieron cargar los proyectos en este momento.</div>';
    }
  );
}

document.addEventListener("DOMContentLoaded", () => {
  const loadMoreButton = document.getElementById("projects-load-more");
  if (loadMoreButton) {
    loadMoreButton.addEventListener("click", () => {
      visibleCount += LOAD_MORE_STEP;
      renderProjects();
    });
  }

  subscribeToProjects();
});
