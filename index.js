// Este código controla la reproducción automática de un video de fondo al cargar 
// la página y aplica efectos de aparición (animaciones) a secciones y tarjetas 
// al hacer scroll, haciendo que los elementos se vuelvan visibles cuando el 
// usuario se desplaza hacia ellos.

document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("videoFondo");
  video.play();
  video.addEventListener("ended", () => {
    console.log("Video finalizado 🎬");
  });
});

const secciones = document.querySelectorAll('.seccion');

function mostrarSeccion() {
  const scrollY = window.scrollY;
  secciones.forEach(sec => {
    const altura = sec.offsetTop - 500;
    if (scrollY > altura) {
      sec.classList.add("visible");
    }
  });
}

window.addEventListener('scroll', mostrarSeccion);

const cards = document.querySelectorAll('#quienes .card');

function animarCards() {
  const scrollY = window.scrollY;
  cards.forEach(card => {
    const altura = card.offsetTop - 500;
    if (scrollY > altura) {
      card.classList.add("visible");
    }
  });
}

window.addEventListener('scroll', animarCards);

const asociacionCards = document.querySelectorAll('#asociaciones .asociacion-card');

function animarAsociaciones() {
  const scrollY = window.scrollY;
  asociacionCards.forEach(card => {
    const altura = card.offsetTop - 500;
    if (scrollY > altura) {
      card.classList.add("visible");
    }
  });
}

window.addEventListener('scroll', animarAsociaciones);
