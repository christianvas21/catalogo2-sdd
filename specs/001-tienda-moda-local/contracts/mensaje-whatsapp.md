# Contrato: enlace y mensaje del pedido por WhatsApp

## Enlace

```text
https://wa.me/{TIENDA.whatsappNumero}?text={encodeURIComponent(mensaje)}
```

Con la configuración actual: `https://wa.me/50378183594?text=...`

- Se abre con `window.open(enlace, "_blank")` dentro del evento `submit` del formulario.
- La confirmación muestra además un enlace normal (`<a href="{enlace}" target="_blank" rel="noopener">Abrir WhatsApp otra vez</a>`)
  por si el navegador bloqueó la ventana o la persona la cerró sin enviar.
- `wa.me` abre la aplicación en el celular y WhatsApp Web si no está instalada o en escritorio.

## Plantilla del mensaje

Texto plano con saltos de línea (`\n`). Los asteriscos son negritas de WhatsApp. Precios con
`formatearPrecio` ("US$ 25,00"). Una línea por cada línea del carrito, en el orden del carrito.

```text
*Nuevo pedido - Moda Local*

*Prendas:*
• {nombre} | Talla: {talla} | Cantidad: {cantidad} | Precio: {precio unitario} | Subtotal: {subtotal}
• ...

*Total de prendas: {total}*
El costo de envío se acuerda por WhatsApp.

*Datos de entrega:*
Nombre: {nombre}
Teléfono: {telefono}
Dirección: {direccion}
Ciudad o barrio: {ciudadBarrio}
Referencias: {referencias}        ← esta línea solo si se escribieron referencias

*Forma de pago: efectivo contra entrega* (no se aceptan tarjetas)
```

## Ejemplo

Carrito: Camisa de lino blanca M × 2 a US$ 25,00; Pantalón jean azul 32 × 1 a US$ 30,50.

```text
*Nuevo pedido - Moda Local*

*Prendas:*
• Camisa de lino blanca | Talla: M | Cantidad: 2 | Precio: US$ 25,00 | Subtotal: US$ 50,00
• Pantalón jean azul | Talla: 32 | Cantidad: 1 | Precio: US$ 30,50 | Subtotal: US$ 30,50

*Total de prendas: US$ 80,50*
El costo de envío se acuerda por WhatsApp.

*Datos de entrega:*
Nombre: María Peña
Teléfono: 7000-1234
Dirección: Calle El Mirador #12
Ciudad o barrio: Santa Tecla
Referencias: casa azul junto a la tienda

*Forma de pago: efectivo contra entrega* (no se aceptan tarjetas)
```

## Reglas

- El total del mensaje es igual a `calcularTotal(lineas)` del carrito revisado (SC-003, SC-004).
- Los datos de la persona se insertan tal cual (solo `trim`), conservando tildes, "ñ" y
  símbolos; `encodeURIComponent` los codifica en UTF-8.
- Se quitan los asteriscos `*` de los textos escritos por la persona para que no rompan el
  formato de negritas.
- En `js/pedido.js`: `armarMensajePedido(lineas, catalogo, datosEntrega)` devuelve el texto
  (usa `catalogo` para el nombre de cada prenda) y `armarEnlaceWhatsapp(mensaje)` devuelve el
  enlace; `validarDatosEntrega(datos)` devuelve los errores por campo. Son funciones puras, sin
  acceso a la página, y se comprueban en `pruebas.html`.
