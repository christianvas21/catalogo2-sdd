# Feature Specification: Tienda en línea Moda Local

**Feature Branch**: `001-tienda-moda-local`

**Created**: 2026-12-10

**Status**: Draft

**Input**: User description: "Quiero una tienda en línea de ropa llamada Moda Local. El cliente puede ver el catálogo de prendas organizado por categorías (camisas, pantalones, vestidos, chaquetas y zapatos), buscar por nombre y filtrar por categoría. Al abrir una prenda ve su precio en dólares, descripción y tallas disponibles, y elige talla y cantidad. Puede agregar prendas a un carrito, cambiar cantidades, quitarlas y ver el total. Al finalizar la compra escribe su nombre, teléfono y dirección, y el pedido se envía por WhatsApp a la tienda. El pago es solo en efectivo, contra entrega; no se aceptan tarjetas, y esto debe quedar claro para el cliente."

## Clarifications

### Session 2026-12-10

- Q: ¿Cómo se debe manejar el costo de envío en la tienda? → A: No se calcula; el total es solo de las prendas y se muestra el aviso "El costo de envío se acuerda por WhatsApp".
- Q: ¿Cómo debe escribir el cliente su dirección de entrega? → A: Tres campos: "Dirección" (obligatoria), "Ciudad o barrio" (obligatoria) y "Referencias" (opcional).
- Q: ¿Qué debe ver el cliente cuando una talla de una prenda está agotada? → A: La talla aparece tachada y no se puede elegir; si todas están agotadas, la prenda se muestra con la etiqueta "Agotado" y no se puede agregar al carrito.
- Q: ¿Cómo se debe ver la página principal del catálogo cuando el cliente no ha elegido ninguna categoría? → A: Fila de botones de categoría arriba ("Todas" primero, luego las cinco categorías) y debajo una sola cuadrícula de prendas; "Todas" está activa por defecto.
- Q: ¿A qué número de WhatsApp deben llegar los pedidos de la tienda? → A: +503 7818-3594.
- Q: ¿Cuál es el color principal de la tienda? → A: Beige (cambio pedido el 2026-12-10; reemplaza al color vino anterior). Lo que se escribe encima del beige va en marrón oscuro, no en blanco, para que se lea bien.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Explorar el catálogo y ver el detalle de una prenda (Priority: P1)

Una persona entra a Moda Local desde su celular y ve las prendas de la tienda agrupadas por
categoría (camisas, pantalones, vestidos, chaquetas y zapatos). Puede escribir parte del nombre
de una prenda para encontrarla, o elegir una categoría para ver solo esas prendas. Al tocar una
prenda ve su foto, nombre, precio en dólares, descripción y sus tallas (las agotadas, tachadas).

**Why this priority**: sin catálogo no hay tienda. Por sí solo ya sirve como vitrina: la persona
conoce las prendas y precios aunque todavía no pueda comprar en línea.

**Independent Test**: abrir la tienda, buscar "camisa", filtrar por "Zapatos" y abrir una prenda;
se debe ver la información completa de la prenda sin necesidad del carrito.

**Acceptance Scenarios**:

