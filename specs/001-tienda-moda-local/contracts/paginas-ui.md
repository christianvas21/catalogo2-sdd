# Contrato: páginas y elementos de la interfaz

Todas las páginas: `<html lang="es">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`,
`css/estilos.css`, rutas relativas, textos en español, sin recursos externos.

## Elementos comunes (todas las páginas)

| Elemento | Contenido / comportamiento | Requisito |
|----------|---------------------------|-----------|
| Encabezado | Nombre "Moda Local" (enlace a `index.html`) y botón/enlace al carrito con el número de artículos (`aria-live="polite"`) | FR-001, FR-011 |
| Aviso fijo de pago | En el pie de página: "Pago solo en efectivo al recibir tu pedido. No aceptamos tarjetas." y el WhatsApp de la tienda (`TIENDA.whatsappVisible`) | FR-021 |

## `index.html` — Catálogo

| Elemento | Comportamiento | Requisito |
|----------|----------------|-----------|
| Buscador (`<input type="search">`, etiqueta "Buscar prendas") | Filtra mientras se escribe; ignora mayúsculas y tildes; solo espacios = vacío | FR-004 |
| Fila de botones de categoría | "Todas", Camisas, Pantalones, Vestidos, Chaquetas, Zapatos; desplazable de lado en celular; el activo resaltado y con `aria-pressed="true"`; "Todas" activo al entrar | FR-002, FR-005 |
| Cuadrícula de prendas | 2 columnas a 360 px, más en pantallas grandes. Cada tarjeta es un enlace a `prenda.html?id={id}` con imagen (foto o ícono), nombre, precio y, si corresponde, etiqueta "Agotado" | FR-003, FR-008a |
| Sin resultados | "No encontramos prendas que coincidan con tu búsqueda." + botón "Ver todas las prendas" que limpia búsqueda y filtro | FR-007 |

## `prenda.html?id={idPrenda}` — Detalle

| Elemento | Comportamiento | Requisito |
|----------|----------------|-----------|
| Imagen, nombre, precio, descripción | Datos de la prenda; etiqueta "Agotado" si todas las tallas lo están | FR-008, FR-008a |
| Tallas | Grupo de opciones (`fieldset` "Elige tu talla"); agotadas tachadas y desactivadas; ninguna preseleccionada salvo que haya una sola talla disponible | FR-008, FR-009 |
| Cantidad | Botones − / + y campo numérico; 1 a 10; por defecto 1 | FR-009 |
| "Agregar al carrito" | Sin talla: mensaje "Elige una talla antes de agregar al carrito." Con talla: agrega, actualiza el indicador y muestra "Agregado al carrito" con enlaces "Ver carrito" y "Seguir comprando". Desactivado si la prenda está agotada | FR-009, FR-010, FR-008a |
| Enlace "Volver al catálogo" | A `index.html` | — |
| `id` inexistente o ausente | "No encontramos esta prenda." + enlace al catálogo | — |

## `carrito.html` — Carrito

| Elemento | Comportamiento | Requisito |
|----------|----------------|-----------|
| Avisos de revisión | Lista de avisos de `revisarContraCatalogo` (prendas quitadas o precios cambiados) | Caso límite |
| Líneas | Imagen pequeña, nombre, talla, precio unitario, control de cantidad (− / campo / +, 1–10), subtotal y botón "Quitar" | FR-012, FR-013 |
| Total | "Total: US$ …" + "El costo de envío se acuerda por WhatsApp" | FR-012, FR-015 |
| Aviso de pago | "Pago solo en efectivo contra entrega. No aceptamos tarjetas." | FR-021 |
| "Finalizar compra" | Enlace a `finalizar.html`; solo si hay líneas | FR-016 |
| Carrito vacío | "Tu carrito está vacío." + enlace "Ir al catálogo" | Historia 2, esc. 7 |

## `finalizar.html` — Finalizar compra y confirmación

**Sección formulario** (visible al entrar si el carrito tiene líneas):

| Elemento | Comportamiento | Requisito |
|----------|----------------|-----------|
| Resumen del pedido | Líneas (nombre, talla, cantidad, subtotal), total y aviso de envío | Historia 3, esc. 1; FR-012 |
| Formulario (`novalidate`) | Nombre, Teléfono (`type="tel"`), Dirección, Ciudad o barrio, Referencias (opcional, con ejemplo). Errores en español debajo de cada campo y foco en el primero con error | FR-017 |
| Aviso de pago junto al botón | "Pagas en efectivo al recibir tu pedido. No aceptamos tarjetas." | FR-021, FR-022 |
| Botón "Enviar pedido por WhatsApp" | Valida; si todo es correcto abre el enlace de [mensaje-whatsapp.md](./mensaje-whatsapp.md) y muestra la confirmación | FR-018 |

**Sección confirmación** (reemplaza al formulario tras enviar):

- Texto: "Te llevamos a WhatsApp. Tu pedido queda listo cuando envíes el mensaje. La tienda te
  contactará para confirmar la entrega y el costo de envío. Pagarás en efectivo al recibir; no
  aceptamos tarjetas."
- Enlace "Abrir WhatsApp otra vez".
- Botón "Vaciar carrito" (vacía y muestra "Tu carrito quedó vacío" con enlace al catálogo) y
  enlace "Volver al catálogo" (sin vaciar). El carrito no se vacía solo (FR-019).
- Los campos del formulario se borran de la memoria de la página (FR-020).

**Carrito vacío al entrar**: "No hay prendas en tu carrito para finalizar la compra." + enlace
"Ir al catálogo"; no se muestra el formulario (FR-016).

## Pagos

Ninguna página muestra opciones de pago en línea ni campos de tarjeta (FR-022).
