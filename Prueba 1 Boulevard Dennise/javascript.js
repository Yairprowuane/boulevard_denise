// Funcionalidad del Carrusel de Videos
let currentSlideIndex = 0;

function currentSlide(index) {
  showSlide(index);
}

function nextSlide() {
  currentSlideIndex = (currentSlideIndex + 1) % 4;
  showSlide(currentSlideIndex);
}

function prevSlide() {
  currentSlideIndex = (currentSlideIndex - 1 + 4) % 4;
  showSlide(currentSlideIndex);
}

function showSlide(index) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');
  
  if (slides.length > 0) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlideIndex = index;
  }
}

// Agregar event listeners para los botones del carrusel
const nextBtn = document.getElementById('carousel-next');
const prevBtn = document.getElementById('carousel-prev');

if (nextBtn) nextBtn.addEventListener('click', nextSlide);
if (prevBtn) prevBtn.addEventListener('click', prevSlide);

// Auto-avance del carrusel cada 6 segundos
setInterval(nextSlide, 6000);

const productos = [
  {
    nombre: "Chaqueta Bomber",
    precio: 800,
    imagen: "./Imagenes/Productos 2026/chaqueta.jpg",
    tallas: ["S", "M", "L"],
    genero: "hombres",
    color: "negro",
    categoria: "Ropa Urbana",
    etiqueta: "Nuevo",
    descuento: 0
  },
  {
    nombre: "Sudadera con Capucha",
    precio: 550,
    imagen: "./Imagenes/Productos 2026/sudadera.jpg",
    tallas: ["S", "M", "L", "XL"],
    genero: "mujeres",
    color: "azul",
    categoria: "Ropa Casual",
    etiqueta: "-21%",
    descuento: 21,
    precioOriginal: 700
  },
  {
    nombre: "Pantalón Cargo",
    precio: 520,
    imagen: "./Imagenes/Productos 2026/pantalon.jpg",
    tallas: ["M", "L", "XL"],
    genero: "ninos",
    color: "blanco",
    categoria: "Ropa Infantil",
    etiqueta: "Nuevo",
    descuento: 0
  },
  {
    nombre: "Camisa Denim",
    precio: 680,
    imagen: "./Imagenes/Productos 2026/chaqueta.jpg",
    tallas: ["S", "M", "L", "XL"],
    genero: "mujeres",
    color: "azul",
    categoria: "Ropa Casual",
    etiqueta: "Nuevo",
    descuento: 0
  }
];

const contenedor = document.getElementById("productos");
const filtroGenero = document.getElementById("filtro-genero");
const filtroColor = document.getElementById("filtro-color");
const filtroBusqueda = document.getElementById("filtro-busqueda");
const carrito = [];
const carritoDiv = document.getElementById("carrito-items");
const comprarBtn = document.getElementById("comprar");

function mostrarProductos(listaProductos) {
  if (!contenedor) return;
  contenedor.innerHTML = "";
  listaProductos.forEach((p, index) => {
    const div = document.createElement("div");
    div.classList.add("producto");
    const badge = p.descuento > 0
      ? `<span class="product-badge discount">${p.etiqueta}</span>`
      : `<span class="product-badge new">${p.etiqueta}</span>`;
    const precioHTML = p.descuento > 0
      ? `<div class="price-block"><span class="old-price">$${p.precioOriginal}</span><span>$${p.precio}</span></div>`
      : `<p>$${p.precio}</p>`;

    div.innerHTML = `
      <div class="producto-imagen">
        <img src="${p.imagen}" alt="${p.nombre}">
        ${badge}
      </div>
      <div class="producto-contenido">
        <h3>${p.nombre}</h3>
        <p>${p.categoria}</p>
        ${precioHTML}
        <div class="tallas">
          ${p.tallas.map(t => `<div class="size-chip">${t}</div>`).join("")}
        </div>
      </div>
      <button onclick="agregarCarrito(${index})">Agregar al carrito</button>
    `;
    contenedor.appendChild(div);
  });
}