1. **Given** la tienda está abierta, **When** la persona entra a la página principal, **Then** ve arriba los botones de categoría ("Todas", Camisas, Pantalones, Vestidos, Chaquetas, Zapatos) con "Todas" activo, y debajo una cuadrícula con todas las prendas, cada una con foto, nombre y precio.
2. **Given** la persona está en el catálogo, **When** elige la categoría "Vestidos", **Then** solo se muestran vestidos y queda claro qué categoría está activa.
3. **Given** la persona está en el catálogo, **When** escribe "jean" en el buscador, **Then** solo se muestran las prendas cuyo nombre contiene "jean", sin importar mayúsculas, minúsculas ni tildes.
4. **Given** hay una categoría elegida y un texto de búsqueda, **When** se muestran los resultados, **Then** aparecen solo las prendas que cumplen ambas condiciones.
5. **Given** la búsqueda no encuentra nada, **When** se muestran los resultados, **Then** aparece un mensaje en español que lo indica y una forma de limpiar la búsqueda y el filtro.
6. **Given** la persona toca una prenda, **When** se abre su detalle, **Then** ve nombre, foto, precio en dólares, descripción y sus tallas, con las agotadas tachadas y sin poder elegirse.
7. **Given** una prenda tiene todas sus tallas agotadas, **When** aparece en el catálogo o en su detalle, **Then** se muestra con la etiqueta "Agotado" y el botón "Agregar al carrito" está desactivado.
8. **Given** la persona abre cualquier página de la tienda, **When** mira el encabezado, los botones principales, el botón de categoría activo y la talla elegida, **Then** todos usan el color principal beige, con su texto en marrón oscuro que se lee con facilidad.

---

### User Story 2 - Armar y administrar el carrito (Priority: P2)

Desde el detalle de una prenda, la persona elige una talla y una cantidad y la agrega al carrito.
En el carrito ve cada prenda con su talla, cantidad, precio unitario y subtotal, puede cambiar la
cantidad, quitar prendas y ver el total del pedido. El carrito se conserva si cierra y vuelve a
abrir la tienda en el mismo navegador.

**Why this priority**: es el paso que convierte la vitrina en una tienda; depende del catálogo
pero se puede probar por separado una vez que existan prendas.

**Independent Test**: agregar dos prendas distintas (una en dos tallas diferentes), cambiar una
cantidad, quitar una línea y comprobar que el total se recalcula correctamente.

**Acceptance Scenarios**:

1. **Given** la persona ve el detalle de una prenda, **When** intenta agregarla sin elegir talla, **Then** no se agrega y se le pide en español que elija una talla.
2. **Given** la persona eligió talla M y cantidad 2, **When** toca "Agregar al carrito", **Then** el carrito contiene esa prenda en talla M con cantidad 2 y el indicador del carrito muestra el número de artículos actualizado.
3. **Given** el carrito ya tiene una prenda en talla M, **When** la persona agrega la misma prenda en talla M otra vez, **Then** se suma la cantidad en la misma línea en lugar de crear una línea nueva.
4. **Given** el carrito tiene una prenda en talla M, **When** la persona agrega la misma prenda en talla L, **Then** aparece como una línea separada.
5. **Given** la persona está en el carrito, **When** aumenta o disminuye la cantidad de una línea, **Then** el subtotal de la línea y el total del pedido se actualizan al instante.
6. **Given** la persona está en el carrito, **When** quita una línea, **Then** desaparece y el total se recalcula.
7. **Given** el carrito queda vacío, **When** la persona lo abre, **Then** ve un mensaje que lo indica y un enlace para volver al catálogo.
8. **Given** la persona agregó prendas, **When** cierra la página y la vuelve a abrir en el mismo navegador, **Then** el carrito conserva sus prendas.

---

### User Story 3 - Finalizar la compra y enviar el pedido por WhatsApp (Priority: P3)

Con prendas en el carrito, la persona toca "Finalizar compra", escribe su nombre, teléfono,
dirección, ciudad o barrio y, si quiere, referencias para la entrega, y confirma. La tienda abre WhatsApp con un mensaje ya escrito, dirigido al
número de Moda Local, que incluye el detalle del pedido, el total y sus datos. Durante todo el
proceso se le informa claramente que el pago es solo en efectivo al recibir el pedido y que no se
aceptan tarjetas.

**Why this priority**: cierra la venta; requiere el carrito, pero es la parte que entrega el
pedido a la tienda.

**Independent Test**: con un carrito de prueba, completar el formulario y confirmar; debe abrirse
WhatsApp con el mensaje del pedido completo y correcto dirigido al número de la tienda.

**Acceptance Scenarios**:

