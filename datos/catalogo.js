// Datos del catálogo de Moda Local. Este archivo lo edita el dueño de la tienda.
//
// Cómo agregar una prenda: copia un bloque { ... } completo, pégalo al final de la lista
// (separado por una coma) y cambia sus datos.
//   id:             único, en minúsculas, sin espacios ni tildes (se usa en la dirección de la página)
//   categoria:      uno de estos: "camisas", "pantalones", "vestidos", "chaquetas", "zapatos"
//   precioCentavos: precio en centavos de dólar: 2500 = US$ 25,00 ; 3050 = US$ 30,50
//   foto:           deja "" para usar el ícono de la categoría, o escribe la ruta de una foto real,
//                   por ejemplo "img/prendas/camisa-lino-blanca.webp" (ver img/prendas/LEEME.md)
//   tallas:         marca disponible: false en las tallas agotadas

// Categorías fijas de la tienda, en el orden de los botones (después de "Todas").
const CATEGORIAS = [
  { id: "camisas",    nombre: "Camisas",    icono: "img/iconos/camisas.svg" },
  { id: "pantalones", nombre: "Pantalones", icono: "img/iconos/pantalones.svg" },
  { id: "vestidos",   nombre: "Vestidos",   icono: "img/iconos/vestidos.svg" },
  { id: "chaquetas",  nombre: "Chaquetas",  icono: "img/iconos/chaquetas.svg" },
  { id: "zapatos",    nombre: "Zapatos",    icono: "img/iconos/zapatos.svg" }
];

