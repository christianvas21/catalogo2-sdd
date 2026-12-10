# Research: Tienda en línea Moda Local

Fase 0 del plan. Restricciones dadas por la persona usuaria: solo HTML, CSS y JavaScript, sin
librerías ni frameworks; carrito en `localStorage`; nada de fotos de servicios aleatorios
(íconos por categoría y lugar preparado para fotos reales); publicación en GitHub Pages.
No quedan puntos "NEEDS CLARIFICATION".

## 1. Organización de pantallas: varias páginas HTML

- **Decision**: cuatro páginas (`index.html`, `prenda.html?id=…`, `carrito.html`,
  `finalizar.html`). La confirmación final es una sección de `finalizar.html` que se muestra
  después de abrir WhatsApp.
- **Rationale**: cada pantalla es un archivo que se abre y se entiende por separado; no hace
  falta escribir un enrutador. El botón "Atrás" del navegador funciona solo. GitHub Pages sirve
  cualquier `.html` sin configuración.
- **Alternatives considered**: una sola página con rutas por `#hash` (exige un enrutador propio,
  más difícil de seguir para quien aprende); History API con rutas limpias (GitHub Pages
  devuelve 404 al recargar, requiere el truco del `404.html`).

## 2. Carga de scripts: clásicos, no módulos ES

- **Decision**: `<script src="…">` clásicos al final del `<body>`, en un orden fijo. Cada
  archivo define funciones y constantes globales con nombres descriptivos.
- **Rationale**: los módulos ES (`type="module"`) no funcionan abriendo el archivo con
  `file://` (error CORS), y la constitución pide poder probar abriendo la app en el navegador.
  El orden explícito es fácil de explicar.
- **Alternatives considered**: módulos ES (mejor aislamiento, pero exigen servidor local);
  un solo `app.js` grande (difícil de leer).

## 3. Datos del catálogo: arreglo en `datos/catalogo.js`

- **Decision**: `const CATALOGO = [ … ];` en un archivo JavaScript.
- **Rationale**: `fetch('datos/catalogo.json')` falla con `file://`; un `.js` cargado con
  `<script>` funciona siempre y permite comentarios que guíen al dueño al editar.
- **Alternatives considered**: JSON con `fetch` (sin comentarios, falla sin servidor);
  datos dentro del HTML (mezcla contenido y estructura).

## 4. Precios: enteros en centavos y formato con `Intl.NumberFormat`

- **Decision**: cada prenda guarda `precioCentavos` (entero, `2500` = US$ 25,00). Subtotales y
  total se suman en centavos. Se muestran con
  `"US$ " + new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(centavos / 100)`.
- **Rationale**: sumar decimales en JavaScript produce errores (0,1 + 0,2); con enteros el total
  es siempre exacto (SC-004). `es-ES` da coma decimal ("25,00") como pide FR-015.
- **Alternatives considered**: precio decimal con redondeo en cada suma (más propenso a
  errores); `style: 'currency'` (muestra "25,00 US$" con el símbolo detrás y varía por
  navegador).

## 5. Búsqueda sin tildes ni mayúsculas

- **Decision**: `normalizarTexto(texto)` = `texto.normalize('NFD')`, quitar marcas diacríticas
  (`/[̀-ͯ]/g`), `toLowerCase()` y `trim()`. Se compara con `includes` sobre el nombre
  normalizado. Evento `input` del buscador (resultados mientras se escribe).
- **Rationale**: estándar del navegador, sin librerías; con 200 prendas filtrar es instantáneo
  (< 5 ms), no hace falta *debounce*.
- **Alternatives considered**: `localeCompare` con `sensitivity: 'base'` (no sirve para
  "contiene"); índice de búsqueda precalculado (innecesario a esta escala, aunque el nombre
  normalizado puede calcularse una vez al cargar).

## 6. Imágenes: íconos SVG por categoría y lugar para fotos reales

- **Decision**: cinco SVG propios en `img/iconos/` (una camisa, un pantalón, un vestido, una
  chaqueta, un zapato), dibujados a mano con trazos simples y un fondo de color por categoría.
  Cada prenda tiene el campo `foto`: si es `""` se muestra el ícono de su categoría; si tiene
  una ruta (`"img/prendas/camisa-lino-blanca.webp"`) se muestra esa foto, y si la foto no
  carga (evento `error`) se vuelve al ícono. `img/prendas/LEEME.md` explica cómo agregar fotos.
- **Rationale**: cumple "no fotos de servicios aleatorios"; sin peticiones externas; los SVG
  pesan muy poco (constitución: imágenes optimizadas). Cambiar a fotos reales es editar una
  línea por prenda, sin tocar código.
- **Alternatives considered**: servicios como picsum/unsplash (prohibido por la persona y
  dependen de terceros); emojis (se ven distinto en cada sistema); fuente de íconos externa
  (es una librería/CDN).
- **Guía de fotos reales**: formato WebP o JPG, cuadradas o 4:5, ≤ 800 px de ancho,
  ≤ 150 KB; nombre en minúsculas sin espacios ni tildes; `alt` = nombre de la prenda;
  `loading="lazy"`, y `width`/`height` fijos en el CSS para evitar saltos.

## 7. Carrito en `localStorage`