1. **Given** el carrito tiene prendas, **When** la persona toca "Finalizar compra", **Then** ve un resumen del pedido con el total, un formulario de nombre, teléfono, dirección, ciudad o barrio y referencias (opcional), y el aviso de pago solo en efectivo contra entrega.
2. **Given** el formulario de finalizar compra, **When** la persona intenta confirmar con algún campo obligatorio vacío o un teléfono no válido, **Then** no se envía y se indica en español qué campo corregir y cómo.
3. **Given** los datos son válidos, **When** la persona confirma, **Then** se abre WhatsApp con un mensaje para el número de la tienda que contiene: cada prenda con talla, cantidad, precio unitario y subtotal; el total en dólares; el aviso de que el envío se acuerda por WhatsApp; nombre, teléfono, dirección, ciudad o barrio y referencias (si las hay); y la forma de pago "Efectivo contra entrega".
4. **Given** el pedido se envió a WhatsApp, **When** la persona vuelve a la tienda, **Then** ve una confirmación que le explica que el pedido queda listo al enviar el mensaje en WhatsApp, que la tienda le contactará y que pagará en efectivo al recibir; y se le ofrece vaciar el carrito.
5. **Given** el carrito está vacío, **When** la persona intenta finalizar la compra, **Then** no puede hacerlo y se le invita a volver al catálogo.

---

### Edge Cases

- La persona cambia la cantidad a 0 o escribe un número negativo o no numérico: la cantidad mínima es 1; para eliminar debe usar "Quitar". Se aplica un máximo razonable por línea (10 unidades).
- Una prenda tiene una sola talla (por ejemplo, "Única"): se muestra igualmente y la persona debe tenerla seleccionada antes de agregar.
- Una prenda del carrito guardado ya no existe en el catálogo o su talla pasó a estar agotada: se quita del carrito y se avisa a la persona al abrir el carrito. Si cambió de precio: se actualiza el precio y se avisa.
- La búsqueda contiene solo espacios: se trata como búsqueda vacía.
- El dispositivo no tiene WhatsApp instalado: se abre la versión web de WhatsApp, donde la persona puede enviar el mensaje.
- La persona cierra WhatsApp sin enviar el mensaje: el carrito no se vacía automáticamente, para que pueda reintentar.
- Nombres o direcciones con tildes, "ñ" o caracteres especiales: deben llegar intactos en el mensaje de WhatsApp.
- Pantallas pequeñas (360 px de ancho): todo el flujo debe poder completarse sin desplazamiento horizontal.

## Requirements *(mandatory)*

### Functional Requirements

**Catálogo**

- **FR-001**: La tienda DEBE mostrarse con el nombre "Moda Local" y todo su texto visible en español.
- **FR-002**: Cada prenda DEBE pertenecer a una de cinco categorías: Camisas, Pantalones, Vestidos, Chaquetas y Zapatos. El catálogo DEBE mostrar arriba una fila de botones de categoría ("Todas" primero y luego las cinco), que se puede desplazar de lado en el celular, y debajo una sola cuadrícula de prendas; al entrar, "Todas" está activo.
- **FR-003**: Cada prenda en el catálogo DEBE mostrar al menos foto, nombre y precio en dólares.
- **FR-004**: Las personas DEBEN poder buscar prendas por nombre; la búsqueda DEBE ignorar mayúsculas, minúsculas y tildes y actualizar los resultados mientras se escribe.
- **FR-005**: Al tocar un botón de categoría, la cuadrícula DEBE mostrar solo las prendas de esa categoría; con "Todas" se ven todas otra vez. El botón activo DEBE quedar resaltado.
- **FR-006**: La búsqueda y el filtro DEBEN poder combinarse.
- **FR-007**: Cuando no haya resultados, la tienda DEBE mostrar un mensaje claro y una forma de limpiar búsqueda y filtro.

**Detalle de prenda**

