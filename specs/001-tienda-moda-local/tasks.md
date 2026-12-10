---

description: "Lista de tareas para implementar la tienda en línea Moda Local"
---

# Tasks: Tienda en línea Moda Local

**Input**: Documentos de diseño en `/specs/001-tienda-moda-local/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: La especificación no pide TDD ni pruebas automatizadas con herramientas. El plan sí
incluye `pruebas.html` (comprobaciones en el navegador de las funciones puras, sin instalar nada,
research §12) y la prueba manual de [quickstart.md](./quickstart.md) (Principio V). Por eso cada
historia termina agregando sus comprobaciones a `pruebas.html` y validando su sección del
quickstart.

**Organization**: Tareas agrupadas por historia de usuario para implementar y probar cada una por
separado.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Se puede hacer en paralelo (archivos distintos, sin dependencias pendientes)
- **[Story]**: Historia a la que pertenece (US1, US2, US3)
- Todas las rutas son relativas a la raíz del repositorio (sitio estático, ver plan.md → *Project Structure*)

## Reglas generales para todas las tareas

- Solo HTML, CSS y JavaScript estándar; sin librerías, CDN ni fuentes externas.
- Scripts clásicos (`<script src>`, sin `type="module"`), al final del `<body>`, en el orden de
  plan.md → *Structure Decision*. Los archivos de funciones (`utilidades`, `catalogo`, `carrito`,
  `pedido`) NO tocan la página al cargarse.
- Todo texto visible, `alt` y mensaje en español. Rutas siempre relativas (nunca empezar con `/`).
- Funciones cortas, nombres completos en español y comentarios para quien aprende (Principio IV).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Estructura de carpetas, configuración y datos que todas las páginas cargan

- [X] T001 Crear la estructura de carpetas y archivos vacíos de plan.md → *Source Code*: `css/`, `js/`, `datos/`, `img/iconos/`, `img/prendas/`, y el archivo vacío `.nojekyll` en la raíz del repositorio
- [X] T002 [P] Crear `js/config.js` con la constante `TIENDA` exactamente como en contracts/datos-catalogo.md, respetando data-model.md `Tienda.nombre`, `Tienda.whatsappNumero`, `Tienda.whatsappVisible` y `Tienda.cantidadMaximaPorLinea`; comentario que diga que aquí se cambia el número de WhatsApp
- [X] T003 [P] Crear `datos/catalogo.js` con la constante `CATEGORIAS` (data-model.md `Categoría.id`, `Categoría.nombre`, `Categoría.icono`, en el orden de los botones) y el arreglo `CATALOGO` de ~20 prendas de ejemplo que cumplan data-model.md `Prenda.id`, `Prenda.nombre`, `Prenda.categoria`, `Prenda.precioCentavos`, `Prenda.descripcion`, `Prenda.foto`, `Prenda.tallas`, `Talla.nombre` y `Talla.disponible`, más todas las *Garantías del catálogo de ejemplo* de contracts/datos-catalogo.md (≥ 3 por categoría, una talla agotada, una prenda totalmente agotada, una de talla "Única", nombres con tildes y con "jean", todas con `foto: ""`), con los comentarios de guía para el dueño
- [X] T004 [P] Dibujar los cinco íconos SVG propios `img/iconos/camisas.svg`, `img/iconos/pantalones.svg`, `img/iconos/vestidos.svg`, `img/iconos/chaquetas.svg` y `img/iconos/zapatos.svg` según contracts/datos-catalogo.md → *Íconos* (`viewBox="0 0 100 100"`, < 3 KB, fondo suave distinto por categoría, silueta en trazo oscuro)
- [X] T005 [P] Escribir `img/prendas/LEEME.md` con la guía de fotos reales de research.md §6 (WebP/JPG, ≤ 800 px de ancho, ≤ 150 KB, nombre en minúsculas sin espacios ni tildes, cómo poner la ruta en el campo `foto` de `datos/catalogo.js`)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Estilos base, funciones compartidas, encabezado/pie y lectura del carrito que usan todas las páginas

**⚠️ CRITICAL**: Ninguna historia puede empezar hasta terminar esta fase

- [X] T006 [P] Crear `css/estilos.css` base primero-celular: fuentes del sistema (`system-ui`), texto base 16 px, `box-sizing: border-box`, sin desplazamiento horizontal a 360 px, encabezado con nombre de la tienda y enlace al carrito con contador, pie con aviso de pago, botones y controles tocables ≥ 44 × 44 px, estilo de foco visible, clase de etiqueta "Agotado", clase de aviso, clase para ocultar (`[hidden]`), y puntos de quiebre `@media (min-width: 600px)` y `(min-width: 960px)` (plan.md → Constitution Check, Principio I)
- [X] T007 [P] Implementar en `js/utilidades.js`: `formatearPrecio(centavos)` → "US$ 25,00" con `Intl.NumberFormat('es-ES', {minimumFractionDigits: 2, maximumFractionDigits: 2})` (research.md §4, FR-015); `normalizarTexto(texto)` con NFD, quitar diacríticos, minúsculas y `trim` (research.md §5); `escaparHtml(texto)`; `leerParametroUrl(nombre)` con `URLSearchParams`
- [X] T008 [P] Implementar en `js/catalogo.js` las funciones compartidas: `buscarPrendaPorId(catalogo, id)`, `buscarCategoriaPorId(id)`, `estaAgotada(prenda)` (ninguna data-model.md `Talla.disponible` es `true`), `rutaImagen(prenda)` (data-model.md `Prenda.foto` si no está vacío; si no, data-model.md `Categoría.icono` de su categoría) y `crearImagenPrenda(prenda, clase)` que devuelve un `<img>` con `alt` = nombre, `loading="lazy"` y que vuelve al ícono de la categoría en el evento `error` (research.md §6)
- [X] T009 Implementar en `js/carrito.js` la capa de almacenamiento: `leerCarrito()` y `guardarCarrito(lineas)` con la clave `modaLocal.carrito` y todas las *Reglas de lectura* y *Reglas de escritura* de contracts/carrito-localstorage.md (data-model.md `Carrito.version`, `Carrito.lineas`; ajustar data-model.md `LíneaDelCarrito.cantidad` al rango; descartar líneas sin data-model.md `LíneaDelCarrito.idPrenda` o `LíneaDelCarrito.talla` de tipo texto; `try/catch` sin romper la página), más `calcularSubtotal(linea)`, `calcularTotal(lineas)` y `contarArticulos(lineas)` en centavos/enteros
- [X] T010 Implementar `js/encabezado.js`: al cargar, pone el número de artículos (`contarArticulos(leerCarrito())`) en el contador del encabezado (`aria-live="polite"`), expone `actualizarIndicadorCarrito()` para las páginas, escucha el evento `storage` de `window` para la clave `modaLocal.carrito` (contracts/carrito-localstorage.md → *Sincronización entre pestañas*) y rellena el WhatsApp visible del pie con `TIENDA.whatsappVisible` (depende de T009)
- [X] T011 Definir el bloque común de encabezado y pie (contracts/paginas-ui.md → *Elementos comunes*: nombre "Moda Local" enlazado a `index.html`, enlace "Carrito" con contador, pie "Pago solo en efectivo al recibir tu pedido. No aceptamos tarjetas." + WhatsApp) y crear el esqueleto de las cuatro páginas `index.html`, `prenda.html`, `carrito.html` y `finalizar.html` con `<html lang="es">`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, `<title>` en español, `css/estilos.css`, encabezado, `<main>` vacío, pie y los `<script>` en el orden de plan.md → *Structure Decision* (`finalizar.html` carga además `js/pedido.js` antes de su script)

**Checkpoint**: Las cuatro páginas abren sin errores en la consola, muestran encabezado con contador "0" y el aviso fijo de pago en el pie (FR-001, FR-021)

---

## Phase 3: User Story 1 - Explorar el catálogo y ver el detalle de una prenda (Priority: P1) 🎯 MVP

**Goal**: Vitrina navegable: botones de categoría, buscador, cuadrícula y detalle de prenda con tallas (agotadas tachadas) y etiqueta "Agotado".

**Independent Test**: Abrir `index.html`, buscar "camisa", filtrar por "Zapatos" y abrir una prenda; se ve nombre, imagen, precio, descripción y tallas sin necesidad del carrito (quickstart.md → sección 1).

### Implementation for User Story 1

- [X] T012 [US1] Agregar a `js/catalogo.js` la función pura `filtrarPrendas(catalogo, categoriaActiva, textoBusqueda)` que aplica la regla de data-model.md `Filtro.categoriaActiva` y `Filtro.textoBusqueda` (ambas condiciones a la vez, FR-005/FR-006), comparando con `normalizarTexto` sobre data-model.md `Prenda.nombre` (precalcular el nombre normalizado una vez para rendimiento, SC-007)
- [X] T013 [P] [US1] Completar el `<main>` de `index.html` según contracts/paginas-ui.md → *index.html*: `<label>` "Buscar prendas" + `<input type="search">`, `<nav>` con contenedor de botones de categoría, contenedor de la cuadrícula y bloque "sin resultados" oculto con el texto "No encontramos prendas que coincidan con tu búsqueda." y el botón "Ver todas las prendas"
- [X] T014 [P] [US1] Agregar a `css/estilos.css` los estilos del catálogo: fila de botones de categoría con desplazamiento horizontal propio (`overflow-x: auto`, sin desbordar la página), botón activo resaltado, cuadrícula de 2 columnas a 360 px y más columnas en 600/960 px, tarjeta con imagen cuadrada de tamaño fijo, nombre, precio y etiqueta "Agotado"
- [X] T015 [US1] Implementar `js/pagina-catalogo.js`: crear los botones "Todas" + `CATEGORIAS` con `aria-pressed` ("Todas" activo al entrar); estado `categoriaActiva = "todas"` y `textoBusqueda = ""`; dibujar las tarjetas como enlaces a `prenda.html?id={id}` con `crearImagenPrenda`, nombre (escapado), `formatearPrecio(precioCentavos)` y etiqueta "Agotado" si `estaAgotada`; volver a dibujar en el evento `input` del buscador y al tocar una categoría; mostrar el bloque "sin resultados" cuando `filtrarPrendas` devuelva vacío, y que "Ver todas las prendas" limpie búsqueda y filtro (FR-002 a FR-007, FR-008a) (depende de T012, T013)
- [X] T016 [P] [US1] Completar el `<main>` de `prenda.html` según contracts/paginas-ui.md → *prenda.html*: contenedor del detalle (imagen, nombre, precio, etiqueta "Agotado", descripción), `<fieldset>` con `<legend>` "Elige tu talla", selector de cantidad (botón −, `<input type="number" min="1" max="10" value="1">`, botón +), botón "Agregar al carrito", zona de mensajes con `aria-live`, enlace "Volver al catálogo", y bloque oculto "No encontramos esta prenda." con enlace al catálogo
- [X] T017 [P] [US1] Agregar a `css/estilos.css` los estilos del detalle: imagen grande adaptable, tallas como `<input type="radio">` reales estilizados como botones ≥ 44 px, talla agotada `disabled` con `text-decoration: line-through` y apariencia apagada, selector de cantidad con botones − / + de 44 px, botón "Agregar al carrito" desactivado visible (research.md §11)
- [X] T018 [US1] Implementar en `js/pagina-prenda.js` la vista del detalle: leer `id` con `leerParametroUrl`, buscar con `buscarPrendaPorId` (si no existe o falta, mostrar "No encontramos esta prenda."); mostrar imagen, nombre, precio, descripción y una opción de radio por cada data-model.md `Prenda.tallas` (data-model.md `Talla.disponible` = `false` → tachada y `disabled`; preseleccionar solo si hay una única talla disponible); si `estaAgotada`, mostrar "Agotado" y desactivar el botón "Agregar al carrito"; selector de cantidad funcional entre 1 y `TIENDA.cantidadMaximaPorLinea` (por defecto 1; −/+ y campo, ajustando valores inválidos) (FR-008, FR-008a, FR-009) (depende de T016)
- [X] T019 [US1] Crear `pruebas.html` (no enlazado desde la tienda) que cargue `js/config.js`, `datos/catalogo.js`, `js/utilidades.js`, `js/catalogo.js` y `js/carrito.js`, con una función pequeña `comprobar(descripcion, valorObtenido, valorEsperado)` que muestre ✔/✘ en pantalla y en la consola; agregar comprobaciones de `formatearPrecio` (2500 → "US$ 25,00", 3050 → "US$ 30,50"), `normalizarTexto` ("Pantalón" → "pantalon", "   " → ""), `estaAgotada`, `rutaImagen` y `filtrarPrendas` (búsqueda "jean", categoría "vestidos", combinación, sin resultados) (research.md §12)
- [X] T020 [US1] Validar la historia con quickstart.md → secciones 0 y 1 en modo celular (360 px) y escritorio, sin errores en la consola y con todas las comprobaciones de `pruebas.html` en ✔

**Checkpoint**: La vitrina funciona sola: catálogo, búsqueda, filtro y detalle (MVP)

---

## Phase 4: User Story 2 - Armar y administrar el carrito (Priority: P2)

**Goal**: Agregar prendas con talla y cantidad, ver el carrito con subtotales y total, cambiar cantidades, quitar líneas y conservarlo en `localStorage`.

**Independent Test**: Agregar dos prendas distintas (una en dos tallas), cambiar una cantidad, quitar una línea y comprobar que el total se recalcula; recargar y ver que el carrito se conserva (quickstart.md → sección 2).

### Implementation for User Story 2

- [X] T021 [US2] Agregar a `js/carrito.js` las operaciones puras de contracts/carrito-localstorage.md → *Funciones*: `agregarLinea(lineas, prenda, talla, cantidad)` (identidad = pareja data-model.md `LíneaDelCarrito.idPrenda` + `LíneaDelCarrito.talla`; suma en la misma línea, otra talla crea otra línea, guarda data-model.md `LíneaDelCarrito.precioCentavos` del momento), `cambiarCantidad(lineas, idPrenda, talla, cantidad)` y `quitarLinea(lineas, idPrenda, talla)`, todas devolviendo una lista nueva y respetando la regla de data-model.md `LíneaDelCarrito.cantidad` con el tope `TIENDA.cantidadMaximaPorLinea` (FR-010, FR-013)
- [X] T022 [US2] Agregar a `js/carrito.js` `revisarContraCatalogo(lineas, catalogo)` → `{ lineas, avisos }` que aplique la tabla *Revisión contra el catálogo* de data-model.md (prenda inexistente, talla inexistente o con data-model.md `Talla.disponible` en `false`, cambio de data-model.md `Prenda.precioCentavos`, datos dañados) con los avisos en español exactamente como allí, usando `formatearPrecio` para el precio nuevo
- [X] T023 [US2] Completar en `js/pagina-prenda.js` el botón "Agregar al carrito": sin talla elegida mostrar "Elige una talla antes de agregar al carrito."; con talla, `agregarLinea` + `guardarCarrito` + `actualizarIndicadorCarrito()` y mostrar "Agregado al carrito" con enlaces "Ver carrito" (`carrito.html`) y "Seguir comprando" (`index.html`) (contracts/paginas-ui.md → *prenda.html*; FR-009, FR-010, FR-011) (depende de T018, T021)
- [X] T024 [P] [US2] Completar el `<main>` de `carrito.html` según contracts/paginas-ui.md → *carrito.html*: lista de avisos de revisión, contenedor de líneas, bloque de total ("Total: US$ …" + "El costo de envío se acuerda por WhatsApp"), aviso "Pago solo en efectivo contra entrega. No aceptamos tarjetas.", enlace "Finalizar compra" a `finalizar.html`, y bloque oculto "Tu carrito está vacío." con enlace "Ir al catálogo"
- [X] T025 [P] [US2] Agregar a `css/estilos.css` los estilos del carrito: línea con imagen pequeña, nombre, talla, precio unitario, control de cantidad − / campo / + de 44 px, subtotal y botón "Quitar", todo apilado sin desbordar a 360 px y en fila en pantallas anchas; caja de avisos de revisión; bloque de total y aviso de pago destacados
- [X] T026 [US2] Implementar `js/pagina-carrito.js`: al cargar, `leerCarrito()` → `revisarContraCatalogo` → `guardarCarrito` y mostrar los avisos; dibujar cada línea (nombre e imagen desde el catálogo, talla, `formatearPrecio` de precio y subtotal); los botones −/+ y el campo de cantidad usan `cambiarCantidad` (1–10, inválidos → 1), "Quitar" usa `quitarLinea`; tras cada cambio guardar, volver a dibujar, actualizar total e indicador al instante; con cero líneas ocultar total y "Finalizar compra" y mostrar "Tu carrito está vacío." (FR-012 a FR-016, FR-021) (depende de T021, T022, T024)
- [X] T027 [US2] Agregar a `pruebas.html` comprobaciones de `agregarLinea` (misma talla suma, otra talla separa, tope 10), `cambiarCantidad` (0, -3, "abc" → 1; 15 → 10), `quitarLinea`, `calcularSubtotal`, `calcularTotal` (sin errores de decimales, SC-004), `contarArticulos` y `revisarContraCatalogo` (prenda inexistente, talla agotada, precio cambiado), sin tocar `localStorage`
- [X] T028 [US2] Validar la historia con quickstart.md → sección 2 en celular (360 px) y escritorio: agregar, sumar, separar tallas, cambiar cantidades, quitar, carrito vacío, recargar y conservar, indicador sincronizado entre dos pestañas; consola sin errores

**Checkpoint**: Catálogo y carrito funcionan juntos; el carrito sobrevive al recargar

---

## Phase 5: User Story 3 - Finalizar la compra y enviar el pedido por WhatsApp (Priority: P3)

**Goal**: Formulario de entrega validado en español, apertura de WhatsApp con el mensaje del pedido completo y confirmación con opción de vaciar el carrito; aviso de pago en efectivo en todo el proceso.

**Independent Test**: Con un carrito de prueba, completar el formulario y confirmar; se abre `wa.me/50378183594` con el mensaje completo y correcto (quickstart.md → sección 3).

### Implementation for User Story 3

- [X] T029 [P] [US3] Crear `js/pedido.js` con `validarDatosEntrega(datos)` → objeto de errores por campo, aplicando las reglas y mensajes exactos de data-model.md `DatosDeEntrega.nombre`, `DatosDeEntrega.telefono` (patrón y conteo de dígitos de research.md §9), `DatosDeEntrega.direccion`, `DatosDeEntrega.ciudadBarrio` y `DatosDeEntrega.referencias` (opcional); función pura, sin acceso a la página ni almacenamiento (FR-017, FR-020)
- [X] T030 [US3] Agregar a `js/pedido.js` `armarMensajePedido(lineas, catalogo, datosEntrega)` que siga la plantilla y las *Reglas* de contracts/mensaje-whatsapp.md (una viñeta por línea con nombre, talla, cantidad, precio y subtotal; total igual a `calcularTotal`; aviso de envío; datos de entrega con `trim` y sin `*`; línea "Referencias" solo si hay; forma de pago), y `armarEnlaceWhatsapp(mensaje)` → `https://wa.me/{TIENDA.whatsappNumero}?text={encodeURIComponent(mensaje)}` (FR-018) (depende de T029)
- [X] T031 [P] [US3] Completar el `<main>` de `finalizar.html` según contracts/paginas-ui.md → *finalizar.html*: bloque "No hay prendas en tu carrito para finalizar la compra." + "Ir al catálogo" (oculto); sección formulario con avisos de revisión, resumen del pedido, `<form novalidate>` con campos Nombre (`autocomplete="name"`), Teléfono (`type="tel"`, `inputmode="tel"`, `autocomplete="tel"`), Dirección (`autocomplete="street-address"`), Ciudad o barrio, Referencias (opcional, ejemplo "casa azul junto a la tienda"), cada uno con `<label>` y un elemento de error enlazado por `aria-describedby`, aviso "Pagas en efectivo al recibir tu pedido. No aceptamos tarjetas." junto al botón "Enviar pedido por WhatsApp"; y sección confirmación oculta con el texto de confirmación del contrato, enlace "Abrir WhatsApp otra vez" (`target="_blank" rel="noopener"`), botón "Vaciar carrito", enlace "Volver al catálogo" y mensaje oculto "Tu carrito quedó vacío"
- [X] T032 [P] [US3] Agregar a `css/estilos.css` los estilos de finalizar: resumen del pedido, campos a todo el ancho con texto ≥ 16 px (evita zoom en iOS), mensajes de error en rojo legible debajo de cada campo, campo con error resaltado, aviso de pago junto al botón y caja de confirmación
- [X] T033 [US3] Implementar `js/pagina-finalizar.js`: al cargar, `leerCarrito()` → `revisarContraCatalogo` → `guardarCarrito`; si no hay líneas, mostrar solo el bloque de carrito vacío (FR-016); si hay, dibujar avisos y resumen (líneas, total, aviso de envío); en `submit`, leer los campos, `validarDatosEntrega`, mostrar cada error bajo su campo y poner el foco en el primero con error; si es válido, `armarMensajePedido` + `armarEnlaceWhatsapp`, `window.open(enlace, "_blank")` dentro del mismo evento, poner el enlace en "Abrir WhatsApp otra vez", ocultar el formulario, mostrar la confirmación y vaciar los campos con `form.reset()`; NO guardar datos personales en ningún almacenamiento (FR-020); "Vaciar carrito" guarda el carrito vacío, actualiza el indicador y muestra "Tu carrito quedó vacío"; el carrito nunca se vacía solo (FR-017 a FR-021) (depende de T029, T030, T031)
- [X] T034 [US3] Agregar `js/pedido.js` a `pruebas.html` y comprobaciones de `validarDatosEntrega` (campos vacíos o solo espacios, teléfonos "7000-1234" y "+503 7000 1234" válidos, "12345", "abc1234567" y "1+2345678" no válidos, referencias vacías permitidas), `armarMensajePedido` (texto idéntico al *Ejemplo* de contracts/mensaje-whatsapp.md, sin línea "Referencias" cuando está vacía, asteriscos quitados, tildes y "ñ" intactas) y `armarEnlaceWhatsapp` (empieza con `https://wa.me/50378183594?text=` y decodifica al mensaje original) (SC-003)
- [X] T035 [US3] Validar la historia con quickstart.md → sección 3 en celular (360 px) y escritorio: errores de formulario en español, apertura de WhatsApp con el mensaje correcto, confirmación, "Abrir WhatsApp otra vez", vaciar o no vaciar el carrito, carrito vacío bloquea finalizar; comprobar en DevTools → Application que no quedan datos personales en `localStorage`, `sessionStorage` ni cookies

