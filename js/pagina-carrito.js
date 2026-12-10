// Lógica de carrito.html: muestra las líneas del carrito, deja cambiar cantidades y quitar
// prendas, y calcula el total. Cada cambio se guarda en el navegador al instante.

const listaLineas = document.getElementById("lista-lineas");
const textoTotal = document.getElementById("total-carrito");
const seccionConPrendas = document.getElementById("carrito-con-prendas");
const bloqueVacio = document.getElementById("carrito-vacio");

// Líneas del carrito que se muestran en la página.
let lineasCarrito = [];

// Muestra los avisos de la revisión (prendas quitadas o precios cambiados).
function mostrarAvisos(avisos) {
  const bloque = document.getElementById("avisos-revision");
  const lista = document.getElementById("lista-avisos");
  lista.innerHTML = "";
  for (const aviso of avisos) {
    const elemento = document.createElement("li");
    elemento.textContent = aviso;
    lista.appendChild(elemento);
  }
  bloque.hidden = avisos.length === 0;
}

// Crea la fila de una línea: imagen, nombre, talla, precio, cantidad, subtotal y "Quitar".
function crearFilaLinea(linea) {
  const prenda = buscarPrendaPorId(CATALOGO, linea.idPrenda);
  const fila = document.createElement("li");
  fila.className = "linea";
  fila.dataset.idPrenda = linea.idPrenda;
  fila.dataset.talla = linea.talla;

  fila.appendChild(crearImagenPrenda(prenda, "linea-imagen"));

  const nombreSeguro = escaparHtml(prenda.nombre);
  const info = document.createElement("div");
  info.className = "linea-info";
  info.innerHTML =
    '<p class="linea-nombre">' + nombreSeguro + "</p>" +
    "<p>Talla: " + escaparHtml(linea.talla) + "</p>" +
    "<p>Precio: " + formatearPrecio(linea.precioCentavos) + "</p>";
  fila.appendChild(info);

  const etiquetaCantidad = "Cantidad de " + nombreSeguro + " talla " + escaparHtml(linea.talla);
  const controles = document.createElement("div");
  controles.className = "linea-controles";
  controles.innerHTML =
    '<div class="cantidad">' +
      '<button class="cantidad-boton" type="button" data-accion="menos" aria-label="Quitar una unidad">−</button>' +
      '<input class="cantidad-campo" type="number" min="1" max="10" inputmode="numeric" data-accion="escribir"' +
        ' value="' + linea.cantidad + '" aria-label="' + etiquetaCantidad + '">' +
      '<button class="cantidad-boton" type="button" data-accion="mas" aria-label="Agregar una unidad">+</button>' +
    "</div>" +
    '<span class="linea-subtotal">Subtotal: ' + formatearPrecio(calcularSubtotal(linea)) + "</span>" +
    '<button class="boton-quitar" type="button" data-accion="quitar">Quitar</button>';
  fila.appendChild(controles);

  return fila;
}

// Dibuja todo el carrito: líneas y total; o el mensaje de carrito vacío.
function mostrarCarrito() {
  listaLineas.innerHTML = "";
  for (const linea of lineasCarrito) {
    listaLineas.appendChild(crearFilaLinea(linea));
  }
  textoTotal.textContent = formatearPrecio(calcularTotal(lineasCarrito));

  const estaVacio = lineasCarrito.length === 0;
  seccionConPrendas.hidden = estaVacio;
  bloqueVacio.hidden = !estaVacio;
}

// Guarda el carrito, lo vuelve a dibujar y actualiza el indicador del encabezado.
function guardarYMostrar(nuevasLineas) {
  lineasCarrito = nuevasLineas;
  guardarCarrito(lineasCarrito);
  mostrarCarrito();
  actualizarIndicadorCarrito();
}

// Devuelve la línea del carrito de esa prenda y talla.
function buscarLinea(idPrenda, talla) {
  return lineasCarrito[buscarPosicionLinea(lineasCarrito, idPrenda, talla)];
}

// Botones − , + y "Quitar" (un solo escuchador para todas las filas).
listaLineas.addEventListener("click", function (evento) {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton) {
    return;
  }
  const fila = boton.closest(".linea");
  const idPrenda = fila.dataset.idPrenda;
  const talla = fila.dataset.talla;
  const accion = boton.dataset.accion;
  const linea = buscarLinea(idPrenda, talla);

  if (accion === "quitar") {
    guardarYMostrar(quitarLinea(lineasCarrito, idPrenda, talla));
    return;
  }
  const cambio = accion === "mas" ? 1 : -1;
  guardarYMostrar(cambiarCantidad(lineasCarrito, idPrenda, talla, linea.cantidad + cambio));

  // Deja el foco en el mismo botón de la fila recién dibujada, para seguir tocando.
  const filaNueva = listaLineas.querySelector(
    '.linea[data-id-prenda="' + CSS.escape(idPrenda) + '"][data-talla="' + CSS.escape(talla) + '"]'
  );
  if (filaNueva) {
    filaNueva.querySelector('button[data-accion="' + accion + '"]').focus();
  }
});

// Cantidad escrita a mano: se aplica al terminar de escribir (Enter o al salir del campo).
listaLineas.addEventListener("change", function (evento) {
  const campo = evento.target;
  if (campo.dataset.accion !== "escribir") {
    return;
  }
  const fila = campo.closest(".linea");
  guardarYMostrar(cambiarCantidad(lineasCarrito, fila.dataset.idPrenda, fila.dataset.talla, campo.value));
});

// ---------- Inicio: leer el carrito y revisarlo contra el catálogo actual ----------
const revision = revisarContraCatalogo(leerCarrito(), CATALOGO);
mostrarAvisos(revision.avisos);
guardarYMostrar(revision.lineas);