// Prendas a la venta.
const CATALOGO = [
  // ----- Camisas -----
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
  },
  {
    id: "camisa-cuadros-roja",
    nombre: "Camisa de cuadros roja",
    categoria: "camisas",
    precioCentavos: 2200,
    descripcion: "Camisa de franela a cuadros, suave y abrigadora para las noches frescas.",
    foto: "",
    tallas: [
      { nombre: "S", disponible: true },
      { nombre: "M", disponible: true },
      { nombre: "L", disponible: true },
      { nombre: "XL", disponible: true }
    ]
  },
  {
    id: "camisa-mezclilla-celeste",
    nombre: "Camisa de mezclilla celeste",
    categoria: "camisas",
    precioCentavos: 2799,
    descripcion: "Camisa de mezclilla ligera con botones de presión. Combina con todo.",
    foto: "",
    tallas: [
      { nombre: "M", disponible: true },
      { nombre: "L", disponible: true }
    ]
  },
  {
    id: "blusa-algodon-amarilla",
    nombre: "Blusa de algodón amarilla",
    categoria: "camisas",
    precioCentavos: 1850,
    descripcion: "Blusa de algodón con manga corta y cuello redondo. Color alegre para el día.",
    foto: "",
    tallas: [
      { nombre: "XS", disponible: false },
      { nombre: "S", disponible: true },
      { nombre: "M", disponible: true }
    ]
  },

  // ----- Pantalones -----
  {
    id: "pantalon-jean-azul",
    nombre: "Pantalón jean azul",
    categoria: "pantalones",
    precioCentavos: 3050,
    descripcion: "Jean clásico de corte recto, tela resistente y cómoda para todos los días.",
    foto: "",
    tallas: [
      { nombre: "28", disponible: true },
      { nombre: "30", disponible: true },
      { nombre: "32", disponible: true },
      { nombre: "34", disponible: false }
    ]
  },
  {
    id: "jean-negro-ajustado",
    nombre: "Jean negro ajustado",
    categoria: "pantalones",
    precioCentavos: 3200,
    descripcion: "Jean negro elástico de corte ajustado. Se ve bien de día y de noche.",
    foto: "",
    tallas: [
      { nombre: "28", disponible: true },
      { nombre: "30", disponible: true },
      { nombre: "32", disponible: true }
    ]
  },
  {
    id: "pantalon-caqui-chino",
    nombre: "Pantalón chino caqui",
    categoria: "pantalones",
    precioCentavos: 2750,
    descripcion: "Pantalón chino de algodón color caqui, elegante e informal a la vez.",
    foto: "",
    tallas: [
      { nombre: "30", disponible: true },
      { nombre: "32", disponible: true },
      { nombre: "34", disponible: true },
      { nombre: "36", disponible: true }
    ]
  },
  {
    id: "pantalon-lino-beige",
    nombre: "Pantalón de lino beige",
    categoria: "pantalones",
    precioCentavos: 2900,
    descripcion: "Pantalón de lino con cintura elástica, fresco para el calor.",
    foto: "",
    tallas: [
      { nombre: "S", disponible: true },
      { nombre: "M", disponible: false },
      { nombre: "L", disponible: true }
    ]
  },

  // ----- Vestidos -----
  {
    id: "vestido-floral-verano",
    nombre: "Vestido floral de verano",
    categoria: "vestidos",
    precioCentavos: 3500,
    descripcion: "Vestido largo con estampado de flores, tirantes ajustables y tela liviana.",
    foto: "",
    tallas: [
      { nombre: "S", disponible: true },
      { nombre: "M", disponible: true },
      { nombre: "L", disponible: true }
    ]
  },
  {
    id: "vestido-fiesta-rojo",
    nombre: "Vestido de fiesta rojo",
    categoria: "vestidos",
    precioCentavos: 5500,
    descripcion: "Vestido rojo de satén para ocasiones especiales. Por ahora está agotado.",
    foto: "",
    tallas: [
      { nombre: "S", disponible: false },
      { nombre: "M", disponible: false },
      { nombre: "L", disponible: false }
    ]
  },
  {
    id: "vestido-camisero-azul",
    nombre: "Vestido camisero azul",
    categoria: "vestidos",
    precioCentavos: 3900,
    descripcion: "Vestido estilo camisa con cinturón de tela. Cómodo para el trabajo.",
    foto: "",
    tallas: [
      { nombre: "S", disponible: true },
      { nombre: "M", disponible: true }
    ]
  },
  {
    id: "vestido-playero-unico",
    nombre: "Vestido playero de algodón",
    categoria: "vestidos",
    precioCentavos: 2400,
    descripcion: "Vestido corto y holgado, perfecto para la playa. Talla única que se ajusta con lazo.",
    foto: "",
    tallas: [
      { nombre: "Única", disponible: true }
    ]
  },

  // ----- Chaquetas -----
  {
    id: "chaqueta-jean-clasica",
    nombre: "Chaqueta jean clásica",
    categoria: "chaquetas",
    precioCentavos: 4500,
    descripcion: "Chaqueta de mezclilla con bolsillos en el pecho. Nunca pasa de moda.",
    foto: "",
    tallas: [
      { nombre: "S", disponible: true },
      { nombre: "M", disponible: true },
      { nombre: "L", disponible: false }
    ]
  },
  {
    id: "chaqueta-algodon-verde",
    nombre: "Chaqueta de algodón verde",
    categoria: "chaquetas",
    precioCentavos: 3990,
    descripcion: "Chaqueta ligera de algodón con capucha y cierre. Ideal para la temporada de lluvia.",
    foto: "",
    tallas: [
      { nombre: "M", disponible: true },
      { nombre: "L", disponible: true },
      { nombre: "XL", disponible: true }
    ]
  },
  {
    id: "chaqueta-rompevientos",
    nombre: "Chaqueta rompevientos",
    categoria: "chaquetas",
    precioCentavos: 3300,
    descripcion: "Rompevientos impermeable que se dobla en su propio bolsillo. Talla única holgada.",
    foto: "",
    tallas: [
      { nombre: "Única", disponible: true }
    ]
  },
  {
    id: "chaqueta-cuero-negra",
    nombre: "Chaqueta de cuero sintético negra",
    categoria: "chaquetas",
    precioCentavos: 6200,
    descripcion: "Chaqueta estilo motociclista de cuero sintético con cierres metálicos.",
    foto: "",
    tallas: [
      { nombre: "S", disponible: false },
      { nombre: "M", disponible: true },
      { nombre: "L", disponible: true }
    ]
  },

  // ----- Zapatos -----
  {
    id: "zapato-tenis-blanco",
    nombre: "Tenis blancos de lona",
    categoria: "zapatos",
    precioCentavos: 2999,
    descripcion: "Tenis de lona blanca con suela de goma. Cómodos para caminar todo el día.",
    foto: "",
    tallas: [
      { nombre: "37", disponible: true },
      { nombre: "38", disponible: true },
      { nombre: "39", disponible: true },
      { nombre: "40", disponible: false },
      { nombre: "41", disponible: true }
    ]
  },
  {
    id: "zapato-sandalia-cafe",
    nombre: "Sandalias de cuero café",
    categoria: "zapatos",
    precioCentavos: 2100,
    descripcion: "Sandalias de cuero con hebilla ajustable. Frescas y resistentes.",
    foto: "",
    tallas: [
      { nombre: "36", disponible: true },
      { nombre: "37", disponible: true },
      { nombre: "38", disponible: true }
    ]
  },
  {
    id: "zapato-bota-montana",
    nombre: "Botas de montaña",
    categoria: "zapatos",
    precioCentavos: 5800,
    descripcion: "Botas con suela antideslizante y refuerzo en el tobillo, para caminatas.",
    foto: "",
    tallas: [
      { nombre: "39", disponible: true },
      { nombre: "40", disponible: true },
      { nombre: "41", disponible: true },
      { nombre: "42", disponible: true }
    ]
  },
  {
    id: "zapato-mocasin-azul",
    nombre: "Mocasines azul marino",
    categoria: "zapatos",
    precioCentavos: 3600,
    descripcion: "Mocasines de gamuza sintética, elegantes y fáciles de poner.",
    foto: "",
    tallas: [
      { nombre: "40", disponible: true },
      { nombre: "41", disponible: true },
      { nombre: "42", disponible: false }
    ]
  }
];
