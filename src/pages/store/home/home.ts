import { checkAuhtUser, logout } from "../../../utils/auth";
import { PRODUCTS, getCategories } from "../../../data/data";
import type { Product } from "../../../types/product";
import type { CartItem } from "../../../types/product";
import type { ICategory } from "../../../types/category";

// ── Protección de ruta: solo clientes autenticados ──
checkAuhtUser(
  "/src/pages/auth/login/login.html",
  "/src/pages/admin/home/home.html",
  "client"
);

// ── Referencias al DOM ──
const contenedorProductos = document.getElementById("contenedor-productos") as HTMLDivElement;
const listaCategorias = document.getElementById("lista-categorias") as HTMLUListElement;
const inputBusqueda = document.getElementById("input-busqueda") as HTMLInputElement;
const btnLimpiar = document.getElementById("btn-limpiar") as HTMLButtonElement;
const mensajeSinResultados = document.getElementById("mensaje-sin-resultados") as HTMLParagraphElement;
const btnLogout = document.getElementById("btn-logout") as HTMLButtonElement;
const toast = document.getElementById("toast") as HTMLDivElement;

// ── Estado de la aplicación ──
let categoriaActiva: string = "todas";
let textoBusqueda: string = "";

// ── Ruta base de imágenes ──
const getImagenPath = (nombreArchivo: string): string => {
  return `../../../../img/${nombreArchivo}`;
};

// ── Formatear precio ──
const formatearPrecio = (precio: number): string => {
  return precio.toLocaleString("es-AR");
};

// ── Mostrar toast de confirmación ──
const mostrarToast = (mensaje: string): void => {
  toast.textContent = mensaje;
  toast.classList.add("visible");
  setTimeout(() => {
    toast.classList.remove("visible");
  }, 2500);
};

// ── Leer carrito desde localStorage ──
const obtenerCarrito = (): CartItem[] => {
  const data = localStorage.getItem("cart");
  return data ? (JSON.parse(data) as CartItem[]) : [];
};

// ── Guardar carrito en localStorage ──
const guardarCarrito = (carrito: CartItem[]): void => {
  localStorage.setItem("cart", JSON.stringify(carrito));
};

// ── Agregar producto al carrito ──
const agregarAlCarrito = (producto: Product): void => {
  const carrito = obtenerCarrito();
  const existente = carrito.find((item) => item.id === producto.id);

  if (existente) {
    existente.cantidad += 1;
  } else {
    const nuevoItem: CartItem = {
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1,
      imagen: getImagenPath(producto.imagen),
    };
    carrito.push(nuevoItem);
  }

  guardarCarrito(carrito);
  mostrarToast(`✅ "${producto.nombre}" agregado al carrito`);
};

// ── Filtrar productos según estado actual ──
const filtrarProductos = (): Product[] => {
  let resultado = PRODUCTS;

  if (categoriaActiva !== "todas") {
    resultado = resultado.filter((p) =>
      p.categorias.some(
        (c) => c.nombre.toLowerCase() === categoriaActiva.toLowerCase()
      )
    );
  }

  if (textoBusqueda.trim() !== "") {
    const texto = textoBusqueda.toLowerCase().trim();
    resultado = resultado.filter((p) =>
      p.nombre.toLowerCase().includes(texto)
    );
  }

  return resultado;
};

// ── Renderizar productos en el DOM ──
const renderizarProductos = (): void => {
  const productos = filtrarProductos();
  contenedorProductos.innerHTML = "";

  if (productos.length === 0) {
    mensajeSinResultados.style.display = "block";
    return;
  }

  mensajeSinResultados.style.display = "none";

  productos.forEach((producto: Product) => {
    const imagen = getImagenPath(producto.imagen);

    const article = document.createElement("article");
    if (!producto.disponible) {
      article.classList.add("agotado");
    }

    article.innerHTML = `
      <h3>${producto.nombre}</h3>
      <img src="${imagen}" alt="Imagen de ${producto.nombre}" />
      <p class="descripcion">${producto.descripcion}</p>
      <p class="precio">$${formatearPrecio(producto.precio)}</p>
      ${!producto.disponible ? '<p class="badge-agotado">⚠ Agotado</p>' : ""}
      <button type="button" ${!producto.disponible ? "disabled" : ""}>
        ${producto.disponible ? "Agregar al carrito" : "Sin stock"}
      </button>
    `;

    if (producto.disponible) {
      const boton = article.querySelector("button") as HTMLButtonElement;
      boton.addEventListener("click", () => {
        agregarAlCarrito(producto);
      });
    }

    contenedorProductos.appendChild(article);
  });
};

// ── Renderizar categorías en el sidebar ──
const renderizarCategorias = (): void => {
  const categorias: ICategory[] = getCategories();

  categorias.forEach((categoria: ICategory) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = categoria.nombre;
    a.dataset.categoria = categoria.nombre;

    a.addEventListener("click", (e: Event) => {
      e.preventDefault();

      document.querySelectorAll("#lista-categorias a").forEach((link) => {
        link.classList.remove("activo");
      });
      a.classList.add("activo");

      categoriaActiva = categoria.nombre;
      renderizarProductos();
    });

    li.appendChild(a);
    listaCategorias.appendChild(li);
  });

  // Evento para "Todas"
  const linkTodas = listaCategorias.querySelector(
    '[data-categoria="todas"]'
  ) as HTMLAnchorElement;
  linkTodas.addEventListener("click", (e: Event) => {
    e.preventDefault();
    document.querySelectorAll("#lista-categorias a").forEach((link) => {
      link.classList.remove("activo");
    });
    linkTodas.classList.add("activo");
    categoriaActiva = "todas";
    renderizarProductos();
  });
};

// ── Evento: búsqueda en tiempo real ──
inputBusqueda.addEventListener("input", () => {
  textoBusqueda = inputBusqueda.value;
  renderizarProductos();
});

// ── Evento: limpiar búsqueda ──
btnLimpiar.addEventListener("click", () => {
  inputBusqueda.value = "";
  textoBusqueda = "";
  renderizarProductos();
});

// ── Evento: logout ──
btnLogout.addEventListener("click", () => {
  logout();
});

// ── Inicialización ──
renderizarCategorias();
renderizarProductos();
