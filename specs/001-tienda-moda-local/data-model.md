# Data Model: Tienda en línea Moda Local

Fase 1. Entidades tomadas de la especificación (*Key Entities*). Todo vive en el navegador:
el catálogo y la configuración en archivos JS del proyecto; el carrito en `localStorage`; los
datos de entrega solo en memoria. Los formatos exactos están en [contracts/](./contracts/).

## Tienda (configuración)

Archivo: `js/config.js` → constante `TIENDA`. Ver [datos-catalogo.md](./contracts/datos-catalogo.md).

| Campo | Tipo | Regla |
|-------|------|-------|
| `nombre` | texto | `"Moda Local"` |
| `whatsappNumero` | texto | Solo dígitos con código de país, sin `+` ni espacios: `"50378183594"` (lo usa `wa.me`) |
| `whatsappVisible` | texto | Para mostrar: `"+503 7818-3594"` |
| `cantidadMaximaPorLinea` | entero | `10` |

## Categoría

Lista fija (constante `CATEGORIAS` en `datos/catalogo.js`), en este orden de botones:

| `id` | `nombre` (visible) | Ícono |
|------|--------------------|-------|
| `camisas` | Camisas | `img/iconos/camisas.svg` |
| `pantalones` | Pantalones | `img/iconos/pantalones.svg` |
| `vestidos` | Vestidos | `img/iconos/vestidos.svg` |
| `chaquetas` | Chaquetas | `img/iconos/chaquetas.svg` |
| `zapatos` | Zapatos | `img/iconos/zapatos.svg` |

"Todas" no es una categoría: es el valor de filtro `"todas"` (activo por defecto).

## Prenda

Archivo: `datos/catalogo.js` → arreglo `CATALOGO`.

| Campo | Tipo | Regla |
|-------|------|-------|
| `id` | texto | Único; minúsculas, dígitos y guiones (`"camisa-lino-blanca"`). Se usa en `prenda.html?id=` |
| `nombre` | texto | No vacío. Es el texto donde se busca |
| `categoria` | texto | Uno de los `id` de `CATEGORIAS` |
| `precioCentavos` | entero | > 0. `2500` = US$ 25,00 |
| `descripcion` | texto | No vacío |
| `foto` | texto | `""` → se usa el ícono de la categoría; o ruta relativa a una foto real en `img/prendas/` |
| `tallas` | lista de Talla | Al menos una |

**Talla** (dentro de `tallas`):

| Campo | Tipo | Regla |
|-------|------|-------|
| `nombre` | texto | No vacío y único dentro de la prenda (`"S"`, `"M"`, `"38"`, `"Única"`) |
| `disponible` | booleano | `false` = agotada (se ve tachada y no se puede elegir) |

**Valores derivados** (se calculan, no se guardan):

- `estaAgotada(prenda)` = ninguna talla tiene `disponible: true` → etiqueta "Agotado" y botón
  "Agregar al carrito" desactivado (FR-008a).
- `rutaImagen(prenda)` = `prenda.foto` si no está vacío; si no, el ícono de su categoría.
- `nombreNormalizado` = `normalizarTexto(nombre)` para la búsqueda (FR-004).

**Filtro del catálogo** (estado de `index.html`, no se guarda):

| Campo | Valor inicial | Regla |
|-------|---------------|-------|
| `categoriaActiva` | `"todas"` | `"todas"` o un `id` de categoría |
| `textoBusqueda` | `""` | Se normaliza; solo espacios = vacío |

Una prenda se muestra si (`categoriaActiva` es `"todas"` o coincide) **y**
(`textoBusqueda` vacío o `nombreNormalizado` lo contiene) — FR-005, FR-006.

## Línea del carrito

