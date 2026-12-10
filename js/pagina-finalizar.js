// Lógica de finalizar.html: resumen del pedido, formulario de entrega, envío a WhatsApp
// y confirmación. Los datos personales NO se guardan en ningún lugar: solo se leen del
// formulario para escribir el mensaje y luego se borran.

const formularioPedido = document.getElementById("formulario-pedido");
const seccionFormulario = document.getElementById("seccion-formulario");
const seccionConfirmacion = document.getElementById("seccion-confirmacion");

// Nombres de los campos del formulario, en el orden en que aparecen.
const CAMPOS_ENTREGA = ["nombre", "telefono", "direccion", "ciudadBarrio", "referencias"];

// Líneas del carrito ya revisadas contra el catálogo.
let lineasPedido = [];

// Muestra los avisos de la revisión del carrito (prendas quitadas o precios cambiados).
function mostrarAvisos(avisos) {
  const lista = document.getElementById("lista-avisos");
  for (const aviso of avisos) {
    const elemento = document.createElement("li");
    elemento.textContent = aviso;
    lista.appendChild(elemento);
  }
  document.getElementById("avisos-revision").hidden = avisos.length === 0;
}

// Muestra el resumen: una línea por prenda y el total.
function mostrarResumen(lineas) {
  const lista = document.getElementById("resumen-lineas");
  lista.innerHTML = "";
  for (const linea of lineas) {
    const prenda = buscarPrendaPorId(CATALOGO, linea.idPrenda);
    const elemento = document.createElement("li");
    elemento.textContent =
      prenda.nombre + " — Talla " + linea.talla + " — " + linea.cantidad + " × " +
      formatearPrecio(linea.precioCentavos) + " = " + formatearPrecio(calcularSubtotal(linea));
    lista.appendChild(elemento);
  }
  document.getElementById("resumen-total").textContent = formatearPrecio(calcularTotal(lineas));
}

// Lee lo que la persona escribió en el formulario (solo en memoria).
function leerDatosEntrega() {
  const datos = {};
  for (const campo of CAMPOS_ENTREGA) {
    datos[campo] = document.getElementById(campo).value;
  }
  return datos;
}

// Muestra el error de cada campo debajo de él. Devuelve el primer campo con error (o null).
function mostrarErrores(errores) {
  let primerCampoConError = null;
  for (const campo of CAMPOS_ENTREGA) {
    const entrada = document.getElementById(campo);
    const textoError = document.getElementById("error-" + campo);
    if (!textoError) {
      continue; // "referencias" es opcional y no tiene mensaje de error
    }
    if (errores[campo]) {
      textoError.textContent = errores[campo];
      textoError.hidden = false;
      entrada.setAttribute("aria-invalid", "true");
      if (!primerCampoConError) {
        primerCampoConError = entrada;
      }
    } else {
      textoError.textContent = "";
      textoError.hidden = true;
      entrada.removeAttribute("aria-invalid");
    }
  }
  return primerCampoConError;
}

// Cambia el formulario por la confirmación y borra los datos escritos.
function mostrarConfirmacion(enlaceWhatsapp) {
  document.getElementById("enlace-whatsapp").href = enlaceWhatsapp;
  formularioPedido.reset();
  seccionFormulario.hidden = true;
  seccionConfirmacion.hidden = false;
  document.getElementById("titulo-pagina").textContent = "Pedido listo para enviar";
  seccionConfirmacion.focus();
}

// Al enviar: revisar los datos, escribir el mensaje y abrir WhatsApp.
formularioPedido.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const datos = leerDatosEntrega();
  const errores = validarDatosEntrega(datos);
  const primerCampoConError = mostrarErrores(errores);
  if (primerCampoConError) {
    primerCampoConError.focus();
    return;
  }

  const mensaje = armarMensajePedido(lineasPedido, CATALOGO, datos);
  const enlace = armarEnlaceWhatsapp(mensaje);
  // Se abre dentro del mismo toque del botón para que el navegador no lo bloquee.
  window.open(enlace, "_blank");
  mostrarConfirmacion(enlace);
  // El carrito NO se vacía aquí: la persona decide con el botón "Vaciar carrito".
});

// Vaciar el carrito solo cuando la persona lo pide.
document.getElementById("boton-vaciar").addEventListener("click", function () {
  guardarCarrito([]);
  lineasPedido = [];
  actualizarIndicadorCarrito();
  document.getElementById("acciones-confirmacion").hidden = true;
  document.getElementById("carrito-vaciado").hidden = false;
});

// ---------- Inicio ----------
const revision = revisarContraCatalogo(leerCarrito(), CATALOGO);
lineasPedido = revision.lineas;
guardarCarrito(lineasPedido);
actualizarIndicadorCarrito();

if (lineasPedido.length === 0) {
  // Sin prendas no se puede finalizar la compra.
  document.getElementById("sin-prendas").hidden = false;
} else {
  mostrarAvisos(revision.avisos);
  mostrarResumen(lineasPedido);
  seccionFormulario.hidden = false;
}