**Checkpoint**: Recorrido completo de compra de punta a punta

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Revisión general, accesibilidad, rendimiento y publicación

- [X] T036 [P] Revisar todos los textos visibles, `alt`, `title` y mensajes de `index.html`, `prenda.html`, `carrito.html`, `finalizar.html` y `js/*.js` para que estén en español y coincidan con contracts/paginas-ui.md; confirmar que ninguna página ofrece pago en línea ni pide datos de tarjeta (FR-001, FR-022) y que el aviso de pago aparece en carrito, finalizar, confirmación y pie (FR-021)
- [X] T037 [P] Revisión de accesibilidad y celular en `css/estilos.css` y las cuatro páginas: sin desplazamiento horizontal a 360 px en ninguna pantalla (SC-006), objetivos táctiles ≥ 44 px, foco visible al navegar con teclado, `aria-pressed` en categorías y `aria-live` en indicador y mensajes
- [X] T038 Prueba de rendimiento en `pruebas.html`: generar un catálogo temporal de 200 prendas en memoria y medir con `performance.now()` que `filtrarPrendas` tarda < 1 s (en la práctica < 5 ms) (SC-007)
- [X] T039 [P] Repasar comentarios y nombres en `js/*.js` y `datos/catalogo.js` para quien aprende (Principio IV): cada función con un comentario corto de qué hace, sin código muerto ni `console.log` sobrantes
- [X] T040 Verificar que todas las rutas de `index.html`, `prenda.html`, `carrito.html`, `finalizar.html`, `pruebas.html` y `datos/catalogo.js` son relativas (ninguna empieza con `/` ni usa recursos externos) y que la tienda funciona abriendo `index.html` directamente con `file://` (research.md §2, §10)
- [X] T042 [P] Cambiar el color principal a beige en `css/estilos.css` (FR-023, FR-024, plan.md → *Paleta de color*): actualizar las variables `--color-principal`, `--color-principal-oscuro` y `--color-principal-claro`; agregar `--color-sobre-principal` (texto sobre beige) y `--color-principal-texto` (enlaces, precios y bordes sobre blanco); cambiar el texto blanco del encabezado, botones, categoría activa y talla elegida por `--color-sobre-principal`; verificar contrastes ≥ 4,5:1 (texto) y ≥ 3:1 (bordes) y que no quede el color vino anterior (SC-008)
- [ ] T041 Ejecutar quickstart.md completo (secciones 0 a 4, "Agregar fotos reales" con una foto de prueba en `img/prendas/` y su vuelta al ícono si la ruta falla, y "Publicar en GitHub Pages" con `.nojekyll` en la raíz) y corregir lo que falle

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sin dependencias; empieza de inmediato
- **Foundational (Phase 2)**: Depende de Setup; BLOQUEA todas las historias
- **User Stories (Phase 3–5)**: Dependen de Foundational
  - US1 no depende de otras historias
  - US2 usa la página de detalle de US1 (T018) para agregar al carrito; `carrito.html` se puede construir y probar con un carrito precargado en `localStorage`
  - US3 usa las funciones de carrito de US2 (`revisarContraCatalogo`, T022); se puede probar con un carrito precargado
