# Quickstart: probar la tienda Moda Local

Guía de prueba manual (Principio V de la constitución). Cada escenario se hace **en modo
celular** (herramientas de desarrollo → barra de dispositivos → ancho 360 px) **y en escritorio**
(ventana de 1280 px o más), con la **consola abierta**: no debe aparecer ningún error en rojo.
Formatos esperados en [contracts/](./contracts/); reglas en [data-model.md](./data-model.md).

## Requisitos

- Un navegador moderno (Chrome, Firefox, Edge o Safari). No hace falta instalar nada más.
- Para probar el envío: WhatsApp en el celular o una sesión de WhatsApp Web.

## Abrir la tienda

Cualquiera de estas formas:

1. **Directo**: doble clic en `index.html` (se abre con `file://`).
2. **Servidor local** (opcional, si se tiene a mano): extensión *Live Server* de VS Code, o
   `python -m http.server 8000` en la carpeta del proyecto y abrir `http://localhost:8000/`.
3. **Publicada**: `https://<usuario>.github.io/<repositorio>/` (ver "Publicar en GitHub Pages").

Antes de cada ronda de pruebas, empezar con carrito vacío: herramientas de desarrollo →
*Aplicación/Almacenamiento* → *Local Storage* → borrar la clave `modaLocal.carrito`.

## 0. Comprobaciones automáticas en el navegador

Abrir `pruebas.html`. **Esperado**: todas las comprobaciones con ✔ (formato de precio
`2500` → "US$ 25,00", `5` → "US$ 0,05"), búsqueda sin tildes, filtros combinados, suma de
líneas iguales, tope de 10, totales en centavos, mensaje de WhatsApp igual al ejemplo de
[mensaje-whatsapp.md](./contracts/mensaje-whatsapp.md), validación de teléfono). Ningún ✘.

## 1. Catálogo y detalle (Historia 1)

| # | Hacer | Esperado |
|---|-------|----------|
| 1.1 | Abrir `index.html` | Título "Moda Local"; fila de botones "Todas, Camisas, Pantalones, Vestidos, Chaquetas, Zapatos" con "Todas" resaltado; cuadrícula con todas las prendas (ícono de categoría, nombre, precio "US$ xx,xx"); aviso de pago en efectivo en el pie. A 360 px: sin barra de desplazamiento horizontal de la página; la fila de categorías se desliza de lado |
| 1.2 | Tocar "Vestidos" | Solo vestidos; "Vestidos" resaltado |
| 1.3 | Tocar "Todas" y escribir `JEAN` | Solo prendas con "jean" en el nombre, sin importar mayúsculas |
| 1.4 | Escribir `pantalon` (sin tilde) | Aparecen las prendas "Pantalón …" |
| 1.5 | Con "Zapatos" activo, escribir `camisa` | Mensaje "No encontramos prendas…" y botón "Ver todas las prendas"; al tocarlo se limpian búsqueda y filtro |
| 1.6 | Escribir solo espacios | Se ven todas las prendas de la categoría activa |
| 1.7 | Tocar una prenda con una talla agotada | Detalle con imagen, nombre, precio, descripción y tallas; la agotada tachada y no se puede elegir |
| 1.8 | Buscar la prenda completamente agotada | Etiqueta "Agotado" en la tarjeta y en el detalle; "Agregar al carrito" desactivado |
| 1.9 | Abrir `prenda.html?id=no-existe` | "No encontramos esta prenda." con enlace al catálogo |
| 1.10 | Medir tiempo: entrar y abrir una prenda concreta por búsqueda | Menos de 30 s (SC-001) |

## 2. Carrito (Historia 2)

| # | Hacer | Esperado |
|---|-------|----------|
| 2.1 | En un detalle, tocar "Agregar al carrito" sin talla | No se agrega; "Elige una talla antes de agregar al carrito." |
| 2.2 | Elegir M, cantidad 2, agregar | Confirmación "Agregado al carrito"; indicador muestra 2 |
| 2.3 | Agregar otra vez la misma prenda en M, cantidad 1 | Una sola línea con cantidad 3; indicador 3 |
| 2.4 | Agregar la misma prenda en L | Línea separada |
| 2.5 | Agregar una prenda de otra categoría y abrir el carrito | Cada línea con nombre, talla, precio unitario, cantidad y subtotal; total = suma de subtotales (comprobar a mano); aviso "El costo de envío se acuerda por WhatsApp"; aviso de pago en efectivo |
| 2.6 | Tocar + y − en una línea; escribir 0, -3, `abc` y 25 en el campo | Subtotal y total cambian al instante; nunca baja de 1 ni pasa de 10 |
| 2.7 | Tocar "Quitar" en una línea | Desaparece y el total se recalcula |
| 2.8 | Cerrar la pestaña y volver a abrir la tienda | El carrito conserva sus líneas e indicador |
| 2.9 | En *Local Storage*, editar `modaLocal.carrito`: cambiar un `precioCentavos`, poner un `idPrenda` inexistente y la talla agotada de una prenda; recargar `carrito.html` | Se quitan las dos líneas inválidas y se actualiza el precio, con avisos en español |
| 2.10 | Escribir `{roto` como valor de la clave y recargar | Carrito vacío, sin errores en consola |
| 2.11 | Quitar todas las líneas | "Tu carrito está vacío." con enlace al catálogo; no hay botón "Finalizar compra" |