- **Decision**: clave `modaLocal.carrito`, valor JSON
  `{ "version": 1, "lineas": [ { idPrenda, talla, cantidad, precioCentavos } ] }`.
  Lectura con `try/catch`: si falta, está dañado o `localStorage` no está disponible
  (modo privado estricto), se usa un carrito vacío y la tienda sigue funcionando.
  Al abrir el carrito o finalizar, se revisa cada línea contra `CATALOGO`: se quitan las prendas
  que ya no existen o cuya talla está agotada, y se actualiza el precio si cambió; se muestran
  avisos en español (caso límite de la especificación).
- **Rationale**: guardar `precioCentavos` permite detectar cambios de precio. `version` permite
  cambiar el formato en el futuro sin romper carritos viejos. El evento `storage` mantiene el
  indicador al día si hay dos pestañas abiertas.
- **Alternatives considered**: `sessionStorage` (se pierde al cerrar, incumple FR-014);
  cookies (se envían al servidor, sin sentido aquí); IndexedDB (excesivo).

## 8. Envío del pedido por WhatsApp

- **Decision**: `https://wa.me/50378183594?text=` + `encodeURIComponent(mensaje)`, abierto con
  `window.open(url, '_blank')` dentro del evento `submit` del formulario (gesto de la persona,
  así el navegador no lo bloquea). Después se oculta el formulario y se muestra la
  confirmación, con un enlace "Abrir WhatsApp otra vez" (mismo URL) por si la ventana no se
  abrió. El número vive solo en `js/config.js`.
- **Rationale**: `wa.me` es el enlace oficial: abre la app en el celular y WhatsApp Web en
  escritorio o si no está instalada (caso límite). `encodeURIComponent` conserva tildes, "ñ" y
  saltos de línea (UTF-8). Formato de WhatsApp con `*negritas*` para leer mejor.
- **Alternatives considered**: `api.whatsapp.com/send` (equivalente, URL más larga);
  `whatsapp://send` (falla si no hay app); API de WhatsApp Business (requiere servidor).
- **Límite**: carritos muy grandes generan URLs largas; con el máximo práctico (decenas de
  líneas) el mensaje queda muy por debajo de los límites de los navegadores (~2 000+ caracteres
  sin problema en navegadores modernos, mucho más en Chrome).

## 9. Validación del formulario

- **Decision**: validación propia en JavaScript al enviar (atributo `novalidate` en el
  `<form>`), con mensajes en español junto a cada campo (`aria-describedby`) y foco en el primer
  campo con error. Teléfono: solo dígitos, espacios, guiones y un `+` inicial
  (`/^\+?[0-9\s-]+$/`) y entre 7 y 15 dígitos contados. Obligatorios: nombre, teléfono,
  dirección, ciudad o barrio (sin contar espacios). `type="tel"` e `inputmode="tel"` para el
  teclado numérico.
- **Rationale**: los mensajes nativos del navegador cambian según el idioma del sistema; los
  propios garantizan español y explican cómo corregir (Principio III).
- **Alternatives considered**: solo validación HTML (`required`, `pattern`): mensajes no
  controlables.
- **FR-020**: el formulario no se guarda en ningún almacenamiento; `autocomplete` con valores
  estándar (`name`, `tel`, `street-address`) es del navegador, no de la tienda.

## 10. Publicación en GitHub Pages

- **Decision**: publicar desde la raíz de la rama principal (*Settings → Pages → Deploy from
  a branch → main → / (root)*). Todas las rutas relativas (`css/estilos.css`, no
  `/css/estilos.css`), porque el sitio queda en `https://<usuario>.github.io/<repositorio>/`.
  Archivo vacío `.nojekyll` en la raíz para que GitHub sirva los archivos sin procesarlos.
- **Rationale**: gratis, sin compilación ni GitHub Actions; las rutas relativas funcionan igual
  en local, con `file://` y en el subdirectorio de Pages.
- **Alternatives considered**: carpeta `docs/` (añade un nivel sin beneficio); GitHub Actions
  (innecesario sin paso de compilación).

## 11. Accesibilidad y celular

- **Decision**: HTML semántico (`header`, `main`, `nav`, `button`, `label`); botones de
  categoría con `aria-pressed`; indicador del carrito con `aria-live="polite"`; tallas como
  botones de radio reales (`<input type="radio">` estilizados) con las agotadas `disabled` y
  `text-decoration: line-through`; selector de cantidad con botones − / + de 44 px y un
  `<input type="number" min="1" max="10">`; fuentes del sistema (`system-ui`).
- **Rationale**: lo que da el navegador gratis (teclado, lectores de pantalla) sin código
  extra; cumple tamaños mínimos de la constitución.

## 12. Comprobaciones sin herramientas (`pruebas.html`)

- **Decision**: página no enlazada que carga los mismos scripts y ejecuta comprobaciones
  simples de `formatearPrecio`, `normalizarTexto`, filtros del catálogo, operaciones del
  carrito (sobre un almacenamiento de prueba) y `armarMensajePedido`, mostrando ✔/✘ en
  pantalla y en la consola.
- **Rationale**: refuerza SC-003 y SC-004 sin instalar nada (Principio V); quien aprende ve en
  qué falla una función.
- **Alternatives considered**: Jest/Vitest (requieren Node y npm, contrarios a la
  constitución); solo prueba manual (los totales y el mensaje son fáciles de romper sin notarlo).
