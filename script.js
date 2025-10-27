const carritoBtn = document.getElementById("carrito-btn");
const carrito = document.getElementById("carrito");
const cerrarCarrito = document.getElementById("cerrar-carrito");
const vaciarCarrito = document.getElementById("vaciar-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const total = document.getElementById("total");

let carritoItems = [];

document.querySelectorAll(".btn-comprar").forEach(boton => {
    boton.addEventListener("click", () => {
        const nombre = boton.dataset.nombre;
        const precio = parseInt(boton.dataset.precio);
        const itemExistente = carritoItems.find(i => i.nombre === nombre);

        if (itemExistente) {
            itemExistente.cantidad++;
        } else {
            carritoItems.push({ nombre, precio, cantidad: 1 });
        }
        actualizarCarrito();
    });
});

carritoBtn.addEventListener("click", () => carrito.classList.add("abierto"));
cerrarCarrito.addEventListener("click", () => carrito.classList.remove("abierto"));

vaciarCarrito.addEventListener("click", () => {
    carritoItems = [];
    actualizarCarrito();
});

function actualizarCarrito() {
    listaCarrito.innerHTML = "";
    let totalPrecio = 0;

    carritoItems.forEach(item => {
        totalPrecio += item.precio * item.cantidad;
        const div = document.createElement("div");
        div.innerHTML = `
            <span>${item.nombre} x${item.cantidad}</span>
            <span>$${(item.precio * item.cantidad).toLocaleString()}</span>
        `;
        listaCarrito.appendChild(div);
    });

    contadorCarrito.textContent = carritoItems.length;
    total.textContent = `Total: $${totalPrecio.toLocaleString()}`;
    
}

const fadeElements = document.querySelectorAll(".fade");

    function checkScroll() {
      fadeElements.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          // delay escalonado según posición
          el.style.transitionDelay = `${index * 0.2}s`;
          el.classList.add("visible");
        }
      });
    }

