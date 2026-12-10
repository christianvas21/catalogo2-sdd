# Contrato: datos del catálogo y configuración

Lo que el dueño de la tienda edita a mano. El código solo lee estos archivos; nunca los
modifica. Reglas de cada campo en [data-model.md](../data-model.md).

## `js/config.js`

```js
// Configuración de la tienda: cambia aquí el número de WhatsApp que recibe los pedidos.
const TIENDA = {
  nombre: "Moda Local",
  whatsappNumero: "50378183594",      // código de país + número, solo dígitos (para wa.me)
  whatsappVisible: "+503 7818-3594",  // como se muestra en la página
  cantidadMaximaPorLinea: 10
};
```

## `datos/catalogo.js`

```js
// Categorías fijas de la tienda, en el orden de los botones (después de "Todas").
const CATEGORIAS = [
  { id: "camisas",    nombre: "Camisas",    icono: "img/iconos/camisas.svg" },
  { id: "pantalones", nombre: "Pantalones", icono: "img/iconos/pantalones.svg" },
  { id: "vestidos",   nombre: "Vestidos",   icono: "img/iconos/vestidos.svg" },
  { id: "chaquetas",  nombre: "Chaquetas",  icono: "img/iconos/chaquetas.svg" },
  { id: "zapatos",    nombre: "Zapatos",    icono: "img/iconos/zapatos.svg" }
];

// Prendas a la venta. Precio en centavos: 2500 = US$ 25,00.
// foto: deja "" para usar el ícono de la categoría, o escribe la ruta de una foto real,
//       por ejemplo "img/prendas/camisa-lino-blanca.webp" (ver img/prendas/LEEME.md).
// tallas: marca disponible: false en las tallas agotadas.
const CATALOGO = [
  {
    id: "camisa-lino-blanca",
    nombre: "Camisa de lino blanca",
    categoria: "camisas",
    precioCentavos: 2500,
    descripcion: "Camisa fresca de lino, manga larga, ideal para clima cálido.",
    foto: "",
    tallas: [
      { nombre: "S", disponible: true },
      { nombre: "M", disponible: true },
      { nombre: "L", disponible: false }
    ]
  }
  // ... más prendas
];
```

## Garantías del catálogo de ejemplo

- Al menos 3 prendas por categoría (≈ 20 en total).
- Al menos una prenda con una talla agotada, una prenda completamente agotada, una prenda
  con talla única (`"Única"`), y nombres con tildes (por ejemplo "Pantalón", "Chaqueta de
  algodón") y con "jean" para probar la búsqueda.
- Todas con `foto: ""` (se ven los íconos) hasta que el dueño agregue fotos reales.

## Íconos (`img/iconos/*.svg`)

- Un archivo por categoría, con el `id` de la categoría como nombre.
- SVG propio (sin licencias de terceros), `viewBox="0 0 100 100"`, < 3 KB, fondo de color
  suave distinto por categoría y silueta de la prenda en trazo oscuro.
- Se muestran con `<img src="..." alt="{nombre de la prenda}">`, igual que una foto real, para
  que cambiar a foto no requiera tocar el HTML ni el CSS.
