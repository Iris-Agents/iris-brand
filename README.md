<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logo/lockup.svg">
  <img src="logo/lockup-on-light.svg" height="40" alt="iris agents">
</picture>

# La marca de Iris

Iris conecta tu cuenta de Mercado Libre, y tu Odoo si lo usás, a ChatGPT o Claude: le preguntás lo que
quieras y le pedís que lo haga.

Esta página es la marca entera: cómo se ve, cómo habla y dónde están los archivos. Lo que no dice queda
a criterio de quien hace la pieza.

<img src="examples/landing.jpg" alt="La landing, iris-agents.com">

## Video

Antes que nada, video con una persona: alguien a cámara contando un caso real, y la pantalla de ChatGPT
o Claude haciéndolo.

## Ilustraciones

Objetos de vidrio esmerilado con luz violeta, azul y durazno sobre fondo oscuro, uno por imagen: el de
lo que se cuenta. Van en todo.

<p>
  <img src="illustrations/price-tag.jpg" width="32%" alt="Una etiqueta de precio">
  <img src="illustrations/box.jpg" width="32%" alt="Una caja">
  <img src="illustrations/chat-bubbles.jpg" width="32%" alt="Dos globos de diálogo">
  <img src="illustrations/return-arrow.jpg" width="32%" alt="Una flecha que vuelve">
  <img src="illustrations/percent.jpg" width="32%" alt="Un signo de porcentaje">
  <img src="illustrations/bar-chart.jpg" width="32%" alt="Tres barras">
</p>

Se hacen en Sunra con Midjourney: se pide el objeto nuevo y se pasa una de éstas como referencia de
estilo. Están en [`illustrations/`](illustrations/); las fotos de fondo, con grano, en
[`photos/`](photos/).

## Posteos

Un caso en texto grande: el titular dice el hecho y dos líneas lo cuentan. La imagen tiene que servir:
el gráfico con los números reales del caso, pintado con una foto de Sunra.

<img src="examples/post-chart.jpg" width="60%" alt="Posteo: Diez días sin facturar, con el gráfico de las facturas por día">

## Logo

<p>
  <img src="logo/icon.svg" height="64" alt="El ícono: la i en un cuadrado">
  &nbsp;&nbsp;&nbsp;
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="logo/wordmark-white.svg">
    <img src="logo/wordmark-black.svg" height="34" alt="El logotipo: iris agents">
  </picture>
</p>

El logo dibuja «iris agents» en minúscula, con la *i* en un cuadrado. Va solo, sobre negro o blanco;
chico, va el ícono solo. En un texto, el nombre se escribe normal: Iris. Los archivos, en
[`logo/`](logo/).

## Color y letra

<img src="examples/color-and-type.png" alt="IBM Plex Sans, el negro, la superficie, el blanco y los tres estados">

Negro y blanco: el color lo traen las imágenes. El verde, el ámbar y el rojo sólo dicen un estado. La
marca es oscura; el claro se usa cuando hace falta.

## Voz

- Dice el hecho: «Tu Mercado Libre entero, desde Claude.» Nada de frases de efecto.
- Seria, directa y de vos. Sin exclamaciones, emojis ni hashtags.
- «Iris» con mayúscula. Mercado Libre se nombra como un hecho («tu cuenta de Mercado Libre»), sin su
  logo y sin sugerir que Iris es de ellos.
- Cuenta lo que Iris hace, no cómo está hecho por dentro.
- La oferta es «Probalo 14 días gratis».

## En una app

```sh
pnpm add github:Iris-Agents/iris-brand
```

```css
@import "iris-brand/fonts.css";
@import "iris-brand/tokens.css";
@import "iris-brand/tailwind.css";
```

```html
<main class="bg-canvas text-fg font-sans">
  <h1 class="text-section">Tu Mercado Libre entero, desde Claude.</h1>
  <p class="text-lede text-fg-secondary">Le preguntás lo que quieras y le pedís que lo haga.</p>
  <a class="bg-action text-on-action rounded-control">Probalo 14 días gratis</a>
</main>
```

Las variables están en [`css/tokens.css`](css/tokens.css) y los nombres de Tailwind, en
[`css/tailwind.css`](css/tailwind.css). El código es MIT. El logo, las ilustraciones y las fotos son de
Iris Agents, y las fuentes tienen su licencia OFL en [`fonts/`](fonts/).