- **Polish (Phase 6)**: Depende de las historias que se quieran entregar

### User Story Dependencies

```text
Setup ─▶ Foundational ─▶ US1 (P1, MVP) ─▶ US2 (P2) ─▶ US3 (P3) ─▶ Polish
                              │               ▲             ▲
                              └─ T018 ────────┘ T022 ───────┘
```

### Within Each User Story

- Funciones puras (`js/catalogo.js`, `js/carrito.js`, `js/pedido.js`) antes que la lógica de página
- HTML y CSS de la página en paralelo; luego `js/pagina-*.js`
- Comprobaciones en `pruebas.html` y validación con quickstart al final de cada historia
- `css/estilos.css` y `pruebas.html` los tocan varias tareas: no editarlos a la vez desde dos tareas

### Parallel Opportunities

- Setup: T002, T003, T004, T005 en paralelo (tras T001)
- Foundational: T006, T007, T008 en paralelo; T009 → T010 → T011
- US1: T013, T014 en paralelo (y T016, T017 en paralelo entre sí, en un segundo momento, por compartir `css/estilos.css` con T014)
- US2: T024, T025 en paralelo con T021/T022
- US3: T029, T031, T032 en paralelo

---

## Parallel Example: User Story 1

```text
# Tras T012, en paralelo:
Task: "T013 Completar el <main> de index.html"
Task: "T016 Completar el <main> de prenda.html"
Task: "T014 Estilos del catálogo en css/estilos.css"
# Después (T017 también edita css/estilos.css):
Task: "T017 Estilos del detalle en css/estilos.css"
```

