# Contrato: carrito guardado en `localStorage`

## Clave y formato

- **Clave**: `modaLocal.carrito`
- **Valor**: texto JSON

```json
{
  "version": 1,
  "lineas": [
    { "idPrenda": "camisa-lino-blanca", "talla": "M", "cantidad": 2, "precioCentavos": 2500 },
    { "idPrenda": "camisa-lino-blanca", "talla": "L", "cantidad": 1, "precioCentavos": 2500 }
  ]
}
```

## Qué NO se guarda

Nombre, teléfono, dirección, ciudad o barrio ni referencias del cliente (FR-020). Ninguna otra
clave de `localStorage`, `sessionStorage` ni cookies es usada por la tienda.

## Reglas de lectura

| Situación | Resultado |
|-----------|-----------|
| La clave no existe | Carrito vacío `{ version: 1, lineas: [] }` |
| JSON inválido, `version` distinta de 1 o `lineas` no es lista | Carrito vacío (se sobrescribe al siguiente guardado) |
| `localStorage` no disponible o lanza error | Carrito vacío en memoria; la tienda sigue funcionando (no se conserva al recargar) |
| Línea con `cantidad` fuera de 1–10 o no entera | Se ajusta al rango (mínimo 1, máximo 10) |
| Línea sin `idPrenda` o `talla` de tipo texto | Se descarta |

Después de leer, en `carrito.html` y `finalizar.html` se aplica la *revisión contra el
catálogo* descrita en [data-model.md](../data-model.md#carrito).

## Reglas de escritura

- Se guarda el carrito completo cada vez que cambia (agregar, cambiar cantidad, quitar,
  vaciar). Vaciar guarda `{ "version": 1, "lineas": [] }`.
- Los errores al guardar (por ejemplo, almacenamiento lleno) se atrapan con `try/catch` y no
  rompen la página.

## Funciones de `js/carrito.js` (interfaz para las páginas)

Las operaciones sobre la lista son puras (reciben líneas y devuelven líneas nuevas) para poder
comprobarlas en `pruebas.html` sin tocar `localStorage`.

| Función | Hace |
|---------|------|
| `leerCarrito()` → lineas | Lee y limpia según las reglas de lectura |
| `guardarCarrito(lineas)` | Escribe el formato de arriba |
| `agregarLinea(lineas, prenda, talla, cantidad)` → lineas | Suma en la misma pareja prenda+talla o agrega una línea nueva; tope 10 |
| `cambiarCantidad(lineas, idPrenda, talla, cantidad)` → lineas | Ajusta a 1–10 |
| `quitarLinea(lineas, idPrenda, talla)` → lineas | Elimina la línea |
| `revisarContraCatalogo(lineas, catalogo)` → { lineas, avisos } | Quita/actualiza según el catálogo y devuelve los avisos en español |
| `calcularSubtotal(linea)` / `calcularTotal(lineas)` → centavos | Precio × cantidad / suma |
| `contarArticulos(lineas)` → entero | Suma de cantidades |

## Sincronización entre pestañas

`js/encabezado.js` escucha el evento `storage` de `window` y, si cambia `modaLocal.carrito`,
actualiza el indicador del carrito.
