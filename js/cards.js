
const intro = document.querySelector(".intro");
const cardDev = document.getElementById("card-dev");
const cardCoach = document.getElementById("card-dev-projects");
let activeCard = null;
const DESKTOP_MIN_WIDTH = 1024;
const introOriginalHTML = intro.innerHTML;

// ===============================
// TARJETAS: Solo clic en el icono
// ===============================
document.querySelectorAll('.card .title .toggle-btn').forEach(title => {
  title.addEventListener('click', () => {
    const card = title.closest('.card');
    toggleCard(card);
  });
});

function toggleCard(card) {
  const isExpanded = card.classList.contains('expanded');

  // Cerrar todas
  document.querySelectorAll('.card').forEach(c => {
    c.classList.remove('expanded');
    c.setAttribute('aria-expanded', 'false');
  });

  if (!isExpanded) {
    card.classList.add('expanded');
    card.setAttribute('aria-expanded', 'true');
    card.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.02)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
    changeIntroContent(card.id);
    toggleIntroStyle(card);
  } else {
    restoreIntroOriginal();
    toggleIntroStyle(null);
  }
}

// ===============================
// INTRO DINÁMICO
// ===============================
function toggleIntroStyle(card) {
  if (window.innerWidth < DESKTOP_MIN_WIDTH) return;
  intro.classList.remove("activo", "active");
  if (card === cardDev) intro.classList.add("activo");
  else if (card === cardCoach) intro.classList.add("active");
  activeCard = card;
}

// ===============================
// DETALLE DE PROYECTOS
// ===============================
function changeIntroContent(cardId) {
  if (cardId === "card-dev") {
    intro.innerHTML = `
    <div class="dev-photo" >
      <img src="img/undraw_sharing-knowledge_2jx3.svg" alt="Cristian Juvinao">
    </div>
    `;
  } else if (cardId === "card-dev-projects") { 
    const defaultProjectHTML = `
<div class="project-card">
  <img class="project-card-img" src="img/joshua-hoehne-5T4aOLnsb6Y-unsplash.webp" alt="Diseño UI - App Música">
  <div class="project-card-overlay">
    <h2 class="project-card-title">Diseño UI - App de Música</h2>
    <p class="project-card-desc">
      Interfaz inspirada en Spotify, diseñada en Figma y maquetada en HTML/CSS Grid. Enfocada en una experiencia visual moderna y navegación intuitiva.
    </p>
    <div class="project-card-tech">
      <div class="tech-tags">
        <span class="skill">HTML</span>
        <span class="skill">CSS Grid</span>
        <span class="skill">Figma</span>
        <span class="skill">UX/UI Design</span>
      </div>
    </div>
    <a class="project-card-btn" href="https://tuweb.com/diseno-ui-musica" target="_blank">
      Ver Proyecto
    </a>
  </div>
</div>
    `;
    intro.innerHTML = defaultProjectHTML;

    const projects = {
      "portafolio-3d": {
        title: "Portafolio 3D Interactivo",
        img: "img/boitumelo-_8gR561QtEA-unsplash.webp",
        desc: "Portafolio 3D con animaciones interactivas y experiencia inmersiva.",
        desc2: "Diseñado con Three.js y React para mostrar proyectos de forma visual y fluida.",
        tech: ["Three.js", "React", "CSS Animations", "GitHub"],
        link: "https://tuweb.com/portafolio-3d"
      },
      "ceasy": {
        title: "Ceasy",
        img: "img/roman-skrypnyk-DEga33BYvmA-unsplash.webp",
        desc: "Aplicación web para análisis de datos y visualización mediante gráficos dinámicos.",
        tech: ["HTML", "CSS", "JavaScript", "Chart.js", "API REST"],
        link: "https://ceasy.netlify.app/"
      },
      "ceasy-2": {
        title: "Ceasy v2",
        img: "img/roman-skrypnyk-DEga33BYvmA-unsplash.webp",
        desc: "Segunda versión con mejoras en interfaz, rendimiento y exportación avanzada.",
        tech: ["HTML", "CSS", "JavaScript", "Chart.js", "API REST"],
        link: "https://ceasy.netlify.app/-v2"
      },
      "ceasy-3": {
        title: "Ceasy v3",
        img: "img/roman-skrypnyk-DEga33BYvmA-unsplash.webp",
        desc: "Versión extendida con gráficos interactivos, reportes y visualización optimizada.",
        tech: ["HTML", "CSS", "JavaScript", "Chart.js", "API REST"],
        link: "https://ceasy.netlify.app/-v3"
      },
      "diseno-ui-musica": {
        title: "Diseño UI - App de Música",
        img: "img/joshua-hoehne-5T4aOLnsb6Y-unsplash.webp",
        desc: "Interfaz inspirada en Spotify, diseñada en Figma y maquetada con CSS Grid.",
        tech: ["HTML", "CSS Grid", "Figma", "UX/UI Design"],
        link: "https://tuweb.com/diseno-ui-musica"
      }
    };

    function showProjectDetail(projectId) {
      const project = projects[projectId] || projects["diseno-ui-musica"];
      intro.classList.add('fade-out');
      setTimeout(() => {
        intro.innerHTML = `
 <div class="project-card">
  <img class="project-card-img" src="${project.img}">
  <div class="project-card-overlay">
    <h2 class="project-card-title">${project.title}</h2>
    <p class="project-card-desc">${project.desc}</p>
    ${project.desc2 ? `<p class="project-card-desc">${project.desc2}</p>` : ""}
    <div class="project-card-tech">
      <div class="tech-tags">
        ${project.tech.map(t => `<span class="skill">${t}</span>`).join("")}
      </div>
    </div>
    <a class="project-card-btn" href="${project.link}" target="_blank">Ver Proyecto</a>
  </div>
</div>
`;
        intro.classList.remove('fade-out');
      }, 300);
    }

    document.querySelectorAll('#card-dev-projects .project').forEach(project => {
      project.addEventListener('click', () => {
        const projectId = project.dataset.project;
        showProjectDetail(projectId);
      });
    });
  }
}

// ===============================
// RESTAURAR INTRO ORIGINAL
// ===============================
function restoreIntroOriginal() {
  intro.innerHTML = introOriginalHTML;
}

// ===============================
// RESET AL CAMBIAR TAMAÑO
// ===============================
window.addEventListener("resize", () => {
  if (window.innerWidth < DESKTOP_MIN_WIDTH && activeCard) {
    intro.classList.remove("activo", "active");
    activeCard = null;
    restoreIntroOriginal();
    document.querySelectorAll('.card').forEach(c => c.classList.remove('expanded'));
  }
});