| Campo | Tipo | Regla |
|-------|------|-------|
| `idPrenda` | texto | Debe existir en `CATALOGO` |
| `talla` | texto | Debe ser una talla de esa prenda con `disponible: true` |
| `cantidad` | entero | 1 a 10. Valores menores a 1, no numéricos o vacíos → 1; mayores a 10 → 10 |
| `precioCentavos` | entero | Precio de la prenda en el momento de agregarla; se compara con el catálogo para detectar cambios |

- **Identidad**: la pareja (`idPrenda`, `talla`). Agregar una pareja que ya existe suma la
  cantidad en esa línea (sin pasar de 10); otra talla crea otra línea (FR-010).
- **Derivado**: `subtotalCentavos = precioCentavos × cantidad`.

## Carrito

Guardado en `localStorage`, clave `modaLocal.carrito`. Formato en
[carrito-localstorage.md](./contracts/carrito-localstorage.md).

| Campo | Tipo | Regla |
|-------|------|-------|
| `version` | entero | `1` |
| `lineas` | lista de Línea del carrito | Puede estar vacía; en el orden en que se agregaron |

**Derivados**: `totalCentavos` = suma de subtotales (solo prendas, sin envío — FR-012);
`totalArticulos` = suma de cantidades (indicador del carrito — FR-011).

**Revisión contra el catálogo** (al abrir `carrito.html` y `finalizar.html`):

| Situación de la línea guardada | Acción | Aviso a la persona |
|--------------------------------|--------|--------------------|
| La prenda ya no existe | Se quita | "«{nombre o id}» ya no está disponible y se quitó de tu carrito." |
| La talla ya no existe o está agotada | Se quita | "«{nombre}» en talla {talla} se agotó y se quitó de tu carrito." |
| `precioCentavos` distinto al del catálogo | Se actualiza al precio del catálogo | "El precio de «{nombre}» cambió a {precio}." |
| Datos dañados (cantidad inválida, campos faltantes) | Se corrige la cantidad o se descarta la línea | — |

### Estados del carrito

```text
            agregar línea                 quitar última línea / vaciar
  [Vacío] ─────────────────▶ [Con prendas] ─────────────────────────────▶ [Vacío]
     │                          │    ▲
     │ finalizar: bloqueado     │    │ cambiar cantidad / agregar / quitar (quedan líneas)
     │ (FR-016)                 └────┘
     ▼                          │ finalizar compra (datos válidos)
  invita a volver               ▼
  al catálogo            [Pedido abierto en WhatsApp]
                                │  el carrito NO se vacía solo (FR-019)
                                ├── "Vaciar carrito" ───────▶ [Vacío]
                                └── volver sin vaciar ──────▶ [Con prendas]
```

## Datos de entrega

Solo en memoria mientras se arma el mensaje; **nunca** se guardan en `localStorage`,
`sessionStorage`, cookies ni se envían a otro lugar que no sea el mensaje de WhatsApp (FR-020).

| Campo | Obligatorio | Regla de validación | Mensaje de error |
|-------|-------------|---------------------|------------------|
| `nombre` | Sí | No vacío tras quitar espacios | "Escribe tu nombre." |
| `telefono` | Sí | Solo dígitos, espacios, guiones y un `+` al inicio; entre 7 y 15 dígitos | "Escribe un teléfono válido: solo números (puedes usar espacios, guiones y + al inicio), de 7 a 15 dígitos." |
| `direccion` | Sí | No vacío tras quitar espacios | "Escribe tu dirección de entrega." |
| `ciudadBarrio` | Sí | No vacío tras quitar espacios | "Escribe tu ciudad o barrio." |
| `referencias` | No | Texto libre | — |

Los valores se envían tal como los escribió la persona (solo se quitan espacios al inicio y al
final), conservando tildes y "ñ".

## Pedido (mensaje)

Texto armado por `armarMensajePedido(lineas, catalogo, datosEntrega)` (en `js/pedido.js`) a partir del Carrito revisado y los
Datos de entrega. No se guarda. Plantilla y reglas en
[mensaje-whatsapp.md](./contracts/mensaje-whatsapp.md).
