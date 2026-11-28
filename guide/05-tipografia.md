# 05 · Tipografía

**Tres familias, dos pesos.** Cada familia tiene un solo trabajo y no hay ninguna otra, ni siquiera
de reserva. Las piezas de redes y la landing suman 600 y 700 (capítulo 15, 15.6).

## 5.1 Las tres familias

| Familia | Token | Trabajo | Pesos |
|---|---|---|---|
| **DM Serif Display itálica** | `font.family.signature` | La firma: el logotipo, la i del ícono y la segunda línea de un titular de dos líneas. Nada más. | 400, el único que tiene. |
| **IBM Plex Sans** | `font.family.sans` | Todo lo que se lee y se opera: titulares, cuerpo, interfaz, botones, etiquetas, cifras. | 400 para leer, 500 para titulares, títulos, etiquetas y botones. No hay tercer peso, salvo 600 y 700 en las piezas de redes y la landing (capítulo 15, 15.6). |
| **IBM Plex Mono** | `font.family.mono` | Sólo datos: ids, horas, nombres de tools, payloads, atajos de teclado. | 400. |

Los pesos son `font.weight.regular` (400) y `font.weight.medium` (500). El bold que grita no existe.

Las tres tienen licencia SIL OFL 1.1. Vienen de Google Fonts y de sus repos oficiales
(`googlefonts/dm-fonts` e `IBM/plex`), y viven autoalojadas en `fonts/` con su licencia al lado,
también Plex Sans 600 y 700 para las piezas de redes y la landing.

## 5.2 La regla de la firma

DM Serif Display itálica va en estos tres lugares y en ninguno más. La firma se reconoce porque
escasea.

| Uso | Dónde | Cómo |
|---|---|---|
| El logotipo | Header, footer, OG, firma de mail, el lockup | Dibujo vectorial (`wordmark.svg`), desde 20 px de cuerpo. |
| La i del ícono | Favicon, foto de perfil, ícono de app, conector de Claude | Dibujo vectorial (`icon.svg`), desde 16 px con el master chico. |
| La segunda línea de un titular de dos líneas | Hero y OG (64 px), secciones y banner (40 px) | Texto, 400 itálica, del mismo tamaño que la primera línea (en las piezas de redes, un poco más grande: 5.3), desde 32 px, en la frase (5.3). |
| **Nada más** | — | Ni una palabra suelta adentro de una línea sans, ni un titular de una sola línea, ni un estado vacío, ni números, ni botones, ni eyebrows, ni cuerpo, ni interfaz. |

- **Por qué tan poco:** tiene un solo peso y no trae cifras tabulares, así que no sirve para datos
  ni para operar. Y la itálica pierde su efecto si aparece en todos lados.
- **Se carga como una familia propia con una sola cara**, «DM Serif Display Italic»: la itálica 400,
  en dos archivos (latin y latin-ext). Como la única cara es la itálica, no puede salir recta aunque
  algo fuerce `font-style: normal`. Para que nadie le invente un bold, la app pone
  `html { font-synthesis: none; }` (capítulo 14, 14.2): `fonts.css` sólo declara caras y no puede
  ponerlo.
- **Afuera se llama distinto.** «DM Serif Display Italic» existe sólo donde se carga `fonts.css`. En
  Google Fonts, en las piezas de redes y en cualquier pieza que no carga `fonts.css`, la familia es
  «DM Serif Display» y la itálica sale de `font-style: italic` (`family=DM+Serif+Display:ital@1`).
  Por eso la pila de `font.family.signature` trae los dos nombres: «DM Serif Display Italic», «DM
  Serif Display», «DM Serif Display Italic Fallback», serif. Se escribe entera, siempre con
  `font-style: italic` y `font-synthesis: none`.
- El test frena la firma por debajo de 32 px, fuera del peso 400 o fuera de sus usos.

## 5.3 El titular de dos líneas

| | Línea 1 | Línea 2 |
|---|---|---|
| Familia | IBM Plex Sans 500 | La firma, 400 itálica |
| Color | `text.primary` | La frase: `signature.phrase`, el petróleo, sin bloque detrás. En lo que te toca, `text.primary` |
| Tamaño | El mismo en las dos; en las piezas de redes, la frase un poco más grande | El mismo en las dos; en las piezas de redes, la frase un poco más grande |
| Interlineado | El de su estilo | El de su estilo |

- **El corte lo decide el copy:** la firma entra donde la frase se vuelve personal.
- La línea 2 no lleva números y termina en punto.
- Se compone con `text-wrap: balance`.
- Un titular de una sola línea va entero en Plex Sans.

> **Agentes expertos**\
> *a cargo de tu e-commerce.*
>
> **Lo que aprendió una vez**\
> *le sirve para siempre.*