## 3. Finalizar compra y WhatsApp (Historia 3)

| # | Hacer | Esperado |
|---|-------|----------|
| 3.1 | Con prendas en el carrito, tocar "Finalizar compra" | Resumen con total y aviso de envío; formulario Nombre, Teléfono, Dirección, Ciudad o barrio, Referencias (opcional); aviso "Pagas en efectivo al recibir… No aceptamos tarjetas." junto al botón. No hay campos de tarjeta |
| 3.2 | Enviar con todo vacío | No se abre WhatsApp; mensaje en español bajo cada campo obligatorio; foco en "Nombre" |
| 3.3 | Teléfono `12ab`, luego `123`, luego `+503 7000-1234` | Los dos primeros muestran el error de teléfono; el tercero es válido |
| 3.4 | Llenar con nombre `María Peña`, dirección con `#` y `ñ`, referencias `casa azul junto a la tienda`; enviar | Se abre WhatsApp (app o Web) dirigido a +503 7818-3594 con el mensaje de [mensaje-whatsapp.md](./contracts/mensaje-whatsapp.md): todas las líneas, total igual al del carrito, aviso de envío, datos con tildes y "ñ" intactos, "Forma de pago: efectivo contra entrega" (SC-003) |
| 3.5 | Repetir sin referencias | El mensaje no incluye la línea "Referencias" |
| 3.6 | Volver a la pestaña de la tienda | Confirmación con los siguientes pasos y pago en efectivo; enlace "Abrir WhatsApp otra vez"; botón "Vaciar carrito". El indicador del carrito sigue igual (no se vació solo) |
| 3.7 | Revisar *Local Storage* y *Session Storage* | Solo existe `modaLocal.carrito`, sin nombre, teléfono ni dirección (FR-020) |
| 3.8 | Tocar "Vaciar carrito" | Carrito vacío, indicador en 0, enlace al catálogo |
| 3.9 | Abrir `finalizar.html` con el carrito vacío | "No hay prendas en tu carrito…" con enlace al catálogo; sin formulario |
| 3.10 | Cronometrar el recorrido completo en modo celular | Menos de 3 minutos (SC-002) |

## 4. Revisión general

- [ ] En todas las páginas a 360 px: sin desplazamiento horizontal ni necesidad de zoom (SC-006).
- [ ] Botones y controles tocables de al menos 44 × 44 px; texto principal de 16 px o más.
- [ ] Todo texto visible, `alt` de imágenes y mensajes de error en español.
- [ ] El aviso de pago en efectivo se ve en el pie de todas las páginas, en el carrito, junto
      al botón de enviar y en la confirmación (FR-021).
- [ ] Duplicar temporalmente el catálogo a ~200 prendas: la búsqueda sigue respondiendo al
      instante (SC-007).
- [ ] Con la red desactivada tras la primera carga, ninguna imagen ni recurso externo falla
      (no hay recursos externos).
- [ ] Poner en una prenda `foto: "img/prendas/no-existe.webp"`: se ve el ícono de su categoría.
- [ ] Consola sin errores en todas las pruebas.

## Agregar fotos reales

1. Guardar la foto en `img/prendas/` (WebP o JPG, ≤ 800 px de ancho, ≤ 150 KB, nombre en
   minúsculas sin espacios, por ejemplo `camisa-lino-blanca.webp`). Detalles en
   `img/prendas/LEEME.md`.
2. En `datos/catalogo.js`, en esa prenda: `foto: "img/prendas/camisa-lino-blanca.webp"`.
3. Recargar: la tarjeta y el detalle muestran la foto en lugar del ícono.

## Publicar en GitHub Pages

1. Subir el proyecto a un repositorio de GitHub (los archivos de la tienda en la raíz, junto
   con el archivo vacío `.nojekyll`).
2. *Settings → Pages → Build and deployment → Source: Deploy from a branch* → rama `main`,
   carpeta `/ (root)` → *Save*.
3. Esperar uno o dos minutos y abrir `https://<usuario>.github.io/<repositorio>/`.
4. Repetir los escenarios 1.1, 2.8 y 3.4 en la versión publicada, desde un celular real.
   **Esperado**: estilos, íconos y scripts cargan (ningún 404 en la pestaña *Red*), y el carrito
   se conserva entre visitas.
