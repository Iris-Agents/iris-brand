# Las fotos

Fondos con grano y luz de color, sin objetos ni personas, generados en Sunra.

| Foto | Archivos | Medida | Dónde va |
|---|---|---|---|
| Iris | `iris.avif` · `iris.jpg` | 1456 × 816 | El fondo claro: el welcome de la app y la landing |
| Grafito | `grafito.avif` · `grafito.jpg` | 1456 × 756 | El fondo oscuro: el welcome de la app y la landing |

- Van en `<picture>`, el AVIF primero y el JPEG de reserva, de fondo de un panel o de una sección entera.
- Encima va la tarjeta de vidrio (`.glass-photo` de `css/glass.css`), no texto suelto.
- El AVIF sale del JPEG: `ffmpeg -i iris.jpg -c:v libsvtav1 -crf 32 -preset 4 -pix_fmt yuv420p10le -frames:v 1 iris.avif`.
