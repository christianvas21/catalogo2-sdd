# Fotos reales de las prendas

Mientras no haya fotos, cada prenda muestra el ícono de su categoría (carpeta `img/iconos/`).
Cuando tengas la foto de una prenda, guárdala en esta carpeta y enlázala en el catálogo.

## 1. Prepara la foto

- **Formato**: WebP (recomendado) o JPG.
- **Forma**: cuadrada (1:1) o vertical 4:5. Se recorta al centro para llenar el recuadro.
- **Tamaño**: como máximo **800 px de ancho** y **150 KB**. Así carga rápido con datos móviles.
  Puedes reducirla gratis en [squoosh.app](https://squoosh.app) (elige WebP, calidad 75).
- **Nombre del archivo**: en minúsculas, sin espacios, sin tildes ni "ñ". Lo más fácil es usar
  el mismo `id` de la prenda: `camisa-lino-blanca.webp`.

## 2. Guárdala aquí

```text
img/prendas/camisa-lino-blanca.webp
```

## 3. Enlázala en `datos/catalogo.js`

Busca la prenda y cambia su campo `foto`:

```js
foto: "img/prendas/camisa-lino-blanca.webp",
```

La ruta empieza con `img/` (sin `/` al inicio), para que funcione en tu computadora y en
GitHub Pages.

## 4. Revisa

Recarga la tienda: la tarjeta del catálogo y el detalle muestran la foto. Si la ruta está mal
escrita o la foto no existe, la tienda vuelve a mostrar el ícono de la categoría: revisa el
nombre del archivo (mayúsculas, extensión `.webp` o `.jpg`).
