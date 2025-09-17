/* ==== NAVEGACIÓN DE SECCIONES ==== */
const links = document.querySelectorAll(".navbar a");
const sections = document.querySelectorAll("main section");

links.forEach(link => {
  link.addEventListener("click", () => {
    const sectionId = link.dataset.section;
    sections.forEach(sec => sec.classList.remove("active"));
    links.forEach(l => l.classList.remove("active"));
    document.getElementById(sectionId).classList.add("active");
    link.classList.add("active");
  });
});

/* ==== MENÚ HAMBURGUESA ==== */
const hamburger = document.getElementById("hamburger");
const navbar = document.querySelector(".navbar");
hamburger.addEventListener("click", () => navbar.classList.toggle("show"));

/* ==== CARRITO DE COMPRAS ==== */
const listaCarrito = document.getElementById("listaCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const vaciarCarrito = document.getElementById("vaciarCarrito");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
renderCarrito();

document.querySelectorAll(".btn-agregar").forEach(btn => {
  btn.addEventListener("click", () => {
    const nombre = btn.dataset.nombre;
    const precio = parseFloat(btn.dataset.precio);
    carrito.push({nombre, precio});
    guardarCarrito();
    renderCarrito();

    // ✅ Agregado: Feedback visual
    btn.textContent = "✔ Agregado";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = "Agregar";
      btn.disabled = false;
    }, 1500);
  });
});

vaciarCarrito.addEventListener("click", () => {
  carrito = [];
  guardarCarrito();
  renderCarrito();
});

function renderCarrito(){
  listaCarrito.innerHTML = "";
  let total = 0;
  carrito.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - $${item.precio.toFixed(2)}`;
    const eliminar = document.createElement("button");
    eliminar.textContent = "Eliminar";
    eliminar.addEventListener("click", () => {
      carrito.splice(index,1);
      guardarCarrito();
      renderCarrito();
    });
    li.appendChild(eliminar);
    listaCarrito.appendChild(li);
    total += item.precio;
  });
  totalCarrito.textContent = total.toFixed(2);
}

function guardarCarrito(){
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

/* ==== FORMULARIO DE SUSCRIPCIÓN ==== */
const formSuscripcion = document.getElementById("formSuscripcion");
const msgSuscripcion = document.getElementById("msgSuscripcion");
formSuscripcion.addEventListener("submit", e => {
  e.preventDefault();
  msgSuscripcion.textContent = "✅ ¡Gracias por suscribirte!";
  formSuscripcion.reset();
});

/* ==== FILTRO DE PRODUCTOS ==== */
const filtroInput = document.getElementById("filtroProductos");
filtroInput.addEventListener("input", () => {
  const term = filtroInput.value.toLowerCase();
  document.querySelectorAll(".catalog-card").forEach(card => {
    const texto = card.innerText.toLowerCase();
    card.style.display = texto.includes(term) ? "block" : "none";
  });
});

/* ==== BUSCADORES POR SECCIÓN ==== */
document.querySelectorAll('.buscador-seccion').forEach(input => {
  input.addEventListener('input', () => {
    const termino = input.value.toLowerCase();
    const seccion = input.closest('section');
    const tarjetas = seccion.querySelectorAll('.catalog-card');

    tarjetas.forEach(card => {
      const contenido = card.innerText.toLowerCase();
      card.style.display = contenido.includes(termino) ? 'block' : 'none';
    });
  });
});

/* ==== CARRUSEL AUTOMÁTICO ==== */
let slideIndex = 0;
function showSlides() {
  const slides = document.querySelectorAll(".slides");
  slides.forEach(s => s.style.display = "none");
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  slides[slideIndex-1].style.display = "block";
  setTimeout(showSlides, 4000); // 4 segundos por slide
}
showSlides();