# Food Store – Primer Parcial Programación III

## Descripción

**Food Store** es una aplicación frontend de tienda de comidas desarrollada con HTML5, CSS3, TypeScript y Vite. Permite a los usuarios autenticados navegar el catálogo de productos, buscar por nombre, filtrar por categoría y gestionar un carrito de compras con persistencia en `localStorage`.

Proyecto desarrollado como entrega del **Primer Parcial de Programación III** – Tecnicatura Universitaria en Programación (UTN – A Distancia).

---

## Funcionalidades

- **Login** con roles: cliente y administrador
- **Catálogo de productos** cargado dinámicamente desde datos en TypeScript
- **Búsqueda en tiempo real** de productos por nombre
- **Filtrado por categoría** desde el menú lateral
- **Carrito de compras** con persistencia en `localStorage`:
  - Agregar productos
  - Modificar cantidades
  - Eliminar ítems individuales
  - Vaciar el carrito completo
  - Cálculo automático del total
- **Protección de rutas** según rol del usuario

---

## Instrucciones para ejecutarlo

### Requisitos previos

- [Node.js](https://nodejs.org/) instalado
- `pnpm` como gestor de paquetes (recomendado por la cátedra)

Si no tenés `pnpm` instalado:

```bash
npm install -g pnpm
```

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/CorzoMatias/food-store-parcial.git
cd food-store-parcial

# 2. Instalar dependencias
pnpm install

# 3. Iniciar el servidor de desarrollo
pnpm dev
```

La aplicación estará disponible en: **http://localhost:5173**

---

## Credenciales de acceso

> El sistema de login no valida credenciales reales en esta instancia (el foco del parcial es la lógica frontend). Podés ingresar cualquier valor en email y contraseña.

| Campo | Valor |
|-------|-------|
| Correo electrónico | cualquier email válido (ej: `usuario@test.com`) |
| Contraseña | cualquier valor (ej: `1234`) |
| Rol | **Cliente** → accede al catálogo / **Admin** → accede al panel de administración |

---

## Cómo usar la aplicación

1. Accedé a `http://localhost:5173` → te redirige al **login**
2. Ingresá cualquier email y contraseña, seleccioná el rol **Cliente** y hacé click en **Ingresar**
3. Desde la pantalla de bienvenida, hacé click en **"Ver catálogo de productos"**
4. En el catálogo podés:
   - Buscar productos por nombre en el campo de búsqueda
   - Filtrar por categoría desde el menú lateral
   - Agregar productos al carrito con el botón "Agregar al carrito"
5. Hacé click en **"Ver carrito"** para revisar tu selección y el total

---

## Estructura del proyecto

```
src/
├── data/
│   └── data.ts              ← Datos de productos y categorías
├── pages/
│   ├── admin/home/          ← Panel del administrador
│   ├── auth/
│   │   ├── login/           ← Inicio de sesión
│   │   └── registro/        ← Registro de usuarios
│   ├── client/home/         ← Bienvenida del cliente
│   └── store/
│       ├── home/            ← Catálogo (búsqueda + filtros)
│       └── cart/            ← Carrito de compras
├── types/
│   ├── product.ts           ← Interfaces Product y CartItem
│   ├── category.ts          ← Interface ICategory
│   ├── IUser.ts             ← Interface IUser
│   └── Rol.ts               ← Type Rol
└── utils/
    ├── auth.ts              ← Protección de rutas y logout
    ├── localStorage.ts      ← Manejo de sesión en localStorage
    └── navigate.ts          ← Función de navegación
```

---

## Tecnologías utilizadas

- HTML5
- CSS3
- TypeScript
- Vite (bundler)
- localStorage (persistencia del carrito)
