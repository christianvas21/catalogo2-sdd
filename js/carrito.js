// Funciones del carrito de compras.
// - Guardar y leer el carrito en el navegador (localStorage, clave "modaLocal.carrito").
// - Operaciones sobre la lista de líneas: agregar, cambiar cantidad, quitar, calcular totales.
//   Estas operaciones no tocan localStorage: reciben una lista y devuelven una lista nueva.
// Cada línea es: { idPrenda, talla, cantidad, precioCentavos }.
// Aquí NUNCA se guardan datos personales del cliente (nombre, teléfono, dirección).
// Este archivo solo define funciones; no modifica la página al cargarse.

const CLAVE_CARRITO = "modaLocal.carrito";
const VERSION_CARRITO = 1;

// ---------- Cantidades ----------

// Ajusta una cantidad al rango permitido: de 1 a 10. Vacío, texto o menos de 1 → 1.
function ajustarCantidad(valor) {
  const numero = Math.floor(Number(valor));
  if (!Number.isFinite(numero) || numero < 1) {
    return 1;
  }
  if (numero > TIENDA.cantidadMaximaPorLinea) {
    return TIENDA.cantidadMaximaPorLinea;
  }
  return numero;
}

// ---------- Guardar y leer en el navegador ----------

// Revisa una lista leída del almacenamiento: descarta las líneas sin idPrenda o talla de texto
// y ajusta las cantidades. Devuelve una lista nueva y limpia.
function limpiarLineas(lineas) {
  const limpias = [];
  for (const linea of lineas) {
    if (!linea || typeof linea.idPrenda !== "string" || typeof linea.talla !== "string") {
      continue;
    }
    limpias.push({
      idPrenda: linea.idPrenda,
      talla: linea.talla,
      cantidad: ajustarCantidad(linea.cantidad),
      precioCentavos: linea.precioCentavos
    });
  }
  return limpias;
}

// Lee el carrito guardado. Si no hay, está dañado o el navegador no permite guardar,
// devuelve una lista vacía (la tienda sigue funcionando).
function leerCarrito() {
  try {
    const texto = localStorage.getItem(CLAVE_CARRITO);
    if (!texto) {
      return [];
    }
    const datos = JSON.parse(texto);
    if (!datos || datos.version !== VERSION_CARRITO || !Array.isArray(datos.lineas)) {
      return [];
    }
    return limpiarLineas(datos.lineas);
  } catch (error) {
    return [];
  }
}

// Guarda la lista de líneas en el navegador. Si falla (por ejemplo, sin espacio), no rompe la página.
function guardarCarrito(lineas) {
  const datos = { version: VERSION_CARRITO, lineas: lineas };
  try {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(datos));
  } catch (error) {
    // No se pudo guardar: el carrito seguirá en la página, pero no se conservará al recargar.
  }
}

// ---------- Operaciones sobre la lista (no tocan el almacenamiento) ----------

// Busca la posición de la línea con esa prenda y talla. Devuelve -1 si no está.
function buscarPosicionLinea(lineas, idPrenda, talla) {
  for (let posicion = 0; posicion < lineas.length; posicion++) {
    if (lineas[posicion].idPrenda === idPrenda && lineas[posicion].talla === talla) {
      return posicion;
    }
  }
  return -1;
}

// Copia cada línea, para devolver una lista nueva sin modificar la original.
function copiarLineas(lineas) {
  const copia = [];
  for (const linea of lineas) {
    copia.push(Object.assign({}, linea));
  }
  return copia;
}

// Agrega una prenda en una talla. Si ya estaba esa misma prenda y talla, suma la cantidad
// en esa línea (sin pasar de 10); si no, agrega una línea nueva al final.
function agregarLinea(lineas, prenda, talla, cantidad) {
  const nuevas = copiarLineas(lineas);
  const posicion = buscarPosicionLinea(nuevas, prenda.id, talla);
  if (posicion >= 0) {
    nuevas[posicion].cantidad = ajustarCantidad(nuevas[posicion].cantidad + ajustarCantidad(cantidad));
  } else {
    nuevas.push({
      idPrenda: prenda.id,
      talla: talla,
      cantidad: ajustarCantidad(cantidad),
      precioCentavos: prenda.precioCentavos
    });
  }
  return nuevas;
}

// Cambia la cantidad de una línea (ajustada de 1 a 10).
function cambiarCantidad(lineas, idPrenda, talla, cantidad) {
  const nuevas = copiarLineas(lineas);
  const posicion = buscarPosicionLinea(nuevas, idPrenda, talla);
  if (posicion >= 0) {
    nuevas[posicion].cantidad = ajustarCantidad(cantidad);
  }
  return nuevas;
}

// Quita la línea de esa prenda y talla.
function quitarLinea(lineas, idPrenda, talla) {
  const nuevas = [];
  for (const linea of lineas) {
    if (!(linea.idPrenda === idPrenda && linea.talla === talla)) {
      nuevas.push(Object.assign({}, linea));
    }
  }
  return nuevas;
}

// Subtotal de una línea en centavos: precio × cantidad.
function calcularSubtotal(linea) {
  return linea.precioCentavos * linea.cantidad;
}

// Total del carrito en centavos (solo prendas, sin envío).
function calcularTotal(lineas) {
  let total = 0;
  for (const linea of lineas) {
    total = total + calcularSubtotal(linea);
  }
  return total;
}

// Número total de artículos (suma de cantidades), para el indicador del carrito.
function contarArticulos(lineas) {
  let articulos = 0;
  for (const linea of lineas) {
    articulos = articulos + linea.cantidad;
  }
  return articulos;
}

// Compara el carrito guardado con el catálogo actual:
// - quita las prendas que ya no existen o cuya talla no existe o está agotada;
// - actualiza los precios que cambiaron;
// - corrige o descarta líneas con datos dañados (sin aviso).
// Devuelve { lineas, avisos } con los avisos en español para mostrar a la persona.
function revisarContraCatalogo(lineas, catalogo) {
  const revisadas = [];
  const avisos = [];
  for (const linea of limpiarLineas(lineas)) {
    const prenda = buscarPrendaPorId(catalogo, linea.idPrenda);
    if (!prenda) {
      avisos.push("«" + linea.idPrenda + "» ya no está disponible y se quitó de tu carrito.");
      continue;
    }
    const talla = buscarTalla(prenda, linea.talla);
    if (!talla || !talla.disponible) {
      avisos.push("«" + prenda.nombre + "» en talla " + linea.talla + " se agotó y se quitó de tu carrito.");
      continue;
    }
    const precioValido = Number.isInteger(linea.precioCentavos) && linea.precioCentavos > 0;
    if (precioValido && linea.precioCentavos !== prenda.precioCentavos) {
      const avisoPrecio = "El precio de «" + prenda.nombre + "» cambió a " + formatearPrecio(prenda.precioCentavos) + ".";
      // Si la misma prenda está en dos tallas, el aviso se muestra una sola vez.
      if (!avisos.includes(avisoPrecio)) {
        avisos.push(avisoPrecio);
      }
    }
    // Siempre se usa el precio del catálogo (también corrige precios dañados).
    linea.precioCentavos = prenda.precioCentavos;
    revisadas.push(linea);
  }
  return { lineas: revisadas, avisos: avisos };
}
