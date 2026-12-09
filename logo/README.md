# Logo

El logo en vectores, en contornos: no depende de ninguna fuente instalada. El dibujo sale de DM Serif
Display itálica. Si se puede usar el SVG, va el SVG; si no, un PNG de `png/`.

| Archivo | Qué es |
|---|---|
| `lockup.svg` · `lockup-on-light.svg` | El logo principal, ícono y palabra, para fondo oscuro y para fondo claro. |
| `wordmark.svg` | La palabra sola, con `currentColor`: toma el color del texto. |
| `wordmark-white.svg` · `wordmark-black.svg` | La palabra en blanco o en negro, para un `<img>`. |
| `icon.svg` | El ícono, cuadrado y a sangre: cada plataforma le pone su máscara. |
| `icon-small.svg` | El ícono ajustado a la grilla, para 16 a 23 px (el favicon). |
| `icon-profile.svg` | El ícono para una foto de perfil que se recorta en círculo. |
| `favicon.ico` · `apple-touch-icon.png` · `icon-192.png` · `icon-512.png` · `icon-maskable-512.png` · `icon-1024.png` | Los íconos de una web y de las tiendas. |
| `png/` | El lockup y la palabra con fondo transparente (512, 1024 y 2048 de ancho) y el ícono en más tamaños, para Canva, Docs, Slides o una firma de mail. |

## Cómo va

- **Sobre negro o blanco**, nunca sobre una foto movida, un degradé o un color.
- **Mínimos:** el lockup, 26 px de alto; la palabra sola, 19 px; más chico va el ícono, que baja hasta 16 px.
- **Aire alrededor:** medio lado del ícono en cada borde.
- **Un PNG**, del doble del ancho al que se va a ver: el de 1024 alcanza hasta 512 px en pantalla.

## En una web

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon-small.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

Los PNG salen de los SVG con Chrome headless, con el SVG en línea a su ancho; si cambia un SVG, se
exportan todos de nuevo.
