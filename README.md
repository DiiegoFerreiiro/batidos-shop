# 🥤 Batido Bar — Tienda web de batidos

Aplicación web de venta de batidos naturales hecha con **React + TypeScript** (Vite) para el ejercicio de React de DWEC (DAW).

## Funcionalidades

- **Página principal**: descripción de la tienda, mapa, teléfono, redes sociales y 8 batidos destacados (atributo booleano `destacado` en el JSON).
- **Productos**: listado paginado (8 por página, enlaces arriba y abajo) y buscador por texto en nombre o descripción (se ejecuta al pulsar *Buscar*; ignora mayúsculas y tildes).
- **Detalle de producto**: imagen, precio (y precio de oferta), título, descripción, tamaño, calorías, ingredientes, vegano, sin lactosa, stock y botón *Añadir al carrito*.
- **Carrito**: listado, aumentar/disminuir cantidad, eliminar un producto (con confirmación), vaciar carrito (con confirmación) y precio total. El carrito se guarda en `localStorage`.
- **Diseño responsive** con CSS propio (Flexbox + CSS Grid): ordenador, tablet y móvil.
- **Modo oscuro**: automático según el sistema operativo y con botón manual en la cabecera (la elección se guarda en `localStorage`).
- **Filtro por categoría y ordenación** (por precio o nombre) en la página de productos, combinables con el buscador.

## Tecnologías

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) como herramienta de desarrollo y *build*
- [React Router](https://reactrouter.com/) (`react-router-dom` v6) para la navegación entre páginas
- CSS propio (`src/styles.css`)

## Requisitos previos

1. **Node.js 18 o superior** (incluye `npm`). Descárgalo de <https://nodejs.org/> (versión LTS).
   Comprueba la instalación en una terminal:
   ```bash
   node -v
   npm -v
   ```
2. **Git** (<https://git-scm.com/>) para clonar el repositorio.

## Instalación y ejecución

```bash
# 1. Clonar el repositorio (necesitas acceso al repositorio privado)
git clone https://github.com/diegof192006/batidos-shop.git

# 2. Entrar en la carpeta del proyecto
cd batidos-shop

# 3. Instalar las dependencias (crea la carpeta node_modules)
npm install

# 4. Arrancar el servidor de desarrollo
npm run dev
```

Abre en el navegador la dirección que muestre la terminal (normalmente <http://localhost:5173>). Para detener el servidor pulsa `Ctrl + C`.

No se necesita configurar variables de entorno, base de datos ni ningún servidor adicional: los datos están en un fichero JSON dentro del proyecto.

> **Windows (PowerShell):** si `npm` da el error "la ejecución de scripts está deshabilitada", ejecuta una vez `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` o usa `npm.cmd` en lugar de `npm`.

### Otros comandos

| Comando           | Descripción                                                       |
| ----------------- | ----------------------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga automática                     |
| `npm run build`   | Comprueba los tipos (TypeScript) y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve en local la versión generada por `build`                    |

## Estructura del proyecto

```
├── public/images/        # Imágenes de los productos (SVG)
├── src/
│   ├── components/       # Header, Footer, ProductCard, Pagination, ConfirmDialog, PriceTag, ThemeToggle
│   ├── context/          # CartContext (estado global del carrito)
│   ├── data/products.json# Datos de los productos
│   ├── data/products.ts  # Acceso tipado a los datos
│   ├── pages/            # Home, Products, ProductDetail, Cart, NotFound
│   ├── types/            # Interfaces TypeScript
│   ├── styles.css        # Estilos
│   └── main.tsx          # Punto