## Parallel Example: User Story 2

```text
Task: "T021 Operaciones puras del carrito en js/carrito.js"
Task: "T024 Completar el <main> de carrito.html"
Task: "T025 Estilos del carrito en css/estilos.css"
```

## Parallel Example: User Story 3

```text
Task: "T029 validarDatosEntrega en js/pedido.js"
Task: "T031 Completar el <main> de finalizar.html"
Task: "T032 Estilos de finalizar en css/estilos.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Completar Phase 1: Setup
2. Completar Phase 2: Foundational (CRÍTICO)
3. Completar Phase 3: User Story 1
4. **PARAR Y VALIDAR**: quickstart.md secciones 0 y 1
5. Publicar en GitHub Pages como vitrina si se desea

### Incremental Delivery

1. Setup + Foundational → base lista
2. + US1 → vitrina navegable (MVP) → validar → publicar
3. + US2 → carrito persistente → validar → publicar
4. + US3 → pedidos por WhatsApp → validar → publicar (tienda completa)
5. Polish → revisión final y quickstart completo

---

## Notes

- [P] = archivos distintos, sin dependencias pendientes
- [Story] vincula cada tarea con su historia para trazabilidad
- Los campos con reglas se citan como `data-model.md Entidad.campo`; la regla canónica está allí, no se repite aquí
- Guardar trabajo (commit) después de cada tarea o grupo lógico
- Parar en cada checkpoint para validar la historia por separado