- **FR-008**: El detalle de una prenda DEBE mostrar nombre, foto, precio en dólares, descripción y todas sus tallas; las tallas agotadas DEBEN verse tachadas y NO DEBEN poder elegirse.
- **FR-008a**: Una prenda con todas sus tallas agotadas DEBE mostrarse con la etiqueta "Agotado" en el catálogo y en el detalle, y NO DEBE poder agregarse al carrito.
- **FR-009**: Las personas DEBEN poder elegir una talla disponible (obligatoria) y una cantidad (de 1 a 10, por defecto 1) antes de agregar al carrito.

**Carrito**

- **FR-010**: Las personas DEBEN poder agregar una prenda al carrito con la talla y cantidad elegidas; la misma prenda en la misma talla DEBE sumarse en una sola línea, y en tallas distintas DEBE aparecer en líneas separadas.
- **FR-011**: Un indicador del carrito, visible desde cualquier pantalla, DEBE mostrar el número total de artículos.
- **FR-012**: El carrito DEBE mostrar por línea: nombre, talla, cantidad, precio unitario y subtotal; y el total del pedido (solo prendas, sin envío). Junto al total, en el carrito y en finalizar compra, DEBE aparecer el aviso "El costo de envío se acuerda por WhatsApp"; el mensaje de WhatsApp también DEBE incluirlo.
- **FR-013**: Las personas DEBEN poder cambiar la cantidad de cada línea (de 1 a 10) y quitar líneas; los subtotales y el total DEBEN actualizarse al instante.
- **FR-014**: El contenido del carrito DEBE conservarse al cerrar y volver a abrir la tienda en el mismo navegador.
- **FR-015**: Todos los precios DEBEN mostrarse en dólares estadounidenses con dos decimales, formato numérico en español y el indicador "US$" (por ejemplo, "US$ 25,00"), de forma consistente en toda la tienda.

**Finalizar compra**

- **FR-016**: Finalizar compra DEBE estar disponible solo cuando el carrito tenga al menos una prenda.
- **FR-017**: El formulario DEBE pedir: nombre, teléfono, dirección, ciudad o barrio (todos obligatorios) y referencias (opcional, por ejemplo "casa azul junto a la tienda"); el teléfono DEBE contener solo dígitos (se permiten espacios, guiones y un "+" inicial) y entre 7 y 15 dígitos.
- **FR-018**: Al confirmar con datos válidos, la tienda DEBE abrir WhatsApp con un mensaje ya redactado dirigido al número de la tienda, que incluya: lista de prendas (nombre, talla, cantidad, precio unitario, subtotal), total en dólares, nombre, teléfono, dirección, ciudad o barrio, referencias (si las escribió) y "Forma de pago: efectivo contra entrega".
- **FR-019**: Después de abrir WhatsApp, la tienda DEBE mostrar una confirmación que explique los siguientes pasos y ofrecer vaciar el carrito; el carrito NO DEBE vaciarse sin acción de la persona.
- **FR-020**: Los datos personales del cliente (nombre, teléfono, dirección, ciudad o barrio, referencias) NO DEBEN guardarse en el dispositivo ni en ningún otro lugar por la tienda; solo viajan dentro del mensaje de WhatsApp.

**Forma de pago**

- **FR-021**: La tienda DEBE informar de manera visible que el pago es solo en efectivo, contra entrega, y que no se aceptan tarjetas, al menos en: el carrito, la pantalla de finalizar compra (junto al botón de confirmar) y la confirmación final; además, en un lugar fijo de la tienda (por ejemplo, el pie de página o el encabezado).
- **FR-022**: La tienda NO DEBE ofrecer ninguna opción de pago en línea ni pedir datos de tarjeta.

**Apariencia**

- **FR-023**: El color principal de la tienda DEBE ser beige y DEBE usarse de forma consistente en todas las páginas en: el fondo del encabezado, los botones principales, el botón de categoría activo y la talla elegida. Los avisos de pago usan un beige más claro.
- **FR-024**: El texto y los íconos que van sobre el beige DEBEN ir en un tono oscuro (marrón oscuro) con un contraste de al menos 4,5:1. Los enlaces, precios y bordes de botones sobre fondo blanco DEBEN usar un tono tostado más oscuro del beige con contraste de al menos 4,5:1 para texto y 3:1 para bordes.

