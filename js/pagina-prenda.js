// Lógica de prenda.html: muestra el detalle de una prenda (prenda.html?id=...),
// deja elegir talla y cantidad, y la agrega al carrito.

const formularioAgregar = document.getElementById("formulario-agregar");
const opcionesTalla = document.getElementById("opciones-talla");
const campoCantidad = document.getElementById("cantidad");
const botonMenos = document.getElementById("cantidad-menos");
const botonMas = document.getElementById("cantidad-mas");
const botonAgregar = document.getElementById("boton-agregar");
const mensajeTalla = document.getElementById("mensaje-talla");
const mensajeAgregado = document.getElementById("mensaje-agregado");

// La prenda que se está viendo (se busca con el id de la dirección).
const prendaActual = buscarPrendaPorId(CATALOGO, leerParametroUrl("id"));

// Cuenta cuántas tallas de la prenda están disponibles.
function contarTallasDisponibles(prenda) {
  let disponibles = 0;
  for (const talla of prenda.tallas) {
    if (talla.disponible) {
      disponibles = disponibles + 1;
    }
  }
  return disponibles;
}

// Crea una opción de talla (botón de radio). Las agotadas quedan tachadas y desactivadas.
function crearOpcionTalla(talla, preseleccionar) {
  const etiqueta = document.createElement("label");
  etiqueta.className = "opcion-talla";

  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "talla";
  radio.value = talla.nombre;
  radio.disabled = !talla.disponible;
  radio.checked = preseleccionar && talla.disponible;

  const texto = document.createElement("span");
  texto.textContent = talla.nombre;
  if (!talla.disponible) {
    texto.title = "Talla agotada";
    texto.setAttribute("aria-label", talla.nombre + " (agotada)");
  }

  etiqueta.appendChild(radio);
  etiqueta.appendChild(texto);
  return etiqueta;
}

// Dibuja todas las tallas. Si solo hay una talla disponible, queda elegida desde el inicio.
function dibujarTallas(prenda) {
  const preseleccionar = contarTallasDisponibles(prenda) === 1;
  for (const talla of prenda.tallas) {
    opcionesTalla.appendChild(crearOpcionTalla(talla, preseleccionar));
  }
}

// Muestra los datos de la prenda en la página.
function mostrarPrenda(prenda) {
  document.title = prenda.nombre + " - Moda Local";
  document.getElementById("contenedor-imagen").appendChild(crearImagenPrenda(prenda, "detalle-imagen"));
  document.getElementById("prenda-nombre").textContent = prenda.nombre;
  document.getElementById("prenda-precio").textContent = formatearPrecio(prenda.precioCentavos);
  document.getElementById("prenda-descripcion").textContent = prenda.descripcion;
  dibujarTallas(prenda);

  if (estaAgotada(prenda)) {
    document.getElementById("prenda-agotada").hidden = false;
    botonAgregar.disabled = true;
    botonMenos.disabled = true;
    botonMas.disabled = true;
    campoCantidad.disabled = true;
  }
  document.getElementById("detalle").hidden = false;
}

// ---------- Cantidad ----------

// Lee la cantidad escrita, la ajusta a 1–10 y la vuelve a mostrar ya corregida.
function leerCantidad() {
  const cantidad = ajustarCantidad(campoCantidad.value);
  campoCantidad.value = cantidad;
  return cantidad;
}

botonMenos.addEventListener("click", function () {
  campoCantidad.value = ajustarCantidad(leerCantidad() - 1);
});

botonMas.addEventListener("click", function () {
  campoCantidad.value = ajustarCantidad(leerCantidad() + 1);
});

campoCantidad.addEventListener("change", leerCantidad);

// ---------- Agregar al carrito ----------

// Devuelve el nombre de la talla elegida, o "" si no hay ninguna.
function leerTallaElegida() {
  const elegida = opcionesTalla.querySelector('input[name="talla"]:checked');
  return elegida ? elegida.value : "";
}

// Al elegir una talla se esconde el mensaje "Elige una talla".
opcionesTalla.addEventListener("change", function () {
  mensajeTalla.hidden = true;
});

formularioAgregar.addEventListener("submit", function (evento) {
  evento.preventDefault();
  mensajeAgregado.hidden = true;
  if (estaAgotada(prendaActual)) {
    return;
  }

  const talla = leerTallaElegida();
  if (talla === "") {
    mensajeTalla.hidden = false;
    return;
  }

  const lineas = agregarLinea(leerCarrito(), prendaActual, talla, leerCantidad());
  guardarCarrito(lineas);
  actualizarIndicadorCarrito();
  mensajeAgregado.hidden = false;
});

// ---------- Inicio ----------
if (prendaActual) {
  mostrarPrenda(prendaActual);
} else {
  document.title = "Prenda no encontrada - Moda Local";
  document.getElementById("prenda-no-encontrada").hidden = false;
}
