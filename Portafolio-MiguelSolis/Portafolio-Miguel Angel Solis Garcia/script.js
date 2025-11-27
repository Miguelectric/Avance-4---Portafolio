const API_BASE = "https://portfolio-api-three-black.vercel.app/api/v1";
const ITSON_ID = "240843"; 

const projectsContainer = document.getElementById("projectsContainer");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTech = document.getElementById("modalTech");
const modalRepo = document.getElementById("modalRepo");
const swiperImages = document.getElementById("swiperImages");

async function loadProjects() {
  try {
    const res = await fetch(`${API_BASE}/publicProjects/${ITSON_ID}`);
    if (!res.ok) throw new Error("Error al cargar proyectos");

    const projects = await res.json();
    renderProjects(projects);
  } catch (err) {
    console.error(err);
    projectsContainer.innerHTML = "<p>Error al cargar proyectos.</p>";
  }
}

function renderProjects(projects) {
  projectsContainer.innerHTML = "";

  projects.forEach((p, index) => {
    const img = p.images?.[0] || "https://via.placeholder.com/300";

    const card = document.createElement("div");
    card.className = "project-card";
    card.setAttribute("data-aos", "fade-up");
    card.setAttribute("data-aos-delay", index * 80);

    card.innerHTML = `
      <img src="${img}">
      <h3>${p.title}</h3>
      <p>${p.description.substring(0, 70)}...</p>
      <button>Ver detalles</button>
    `;

    card.querySelector("button").addEventListener("click", () => openModal(p));
    projectsContainer.appendChild(card);
  });
}

function openModal(project) {
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalTech.textContent = project.technologies.join(", ");
  modalRepo.href = project.repository;

  swiperImages.innerHTML = "";

  project.images.forEach(imgUrl => {
    const slide = document.createElement("div");
    slide.classList.add("swiper-slide");
    slide.innerHTML = `<img src="${imgUrl}" />`;
    swiperImages.appendChild(slide);
  });

  new Swiper(".mySwiper", {
    pagination: { el: ".swiper-pagination" },
  });

  modal.classList.remove("hidden");
}

closeModal.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", e => {
  if (e.target === modal) modal.classList.add("hidden");
});

loadProjects();
