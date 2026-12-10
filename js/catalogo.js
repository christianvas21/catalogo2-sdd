// Funciones para trabajar con el catálogo de prendas (datos/catalogo.js): buscar una prenda,
// saber si está agotada, elegir su imagen y filtrar por categoría y búsqueda.
// Este archivo solo define funciones; no modifica la página al cargarse.

// Busca una prenda por su id. Devuelve la prenda o null si no existe.
function buscarPrendaPorId(catalogo, id) {
  for (const prenda of catalogo) {
    if (prenda.id === id) {
      return prenda;
    }
  }
  return null;
}

// Busca una categoría por su id ("camisas", "zapatos"...). Devuelve la categoría o null.
function buscarCategoriaPorId(id) {
  for (const categoria of CATEGORIAS) {
    if (categoria.id === id) {
      return categoria;
    }
  }
  return null;
}

// Busca una talla de la prenda por su nombre ("M", "38", "Única"). Devuelve la talla o null.
function buscarTalla(prenda, nombreTalla) {
  for (const talla of prenda.tallas) {
    if (talla.nombre === nombreTalla) {
      return talla;
    }
  }
  return null;
}

// Una prenda está agotada cuando ninguna de sus tallas está disponible.
function estaAgotada(prenda) {
  for (const talla of prenda.tallas) {
    if (talla.disponible) {
      return false;
    }
  }
  return true;
}

// Devuelve la ruta del ícono de la categoría de la prenda.
function rutaIcono(prenda) {
  const categoria = buscarCategoriaPorId(prenda.categoria);
  return categoria ? categoria.icono : "";
}

// Devuelve la imagen que se muestra: la foto real si la prenda tiene una; si no, su ícono.
function rutaImagen(prenda) {
  if (prenda.foto) {
    return prenda.foto;
  }
  return rutaIcono(prenda);
}

// Crea la etiqueta <img> de una prenda. Si la foto real no carga, vuelve al ícono de la categoría.
function crearImagenPrenda(prenda, claseCss) {
  const imagen = document.createElement("img");
  imagen.className = claseCss;
  imagen.src = rutaImagen(prenda);
  imagen.alt = prenda.nombre;
  imagen.loading = "lazy";
  imagen.addEventListener("error", function () {
    const icono = rutaIcono(prenda);
    // Solo cambia una vez, para no repetir el error si el ícono también falla.
    if (icono && !imagen.src.endsWith(icono)) {
      imagen.src = icono;
    }
  });
  return imagen;
}

// Guarda el nombre normalizado de cada prenda para no calcularlo en cada búsqueda.
// La clave del Map es la propia prenda (el objeto), y el valor, su nombre normalizado.
const nombresNormalizados = new Map();

// Devuelve el nombre de la prenda sin tildes y en minúsculas (lo calcula solo una vez).
function nombreNormalizado(prenda) {
  if (!nombresNormalizados.has(prenda)) {
    nombresNormalizados.set(prenda, normalizarTexto(prenda.nombre));
  }
  return nombresNormalizados.get(prenda);
}

// Devuelve las prendas que cumplen a la vez la categoría elegida ("todas" o un id)
// y el texto de búsqueda (sin importar mayúsculas ni tildes; vacío = sin filtro).
function filtrarPrendas(catalogo, categoriaActiva, textoBusqueda) {
  const busqueda = normalizarTexto(textoBusqueda);
  const resultado = [];
  for (const prenda of catalogo) {
    const cumpleCategoria = categoriaActiva === "todas" || prenda.categoria === categoriaActiva;
    const cumpleBusqueda = busqueda === "" || nombreNormalizado(prenda).includes(busqueda);
    if (cumpleCategoria && cumpleBusqueda) {
      resultado.push(prenda);
    }
  }
  return resultado;
}
