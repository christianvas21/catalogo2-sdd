// Partes comunes de todas las páginas: el número de artículos del carrito en el encabezado
// y el número de WhatsApp en el pie de página.

// Muestra en el encabezado cuántos artículos hay en el carrito.
function actualizarIndicadorCarrito() {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = contarArticulos(leerCarrito());
  }
}

// Escribe el número de WhatsApp de la tienda en el pie de página.
function mostrarWhatsappEnPie() {
  const elemento = document.getElementById("whatsapp-pie");
  if (elemento) {
    elemento.textContent = TIENDA.whatsappVisible;
  }
}

// Si el carrito cambia en otra pestaña, se actualiza el indicador en esta.
window.addEventListener("storage", function (evento) {
  if (evento.key === CLAVE_CARRITO || evento.key === null) {
    actualizarIndicadorCarrito();
  }
});

actualizarIndicadorCarrito();
mostrarWhatsappEnPie();