Hay dos pares, sin tipografía fluida: `headline.hero` (64/1,05) para el hero y las OG, y
`headline.section` (40/1,1) para secciones y el banner. Abajo de 600 px de ancho
(`layout.breakpoint.narrow`) el hero usa el par de sección, y en un teléfono de 390 px ocupa de 3 a
4 líneas.

### La frase

La segunda línea no va en gris: el gris, en lugar de remarcar, apagaba. Va en color, en la firma y
sin nada detrás: `signature.phrase`, el petróleo de la marca (#B9D3D8 en oscuro, #0B4A57 en
claro; 9,64:1 y 8,12:1 en el peor fondo). En una pantalla o pieza de lo que te toca (capítulo 04,
4.9) va en `text.primary`: el ámbar no se usa para letra.

- **Lo remarca la letra**, la itálica y su color: sin bloque, sin subrayado, sin resaltado.
- **Nunca va sola.** Es la segunda línea de un titular, y arriba lleva su primera línea en la sans.
  Una pieza no remata con la frase suelta, tampoco una story: así la itálica sigue siendo escasa.
- **En las piezas de redes va un poco más grande que la primera línea:** 84 px contra 78 en una
  pieza de 1080 (capítulo 15, 15.6). Es compensación óptica: la itálica de DM Serif tiene el ojo
  más chico que la Plex 600 y, al mismo cuerpo, se ve menor.
- **En LinkedIn**, el banner del perfil y la portada de la página son la marca y llevan la frase en
  la itálica, como todo lo demás. Sólo los posts de LinkedIn van sin cursiva: ahí la frase va en
  Plex Sans 500 y en `signature.phrase`.
- **El botón principal va lleno**, como en toda la app (capítulo 06, 6.5): sin bloque a la vista, no
  compite con nada.
- Con Tailwind: `font-signature italic text-signature-phrase`.

```html
<h1 class="text-hero">
  Agentes expertos
  <span class="block text-hero-signature font-signature italic text-signature-phrase">a cargo de tu e-commerce.</span>
</h1>
```

### El sello, de salida

Hasta octubre de 2026 la segunda línea iba en un sello, un bloque de esquinas rectas detrás de la
firma: de tinta en la app (`.signature-seal`) y petróleo en marketing (`.signature-seal-marketing`,
y el `.sello` de las plantillas de redes). **No va en nada nuevo**, y las piezas de este repo ya no
lo llevan. Queda, con su receta de `css/signature.css`, sólo en el titular de la landing y sus OG
hasta que se rehagan, y entonces se borra sin alias ni período de gracia (capítulo 04, 4.9).
Mientras esté a la vista, el botón principal de esa pantalla va con borde.

## 5.4 La escala

Trece estilos, los de la pantalla: la app, la landing y los documentos. El tracking se calcula una vez
con la regla de su familia y vive en cada estilo, en px.

**Una pieza de redes de 1080 px no usa esta escala.** Se ve a un tercio de su tamaño, así que elige
sus propios tamaños, con las mismas tres familias y con 600 y 700 además de los dos pesos (capítulo
15, 15.6), sin bajar de los mínimos de `pieces/redes/_base/formatos.json` y con el tracking por
tamaño de `pieces/redes/plantillas.md`.

| Token | Para qué | Familia | Tamaño / interlineado | Peso | Tracking |
|---|---|---|---|---|---|
| `headline.hero.first` | Primera línea del hero y de la OG | sans | 64 / 1,05 | 500 | −0,02em (−1,28 px) |
| `headline.hero.second` | Segunda línea del hero y de la OG | firma | 64 / 1,05 | 400 | −0,01em (−0,64 px) |
| `headline.section.first` | Primera línea de una sección y del banner; el hero en pantallas angostas | sans | 40 / 1,1 | 500 | −0,015em (−0,6 px) |
| `headline.section.second` | Segunda línea del mismo titular | firma | 40 / 1,1 | 400 | −0,01em (−0,4 px) |
| `heading` | El título de una pantalla de paso en la app (el welcome, el login, el permiso de un asistente), con su frase en `copy.body` | sans | 32 / 1,2 | 500 | −0,015em (−0,48 px) |
| `title` | Título de una entidad en la app; título de card en la landing | sans | 18 / 1,35 | 500 | −0,01em (−0,18 px) |
| `copy.lede` | La bajada del hero, hasta 60 caracteres por línea | sans | 18 / 1,55 | 400 | −0,01em (−0,18 px) |
| `copy.body` | Cuerpo de la landing, de los documentos y de los legales, hasta 66 | sans | 16 / 1,6 | 400 | −0,01em (−0,16 px) |
| `copy.reading` | El hilo del agente, las skills y la memoria, hasta 72, en `text.primary` y sin globo | sans | 15 / 1,65 | 400 | −0,01em (−0,15 px) |
| `copy.ui` | La base densa de la app | sans | 13 / 1,5 | 400 | −0,01em (−0,13 px) |
| `label` | Botón, nav, título de fila, píldora | sans | 13 / 1,4 | 500 | −0,01em (−0,13 px) |
| `eyebrow` | Antetítulo, en MAYÚSCULAS y `text.tertiary` | sans | 12 / 1,4 | 500 | +0,08em (0,96 px) |
| `mono` | Horas, ids, la línea «tool · estado», payloads | mono | 12 / 1,5 | 400 | 0 |

