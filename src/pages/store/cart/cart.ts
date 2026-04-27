import { checkAuhtUser, logout } from "../../../utils/auth";
import type { CartItem } from "../../../types/product";

// ── Protección de ruta: solo clientes autenticados ──
checkAuhtUser(
  "/src/pages/auth/login/login.html",
  "/src/pages/admin/home/home.html",
  "client"
);

// ── Referencias al DOM ──
const listaCarrito = document.getElementById("lista-carrito") as HTMLDivElement;
const mensajeVacio = document.getElementById("mensaje-carrito-vacio") as HTMLParagraphElement;
const totalValor = document.getElementById("total-valor") as HTMLSpanElement;
const resumenTotal = document.getElementById("resumen-total") as HTMLDivElement;
const btnVaciar = document.getElementById("btn-vaciar") as HTMLButtonElement;
const btnLogout = document.getElementById("btn-logout") as HTMLButtonElement;

// ── Leer carrito desde localStorage ──
const obtenerCarrito = (): CartItem[] => {
  const data = localStorage.getItem("cart");
  return data ? (JSON.parse(data) as CartItem[]) : [];
};

// ── Guardar carrito en localStorage ──
const guardarCarrito = (carrito: CartItem[]): void => {
  localStorage.setItem("cart", JSON.stringify(carrito));
};

// ── Formatear precio ──
const formatearPrecio = (precio: number): string => {
  return precio.toLocaleString("es-AR");
};

// ── Calcular total del carrito ──
const calcularTotal = (carrito: CartItem[]): number => {
  return carrito.reduce((acum, item) => acum + item.precio * item.cantidad, 0);
};

// ── Aumentar cantidad de un item ──
const aumentarCantidad = (id: number): void => {
  const carrito = obtenerCarrito();
  const item = carrito.find((i) => i.id === id);
  if (item) {
    item.cantidad += 1;
    guardarCarrito(carrito);
    renderizarCarrito();
  }
};

// ── Disminuir cantidad de un item (elimina si llega a 0) ──
const disminuirCantidad = (id: number): void => {
  const carrito = obtenerCarrito();
  const index = carrito.findIndex((i) => i.id === id);
  if (index !== -1) {
    if (carrito[index].cantidad > 1) {
      carrito[index].cantidad -= 1;
    } else {
      carrito.splice(index, 1);
    }
    guardarCarrito(carrito);
    renderizarCarrito();
  }
};

// ── Eliminar un item del carrito ──
const eliminarItem = (id: number): void => {
  const carrito = obtenerCarrito().filter((item) => item.id !== id);
  guardarCarrito(carrito);
  renderizarCarrito();
};

// ── Renderizar carrito en el DOM ──
const renderizarCarrito = (): void => {
  const carrito = obtenerCarrito();
  listaCarrito.innerHTML = "";

  if (carrito.length === 0) {
    mensajeVacio.style.display = "block";
    resumenTotal.style.display = "none";
    return;
  }

  mensajeVacio.style.display = "none";
  resumenTotal.style.display = "flex";

  carrito.forEach((item: CartItem) => {
    const subtotal = item.precio * item.cantidad;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="${item.imagen}" alt="Imagen de ${item.nombre}" />
      <div class="cart-item-info">
        <h3>${item.nombre}</h3>
        <p class="precio-unitario">Precio unitario: $${formatearPrecio(item.precio)}</p>
        <p class="subtotal">Subtotal: $${formatearPrecio(subtotal)}</p>
      </div>
      <div class="cart-item-controles">
        <button class="btn-cantidad btn-restar" data-id="${item.id}" aria-label="Disminuir cantidad">−</button>
        <span class="cantidad">${item.cantidad}</span>
        <button class="btn-cantidad btn-sumar" data-id="${item.id}" aria-label="Aumentar cantidad">+</button>
        <button class="btn-eliminar" data-id="${item.id}">Eliminar</button>
      </div>
    `;

    listaCarrito.appendChild(div);
  });

  // Eventos de los botones generados dinámicamente
  listaCarrito.querySelectorAll(".btn-sumar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number((btn as HTMLButtonElement).dataset.id);
      aumentarCantidad(id);
    });
  });

  listaCarrito.querySelectorAll(".btn-restar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number((btn as HTMLButtonElement).dataset.id);
      disminuirCantidad(id);
    });
  });

  listaCarrito.querySelectorAll(".btn-eliminar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number((btn as HTMLButtonElement).dataset.id);
      eliminarItem(id);
    });
  });

  // Actualizar total
  const total = calcularTotal(carrito);
  totalValor.textContent = `$${formatearPrecio(total)}`;
};

// ── Evento: vaciar carrito completo ──
btnVaciar.addEventListener("click", () => {
  const confirmacion = confirm("¿Estás seguro de que querés vaciar el carrito?");
  if (confirmacion) {
    guardarCarrito([]);
    renderizarCarrito();
  }
});

// ── Evento: logout ──
btnLogout.addEventListener("click", () => {
  logout();
});

// ── Inicialización ──
renderizarCarrito();
