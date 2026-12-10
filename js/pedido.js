// Funciones para el pedido: validar los datos de entrega, escribir el mensaje para WhatsApp
// y armar el enlace wa.me. Son funciones "puras": no leen ni cambian la página y no guardan
// nada. Los datos personales solo viajan dentro del mensaje de WhatsApp.

// Mensajes de error de cada campo del formulario.
const MENSAJES_ERROR = {
  nombre: "Escribe tu nombre.",
  telefono: "Escribe un teléfono válido: solo números (puedes usar espacios, guiones y + al inicio), de 7 a 15 dígitos.",
  direccion: "Escribe tu dirección de entrega.",
  ciudadBarrio: "Escribe tu ciudad o barrio."
};

// Dice si el texto está vacío o tiene solo espacios.
function estaVacio(texto) {
  return String(texto || "").trim() === "";
}

// Revisa el teléfono: solo dígitos, espacios, guiones y un "+" al inicio; de 7 a 15 dígitos.
function esTelefonoValido(telefono) {
  const texto = String(telefono || "").trim();
  if (!/^\+?[0-9\s-]+$/.test(texto)) {
    return false;
  }
  const soloDigitos = texto.replace(/[^0-9]/g, "");
  return soloDigitos.length >= 7 && soloDigitos.length <= 15;
}

// Revisa los datos de entrega. Devuelve un objeto con un mensaje por cada campo con error,
// por ejemplo { nombre: "Escribe tu nombre." }. Si todo está bien, devuelve {}.
// Las referencias son opcionales y no se revisan.
function validarDatosEntrega(datos) {
  const errores = {};
  if (estaVacio(datos.nombre)) {
    errores.nombre = MENSAJES_ERROR.nombre;
  }
  if (!esTelefonoValido(datos.telefono)) {
    errores.telefono = MENSAJES_ERROR.telefono;
  }
  if (estaVacio(datos.direccion)) {
    errores.direccion = MENSAJES_ERROR.direccion;
  }
  if (estaVacio(datos.ciudadBarrio)) {
    errores.ciudadBarrio = MENSAJES_ERROR.ciudadBarrio;
  }
  return errores;
}

// Prepara un texto escrito por la persona para el mensaje: quita espacios al inicio y al final
// y quita los asteriscos (en WhatsApp marcan negritas y romperían el formato).
function limpiarTextoPersona(texto) {
  return String(texto || "").replace(/\*/g, "").trim();
}

// Escribe el renglón de una línea del carrito para el mensaje.
function armarRenglonPrenda(linea, catalogo) {
  const prenda = buscarPrendaPorId(catalogo, linea.idPrenda);
  const nombre = prenda ? prenda.nombre : linea.idPrenda;
  return "• " + nombre +
    " | Talla: " + linea.talla +
    " | Cantidad: " + linea.cantidad +
    " | Precio: " + formatearPrecio(linea.precioCentavos) +
    " | Subtotal: " + formatearPrecio(calcularSubtotal(linea));
}

// Escribe el mensaje completo del pedido (plantilla en contracts/mensaje-whatsapp.md).
function armarMensajePedido(lineas, catalogo, datosEntrega) {
  const renglones = [];
  renglones.push("*Nuevo pedido - " + TIENDA.nombre + "*");
  renglones.push("");
  renglones.push("*Prendas:*");
  for (const linea of lineas) {
    renglones.push(armarRenglonPrenda(linea, catalogo));
  }
  renglones.push("");
  renglones.push("*Total de prendas: " + formatearPrecio(calcularTotal(lineas)) + "*");
  renglones.push("El costo de envío se acuerda por WhatsApp.");
  renglones.push("");
  renglones.push("*Datos de entrega:*");
  renglones.push("Nombre: " + limpiarTextoPersona(datosEntrega.nombre));
  renglones.push("Teléfono: " + limpiarTextoPersona(datosEntrega.telefono));
  renglones.push("Dirección: " + limpiarTextoPersona(datosEntrega.direccion));
  renglones.push("Ciudad o barrio: " + limpiarTextoPersona(datosEntrega.ciudadBarrio));
  const referencias = limpiarTextoPersona(datosEntrega.referencias);
  if (referencias !== "") {
    renglones.push("Referencias: " + referencias);
  }
  renglones.push("");
  renglones.push("*Forma de pago: efectivo contra entrega* (no se aceptan tarjetas)");
  return renglones.join("\n");
}

// Arma el enlace que abre WhatsApp con el mensaje ya escrito, dirigido al número de la tienda.
function armarEnlaceWhatsapp(mensaje) {
  return "https://wa.me/" + TIENDA.whatsappNumero + "?text=" + encodeURIComponent(mensaje);
}