### Key Entities

- **Categoría**: grupo de prendas. Valores fijos: Camisas, Pantalones, Vestidos, Chaquetas, Zapatos.
- **Prenda**: artículo a la venta. Atributos: identificador, nombre, categoría, precio en dólares, descripción, foto, lista de tallas; cada talla indica si está disponible o agotada. La prenda está "Agotada" cuando ninguna talla está disponible.
- **Línea del carrito**: una prenda en una talla concreta con una cantidad. Se identifica por la combinación prenda + talla; su subtotal es precio × cantidad.
- **Carrito**: conjunto de líneas del carrito de la persona y su total (suma de subtotales). Se conserva en el navegador.
- **Datos de entrega**: nombre, teléfono, dirección, ciudad o barrio y referencias (opcional) del cliente; existen solo mientras se arma el mensaje del pedido.
- **Pedido (mensaje)**: texto que se envía por WhatsApp a la tienda con las líneas, el total, los datos de entrega y la forma de pago.
- **Tienda**: nombre "Moda Local" y número de WhatsApp que recibe los pedidos (+503 7818-3594).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Una persona encuentra una prenda concreta (por búsqueda o categoría) y abre su detalle en menos de 30 segundos desde que entra a la tienda.
- **SC-002**: Una persona completa el recorrido completo (elegir prenda, agregar al carrito, finalizar y abrir WhatsApp con el pedido) en menos de 3 minutos desde un celular.
- **SC-003**: El 100 % de los mensajes de pedido generados contienen todas las prendas, tallas, cantidades, el total correcto y los datos de entrega escritos por la persona.
- **SC-004**: El total mostrado en el carrito coincide con la suma de precio × cantidad de cada línea en el 100 % de los casos probados.
- **SC-005**: En una prueba con al menos 5 personas, todas responden correctamente "¿cómo se paga?" (efectivo al recibir, sin tarjeta) después de finalizar una compra.
- **SC-006**: Todo el recorrido se puede completar en una pantalla de 360 px de ancho sin desplazamiento horizontal ni zoom.
- **SC-007**: Los resultados de búsqueda y filtro aparecen sin espera perceptible (menos de 1 segundo) con un catálogo de hasta 200 prendas.
- **SC-008**: En las cuatro páginas (catálogo, detalle, carrito, finalizar) no queda ningún elemento con el color principal anterior (vino/rosado), y todas las combinaciones de texto con el color principal cumplen el contraste de FR-024.

## Assumptions

- Hay un único tipo de usuario: el cliente. No hay cuentas, inicio de sesión ni panel de administración; el catálogo lo mantiene el dueño de la tienda editando los datos del proyecto.
- El número de WhatsApp de la tienda es uno solo: +503 7818-3594 (El Salvador). Se guarda en un único lugar de la configuración del proyecto para poder cambiarlo con facilidad.
- No hay control de cantidades en inventario: el dueño marca a mano en los datos del catálogo qué tallas están agotadas. La confirmación final de disponibilidad la hace la tienda por WhatsApp.
- El costo y la zona de envío no se calculan en la tienda; se acuerdan por WhatsApp (ver FR-012).
- No hay descuentos, cupones, impuestos ni variantes de color en esta versión.
- El pedido se considera enviado cuando la persona envía el mensaje en WhatsApp; la tienda no puede confirmar el envío por sí misma.
- La persona usa un navegador moderno con conexión a internet y tiene WhatsApp (aplicación o versión web).
- El catálogo inicial tiene prendas de ejemplo en las cinco categorías, con fotos optimizadas para celular.
- Se respeta la constitución del proyecto: primero el celular, todo en español, sin servidor ni base de datos, y pasos de prueba manual en el navegador.
