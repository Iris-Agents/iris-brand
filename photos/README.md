# Las fotos

Las fotos de fondo de la marca: texturas con grano y luz de color, sin objetos ni personas. Son una
familia: la misma paleta y el mismo tema en todos lados, y cada lugar con su foto.

| Foto | Archivos | Medida | Dónde va hoy |
|---|---|---|---|
| Iris | `iris.avif` · `iris.jpg` | 1456 × 816 | El modo claro: el welcome de la app y la landing |
| Grafito | `grafito.avif` · `grafito.jpg` | 1456 × 756 | El modo oscuro: el welcome de la app y la landing |

- **De dónde salen.** Las generó Sunra para la landing nueva (25 y 27/11/2026). El JPEG es el
  original, sin recodificar; el AVIF sale de él con `ffmpeg` y SVT-AV1:
  `ffmpeg -i iris.jpg -c:v libsvtav1 -crf 32 -preset 4 -pix_fmt yuv420p10le -frames:v 1 iris.avif`.
  Con CRF 32 el grano se ve igual que en el original y pesa la mitad.
- **Cómo se usan.** En `<picture>`, el AVIF primero y el JPEG de reserva, con `object-fit: cover`.
  La foto es de fondo de un panel o de una sección entera, nunca detrás de uno solo de varios pares:
  dos planes iguales llevan el mismo tratamiento.
- **Qué va encima.** Sólo el vidrio de la foto (`.glass-photo`, capítulo 06, 6.8), con un dato real.
  Texto suelto sobre la foto, no.
- **El violeta** que traen es de la foto: en la interfaz sigue prohibido (capítulo 04, 4.8).
- **Una foto nueva** entra con sus dos formatos, su fila en esta tabla y su lugar. No pide medir el
  contraste: el vidrio pasa con el peor fondo detrás.
- **La licencia MIT no las cubre:** son de Iris Agents, como el logo.
