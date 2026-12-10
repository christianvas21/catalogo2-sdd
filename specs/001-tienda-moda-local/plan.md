# Implementation Plan: Tienda en línea Moda Local

**Branch**: `001-tienda-moda-local` | **Date**: 2026-12-10 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-tienda-moda-local/spec.md`

## Summary

Tienda de ropa "Moda Local" hecha solo con archivos estáticos: catálogo por categorías con
búsqueda y filtro, detalle de prenda con tallas (agotadas tachadas), carrito guardado en
`localStorage` y pedido final enviado por WhatsApp (enlace `wa.me` con el mensaje ya escrito)
al +503 7818-3594, con pago solo en efectivo contra entrega.

Enfoque técnico: HTML + CSS + JavaScript estándar, sin librerías, frameworks ni paso de
compilación. Cuatro páginas HTML que comparten scripts clásicos (`<script src>`, no módulos,
para que también funcione abriendo el archivo directamente). Los datos del catálogo viven en
un arreglo de JavaScript (`datos/catalogo.js`). En lugar de fotos de servicios aleatorios, cada
prenda muestra un ícono SVG propio de su categoría; el campo `foto` de cada prenda queda listo
para apuntar a una foto real en `img/prendas/` y, si existe, reemplaza al ícono. Se publica en
GitHub Pages desde la raíz del repositorio usando solo rutas relativas.

## Technical Context

**Language/Version**: HTML5, CSS3 y JavaScript ES2017+ (sin transpilar), scripts clásicos

**Primary Dependencies**: Ninguna. Sin librerías, frameworks, CDN ni fuentes externas (fuentes del sistema)

**Storage**: `localStorage` del navegador, solo para el carrito (clave `modaLocal.carrito`). El catálogo es un archivo JS del proyecto. Los datos personales del cliente NO se guardan (FR-020)

**Testing**: Pruebas manuales en el navegador (modo celular 360 px y escritorio) según [quickstart.md](./quickstart.md); página auxiliar `pruebas.html` que comprueba en el navegador las funciones de cálculo, formato y mensaje (sin instalar nada)

**Target Platform**: Navegadores modernos (Chrome, Firefox, Safari, Edge) en celular y escritorio; publicado en GitHub Pages (hosting estático)

**Project Type**: Sitio web estático (varias páginas HTML)

**Performance Goals**: Búsqueda y filtro en < 1 s con 200 prendas (SC-007); primera carga ligera en datos móviles (sin fotos pesadas: íconos SVG de pocos KB)

**Constraints**: Sin servidor ni base de datos; sin desplazamiento horizontal a 360 px; elementos tocables ≥ 44 × 44 px; texto ≥ 16 px; todo en español; rutas relativas (el sitio vive en un subdirectorio `/<repositorio>/` de GitHub Pages); funciona también abriendo `index.html` directamente

**Paleta de color (FR-023, FR-024)**: definida solo en las variables `:root` de `css/estilos.css`. `--color-principal` beige `#d8c3a5` (fondo de encabezado, botones, categoría activa, talla elegida); `--color-principal-oscuro` `#c9ad84` (hover); `--color-principal-claro` `#f5efe6` (aviso de pago, hover de botones secundarios); `--color-sobre-principal` marrón `#3d2e1f` (texto sobre beige); `--color-principal-texto` tostado `#7a5a36` (enlaces, precios y bordes sobre blanco). Ningún selector usa colores principales escritos a mano: todo pasa por estas variables

**Scale/Scope**: 4 páginas, 5 categorías, catálogo de ejemplo de ~20 prendas (diseñado para hasta 200), un único número de WhatsApp

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Cómo lo cumple el plan | Estado |
|-----------|------------------------|--------|
| I. Primero el celular | CSS base escrito para 360 px; `@media (min-width: 600px)` y `(min-width: 960px)` para más columnas. Botones de categoría en fila con desplazamiento horizontal propio (no de la página). Botones y controles de cantidad ≥ 44 px; texto base 16 px; `<meta name="viewport">` | ✅ |
| II. Sencillez: sin servidor ni BD | Solo archivos estáticos; catálogo en `datos/catalogo.js`; carrito en `localStorage`; pedido por enlace `wa.me`. Sin frameworks ni compilación. Varias páginas HTML en vez de un enrutador propio (la opción más simple) | ✅ |
| III. Interfaz en español | `<html lang="es">`, todos los textos, `alt` y mensajes en español; precios con `Intl.NumberFormat('es-ES')` → "US$ 25,00"; errores del formulario dicen qué corregir | ✅ |
| IV. Código para quien aprende | Carpetas planas (`css/`, `js/`, `datos/`, `img/`); un archivo JS por responsabilidad; funciones cortas con nombres completos y comentarios; sin módulos ni sintaxis rebuscada | ✅ |
| V. Prueba manual en el navegador | [quickstart.md](./quickstart.md) con pasos por historia, en modo celular y escritorio, con revisión de consola sin errores | ✅ |
| Accesibilidad del color | Texto sobre beige en marrón oscuro (≈ 7:1) y enlaces/precios en tostado sobre blanco (≈ 6:1), ambos ≥ 4,5:1; bordes de botones ≥ 3:1 (FR-024) | ✅ |
| Restricción: datos sensibles | `localStorage` guarda solo líneas del carrito (prenda, talla, cantidad, precio). Nombre, teléfono y dirección solo existen en memoria mientras se arma el mensaje | ✅ |
| Restricción: imágenes optimizadas | Íconos SVG por categoría (< 3 KB c/u). Guía para fotos reales: WebP/JPG ≤ 800 px de ancho y ≤ 150 KB, `loading="lazy"` | ✅ |