El largo de línea está en `layout.measure.lede` (60), `layout.measure.prose` (66) y
`layout.measure.reading` (72), en caracteres.

**La regla del tracking**, que el test verifica estilo por estilo:

| Familia y tamaño | Tracking |
|---|---|
| Plex Sans de 13 a 24 px | −0,01em |
| Plex Sans de 25 a 40 px | −0,015em |
| Plex Sans a 64 px | −0,02em |
| Plex Sans a 12 px | 0, salvo el eyebrow |
| Eyebrow | +0,08em |
| La firma, a cualquier tamaño | −0,01em |
| Plex Mono | 0 |

## 5.5 El eyebrow

- Plex Sans 500 de 12 px, en mayúsculas, con +0,08em, en `text.tertiary`.
- Sans y no mono: la mono en mayúsculas se lee como una terminal.
- En el HTML se escribe en minúscula normal («Hoy en tu cuenta») y el CSS lo pasa a mayúsculas.
- Nunca lleva «Iris»: saldría «IRIS».
- Los encabezados de una tabla usan el mismo estilo.
- **En una pieza de redes**, el eyebrow de arriba de todo es la línea de contexto: va en una pill y
  en `text.primary`, no en `text.tertiary` (capítulo 15, 15.6).

## 5.6 Números

- **Van en la sans.** Las cifras de Plex ya son tabulares (los diez dígitos miden lo mismo), así que
  una columna se alinea sin activar nada. Las numéricas se alinean a la derecha.
- **Los ids y las horas van en mono:** «id 4418», «10:40».
- **La firma nunca lleva números.**
- **El separador decimal sigue al idioma:** coma en castellano y portugués («0,29»), punto en inglés.
- **Un cambio se escribe antes y después, con una flecha en el medio:** «3 → 43». La flecha se ve
  como una letra más: del color, del peso y del cuerpo del texto que la rodea, con el trazo de Plex
  y un espacio de cada lado. Vale para toda flecha de una pieza, también la de «deslizá →». Nunca
  una flecha de otra fuente, un emoji, «->» ni «>». Si la fuente cargada no la trae, el navegador
  la toma de la del sistema sin avisar, y eso ya es una pieza que cayó a otra fuente (5.8). Cómo se
  dibuja en una pieza: `pieces/redes/plantillas.md`.

## 5.7 Links en texto corrido

- Del mismo color que el texto que los rodea: el link no cambia de color.
- Subrayado de 1 px en `link.underline` (#717171 en oscuro, #848484 en claro), a 3 px de distancia
  (`link.underline-offset`).
- En hover, el subrayado pasa a `text.primary`.
- La prohibición de rayas y subrayados es del logotipo, no de los links.

## 5.8 Carga

- WOFF2 autoalojado en `fonts/`, recortado a latin y latin-ext con `unicode-range`. Latin cubre
  castellano y portugués.
- Los `@font-face` viven en `css/fonts.css`, con `font-display: swap` y fallbacks con métricas
  ajustadas (Georgia Italic para la firma, Arial para la sans) para que la página no salte cuando
  llega la fuente.
- Se precargan sólo los dos archivos del hero: Plex Sans 500 y la firma.
- Una pieza que se renderiza sin las fuentes (cae a Georgia o a la del sistema) no se entrega,
  tampoco si es un solo carácter que la fuente no trae, como la flecha (5.6).

## 5.9 Prohibido

- Un tercer peso (600 o 700) o un bold falso. Un titular va en 500. Las piezas de redes y la landing
  son la única excepción (capítulo 15, 15.6).
- La firma recta (DM Serif Display regular), la firma fuera de sus tres usos o por debajo de 32 px
  como texto.
- La segunda línea del titular en gris, con un bloque o un resaltado detrás, o en ámbar; la frase
  sola, sin su primera línea; un sello en algo nuevo (capítulo 04, 4.9).
- Plex Sans en itálica: no se carga y el navegador la falsearía. La única itálica es la firma.
- La mono en eyebrows, etiquetas, botones o palabras («en curso» y «hoy» van en sans).
- Un texto de menos de 12 px; en una pieza de redes, de menos de su mínimo (5.4).
- Mayúsculas sostenidas fuera del eyebrow.
- Un tracking distinto del de su estilo (en una pieza de redes, del de su tamaño), o tipografía
  fluida.
- Cualquier familia fuera de las tres: ni Playfair, ni Inter, ni la del sistema como elección.
