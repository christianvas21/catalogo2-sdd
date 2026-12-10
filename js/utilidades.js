// Funciones de ayuda que usan todas las páginas: formato de precios, búsqueda sin tildes,
// texto seguro para el HTML y lectura de la dirección de la página.
// Este archivo solo define funciones; no modifica la página al cargarse.

// Formato de números en español con dos decimales: 25 → "25,00".
const FORMATO_NUMERO_ES = new Intl.NumberFormat("es-ES", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

// Convierte un precio en centavos al texto que ve la persona: 2500 → "US$ 25,00".
function formatearPrecio(centavos) {
  return "US$ " + FORMATO_NUMERO_ES.format(centavos / 100);
}

// Prepara un texto para comparar en la búsqueda: sin tildes, en minúsculas y sin espacios
// al inicio ni al final. "  Pantalón " → "pantalon".
function normalizarTexto(texto) {
  const sinTildes = String(texto).normalize("NFD").replace(/[̀-ͯ]/g, "");
  return sinTildes.toLowerCase().trim();
}

// Cambia los caracteres especiales del HTML para mostrar un texto sin riesgo dentro de la página.
function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Lee un valor de la dirección de la página. En "prenda.html?id=camisa", leerParametroUrl("id")
// devuelve "camisa". Si no existe, devuelve "".
function leerParametroUrl(nombre) {
  const parametros = new URLSearchParams(window.location.search);
  return parametros.get(nombre) || "";
}
