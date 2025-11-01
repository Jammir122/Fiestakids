// Obtener elementos
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const captionText = document.getElementById("caption");
const closeBtn = document.getElementsByClassName("close")[0];

// Asignar evento click a todas las imágenes del carrusel
document.querySelectorAll('.carousel-cell img').forEach(img => {
  img.addEventListener('click', () => {
    modal.style.display = "block";
    modalImg.src = img.src;
  });
});

// Cerrar modal al hacer clic en la X
closeBtn.onclick = () => {
  modal.style.display = "none";
};

// Cerrar modal al hacer clic fuera de la imagen
window.onclick = (event) => {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};
