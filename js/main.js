window.addEventListener("load", () => {

    const menu = document.querySelector(".anim-menu");
    const titulo = document.querySelector(".anim-titulo");
    const subtitulo = document.querySelector(".anim-subtitulo");
    const textos = document.querySelectorAll(".anim-texto");
    const imagen = document.querySelector(".anim-imagen");

    if (menu) {
        setTimeout(() => menu.classList.add("animar"), 200);
    }

    if (titulo) {
        setTimeout(() => titulo.classList.add("animar"), 500);
    }

    if (subtitulo) {
        setTimeout(() => subtitulo.classList.add("animar"), 700);
    }

    textos.forEach((el, i) => {
        setTimeout(() => el.classList.add("animar"), 1000 + i * 150);
    });

    if (imagen) {
        setTimeout(() => imagen.classList.add("animar"), 1300);
    }

});

document.addEventListener("DOMContentLoaded", () => {

  const secciones = document.querySelectorAll(".seccion");

  if (secciones.length === 0) {
    console.warn("No se encontraron secciones");
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("activa");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  secciones.forEach(sec => observer.observe(sec));
});
// MENU ANIMADO POR SCROLL
const menu = document.querySelector(".menu");
const logo = document.getElementById("logo");

let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  // Baja -> ocultar botones
  if (currentScroll > 150 && currentScroll > lastScroll) {
    menu.classList.add("menu-compacto");
  }

  // Sube -> mostrar botones
  if (currentScroll < lastScroll) {
    menu.classList.remove("menu-compacto");
  }

  lastScroll = currentScroll;
});

// LOGO COMO BOTON AL INICIO
logo.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
})