**Resultado**: sin violaciones; no hace falta llenar *Complexity Tracking*.

**Re-evaluación tras la Fase 1**: el diseño (modelo de datos, contratos y quickstart) no agrega
dependencias, servidor ni almacenamiento de datos personales. La página `pruebas.html` es un
archivo estático más, sin herramientas. Se mantiene ✅ en todos los principios.

## Project Structure

### Documentation (this feature)

```text
specs/001-tienda-moda-local/
├── plan.md              # Este archivo
├── research.md          # Fase 0: decisiones técnicas
├── data-model.md        # Fase 1: entidades, validaciones y estados
├── quickstart.md        # Fase 1: guía de prueba manual
├── contracts/           # Fase 1: contratos de interfaz
│   ├── paginas-ui.md          # Páginas, parámetros de URL y elementos obligatorios
│   ├── datos-catalogo.md      # Formato de datos/catalogo.js y js/config.js
│   ├── carrito-localstorage.md# Formato guardado del carrito
│   └── mensaje-whatsapp.md    # Enlace y plantilla del mensaje del pedido
└── tasks.md             # Fase 2 (/speckit-tasks; no lo crea este comando)
```

### Source Code (repository root)

```text
index.html              # Catálogo: botones de categoría, buscador y cuadrícula
prenda.html             # Detalle de una prenda (prenda.html?id=...)
carrito.html            # Carrito: líneas, cantidades, total y avisos
finalizar.html          # Formulario de entrega, envío a WhatsApp y confirmación
pruebas.html            # Comprobaciones en el navegador de las funciones puras (no enlazada)
.nojekyll               # Indica a GitHub Pages que sirva los archivos tal cual

css/
└── estilos.css         # Estilos únicos, primero celular

js/
├── config.js           # Nombre de la tienda y número de WhatsApp (un solo lugar)
├── utilidades.js       # formatearPrecio, normalizarTexto, escaparHtml, leerParametroUrl
├── catalogo.js         # Buscar/filtrar prendas, buscar por id, estado "Agotado", imagen o ícono
├── carrito.js          # Leer/guardar en localStorage, agregar, cambiar, quitar, totales, revisar contra catálogo
├── pedido.js           # validarDatosEntrega, armarMensajePedido, armarEnlaceWhatsapp (puras)
├── encabezado.js       # Indicador del carrito y aviso fijo de pago en todas las páginas
├── pagina-catalogo.js  # Lógica de index.html
├── pagina-prenda.js    # Lógica de prenda.html
├── pagina-carrito.js   # Lógica de carrito.html
└── pagina-finalizar.js # Lógica de finalizar.html (formulario, abrir WhatsApp, confirmación)

datos/
└── catalogo.js         # Arreglo CATALOGO con las prendas (lo edita el dueño)

img/
├── iconos/             # Un SVG por categoría: camisas.svg, pantalones.svg, vestidos.svg,
│                       # chaquetas.svg, zapatos.svg
└── prendas/            # Aquí van las fotos reales (vacía al inicio)
    └── LEEME.md        # Cómo nombrar, optimizar y enlazar las fotos
```

**Structure Decision**: sitio estático de una sola carpeta raíz, con la estructura plana que
pide la constitución (`index.html`, `css/`, `js/`, `datos/`, `img/`). Cada página HTML carga, en
este orden, `js/config.js`, `datos/catalogo.js`, `js/utilidades.js`, `js/catalogo.js`,
`js/carrito.js`, `js/encabezado.js` y su propio `js/pagina-*.js` (`finalizar.html` y
`pruebas.html` cargan además `js/pedido.js` antes de su script). Los archivos de funciones
(`utilidades`, `catalogo`, `carrito`, `pedido`) no tocan la página al cargarse; solo los
`pagina-*.js` y `encabezado.js` leen y modifican el HTML. GitHub Pages sirve la raíz de
la rama principal.

## Complexity Tracking

No aplica: el Constitution Check no tiene violaciones.
