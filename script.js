const header = document.getElementById("header");
const menu = document.getElementById("nav-menu");
const hamburger = document.querySelector(".hamburger");

const icon = hamburger.querySelector("i");

function setMenu(open) {
  menu.classList.toggle("show", open);
  hamburger.setAttribute("aria-expanded", open);
  hamburger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  icon.className = open ? "fas fa-xmark" : "fas fa-bars";
  document.body.classList.toggle("menu-open", open);
}

function toggleMenu() {
  setMenu(!menu.classList.contains("show"));
}

document.addEventListener("click", (event) => {
  if (!menu.contains(event.target) && !hamburger.contains(event.target)) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

window.addEventListener("scroll", () => header.classList.toggle("solid", window.scrollY > 20), { passive: true });

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  tsParticles.load("tsparticles", {
    fpsLimit: 60,
    background: { color: "#000000" },
    fullScreen: { enable: false },
    particles: {
      number: { value: 45, density: { enable: true, area: 900 } },
      color: { value: "#ffffff" },
      links: { enable: false },
      move: { enable: true, speed: 0.4, outModes: { default: "bounce" } },
      size: { value: 1.5 },
      opacity: { value: 0.35 },
    },
  });
}

AOS.init({
  once: true,
  duration: 700,
  offset: 80,
  easing: "ease-out-cubic",
  disable: () => matchMedia("(prefers-reduced-motion: reduce)").matches,
});