function filtrarProductos() {
  if (!contenedor) return;
  const generoSeleccionado = filtroGenero ? filtroGenero.value : "todos";
  const colorSeleccionado = filtroColor ? filtroColor.value : "todos";
  const busqueda = filtroBusqueda ? filtroBusqueda.value.toLowerCase() : "";

  const productosFiltrados = productos.filter(producto => {
    const cumpleGenero = generoSeleccionado === "todos" || producto.genero === generoSeleccionado;
    const cumpleColor = colorSeleccionado === "todos" || producto.color === colorSeleccionado;
    const cumpleBusqueda =
      producto.nombre.toLowerCase().includes(busqueda) ||
      producto.categoria.toLowerCase().includes(busqueda);

    return cumpleGenero && cumpleColor && cumpleBusqueda;
  });

  mostrarProductos(productosFiltrados);
}

function agregarCarrito(index) {
  carrito.push(productos[index]);
  actualizarCarrito();
}

function actualizarCarrito() {
  if (!carritoDiv) return;
  carritoDiv.innerHTML = carrito.map(p => `<p>${p.nombre} - $${p.precio}</p>`).join("");
}

if (filtroGenero) filtroGenero.addEventListener("change", filtrarProductos);
if (filtroColor) filtroColor.addEventListener("change", filtrarProductos);
if (filtroBusqueda) filtroBusqueda.addEventListener("input", filtrarProductos);
if (comprarBtn) {
  comprarBtn.addEventListener("click", () => {
    alert("Compra realizada con éxito");
    carrito.length = 0;
    actualizarCarrito();
  });
}

// Funcionalidad de búsqueda desde header
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const urlParams = new URLSearchParams(window.location.search);
const searchTerm = urlParams.get("buscar");
const categoriaSeleccionada = urlParams.get("categoria");

if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    const term = searchInput.value.trim();
    if (term) {
      window.location.href = `tienda.html?buscar=${encodeURIComponent(term)}`;
    }
  });
}

if (searchInput) {
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      const term = searchInput.value.trim();
      if (term) {
        window.location.href = `tienda.html?buscar=${encodeURIComponent(term)}`;
      }
    }
  });
}

function filtrarPorCategoria() {
  if (!contenedor) return;
  let productosFiltrados = [...productos];

  // Filtrar por categoría si viene en URL
  if (categoriaSeleccionada) {
    if (categoriaSeleccionada === "nuevo") {
      productosFiltrados = productosFiltrados.filter(p => p.etiqueta === "Nuevo");
    } else if (categoriaSeleccionada === "ofertas") {
      productosFiltrados = productosFiltrados.filter(p => p.descuento > 0);
    } else if (categoriaSeleccionada === "hombres") {
      productosFiltrados = productosFiltrados.filter(p => p.genero === "hombres");
    } else if (categoriaSeleccionada === "mujer") {
      productosFiltrados = productosFiltrados.filter(p => p.genero === "mujeres");
    } else if (categoriaSeleccionada === "ninos") {
      productosFiltrados = productosFiltrados.filter(p => p.genero === "ninos");
    }
  }

  mostrarProductos(productosFiltrados);
}

if (contenedor) {
  if (searchTerm) {
    searchInput.value = searchTerm;
    if (filtroBusqueda) {
      filtroBusqueda.value = searchTerm;
    }
    filtrarProductos();
  } else if (categoriaSeleccionada) {
    filtrarPorCategoria();
  } else {
    mostrarProductos(productos);
  }
}

// Manejo de dropdowns en el header
const dropdowns = document.querySelectorAll(".nav-dropdown");

dropdowns.forEach((dropdown) => {
  const toggle = dropdown.querySelector(".dropdown-toggle");
  const dropdownLinks = dropdown.querySelectorAll(".dropdown-menu a");

  if (toggle) {
    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      dropdown.classList.toggle("active");
    });
  }

  dropdownLinks.forEach((link) => {
    link.addEventListener("click", () => {
      dropdown.classList.remove("active");
    });
  });
});

// Cerrar dropdown cuando se hace clic afuera
document.addEventListener("click", (e) => {
  dropdowns.forEach((dropdown) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("active");
    }
  });
});

// Toggle menú móvil
const menuToggleBtn = document.getElementById('menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (menuToggleBtn && mainNav) {
  menuToggleBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}
