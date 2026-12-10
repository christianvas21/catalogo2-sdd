// Lógica de index.html: botones de categoría, buscador y cuadrícula de prendas.

// Estado del filtro (no se guarda: al volver a entrar, empieza en "Todas").
let categoriaActiva = "todas";
let textoBusqueda = "";

const campoBuscador = document.getElementById("buscador");
const contenedorCategorias = document.getElementById("categorias");
const cuadricula = document.getElementById("cuadricula");
const bloqueSinResultados = document.getElementById("sin-resultados");
const botonVerTodas = document.getElementById("ver-todas");

// Crea un botón de categoría. Al tocarlo, esa categoría pasa a ser la activa.
function crearBotonCategoria(id, nombre) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "boton-categoria";
  boton.textContent = nombre;
  boton.dataset.categoria = id;
  boton.addEventListener("click", function () {
    categoriaActiva = id;
    mostrarCategoriaActiva();
    mostrarPrendas();
  });
  return boton;
}

// Dibuja la fila de botones: "Todas" primero y luego las cinco categorías.
function dibujarBotonesCategoria() {
  contenedorCategorias.appendChild(crearBotonCategoria("todas", "Todas"));
  for (const categoria of CATEGORIAS) {
    contenedorCategorias.appendChild(crearBotonCategoria(categoria.id, categoria.nombre));
  }
  mostrarCategoriaActiva();
}

// Resalta el botón de la categoría activa (aria-pressed="true") y apaga los demás.
function mostrarCategoriaActiva() {
  const botones = contenedorCategorias.querySelectorAll(".boton-categoria");
  for (const boton of botones) {
    const estaActivo = boton.dataset.categoria === categoriaActiva;
    boton.setAttribute("aria-pressed", estaActivo ? "true" : "false");
  }
}

// Crea la tarjeta de una prenda: enlace al detalle con imagen, nombre, precio y "Agotado".
function crearTarjeta(prenda) {
  const elementoLista = document.createElement("li");
  const enlace = document.createElement("a");
  enlace.className = "tarjeta";
  enlace.href = "prenda.html?id=" + encodeURIComponent(prenda.id);
  enlace.appendChild(crearImagenPrenda(prenda, "tarjeta-imagen"));

  const texto = document.createElement("div");
  texto.className = "tarjeta-texto";
  let contenido =
    '<span class="tarjeta-nombre">' + escaparHtml(prenda.nombre) + "</span>" +
    '<span class="precio">' + formatearPrecio(prenda.precioCentavos) + "</span>";
  if (estaAgotada(prenda)) {
    enlace.classList.add("tarjeta-agotada");
    contenido += '<span><span class="etiqueta-agotado">Agotado</span></span>';
  }
  texto.innerHTML = contenido;
  enlace.appendChild(texto);

  elementoLista.appendChild(enlace);
  return elementoLista;
}

// Vuelve a dibujar la cuadrícula con las prendas que cumplen la categoría y la búsqueda.
function mostrarPrendas() {
  const prendas = filtrarPrendas(CATALOGO, categoriaActiva, textoBusqueda);
  cuadricula.innerHTML = "";
  for (const prenda of prendas) {
    cuadricula.appendChild(crearTarjeta(prenda));
  }
  bloqueSinResultados.hidden = prendas.length > 0;
}

// Mientras la persona escribe, se actualizan los resultados.
campoBuscador.addEventListener("input", function () {
  textoBusqueda = campoBuscador.value;
  mostrarPrendas();
});

// "Ver todas las prendas": limpia la búsqueda y vuelve a "Todas".
botonVerTodas.addEventListener("click", function () {
  campoBuscador.value = "";
  textoBusqueda = "";
  categoriaActiva = "todas";
  mostrarCategoriaActiva();
  mostrarPrendas();
  campoBuscador.focus();
});

// Si el navegador recordó un texto en el buscador (al volver atrás), se respeta.
textoBusqueda = campoBuscador.value;
dibujarBotonesCategoria();
mostrarPrendas();
