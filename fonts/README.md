# Fuentes

IBM Plex Sans 400, 500 y 600, e IBM Plex Mono 400, en WOFF2 y en los subconjuntos latin y latin-ext. Las
declara `css/fonts.css`; ninguna app las baja de un CDN.

- **De dónde salen:** sin modificar, de `@fontsource/ibm-plex-sans` y `@fontsource/ibm-plex-mono` 5.3.0
  en npm (Google Fonts v23 y v20). Son cortes estáticos con hinting, no la fuente variable de Google.
- **Licencia:** SIL Open Font License 1.1, en `OFL-IBMPlex.txt`.
- **Mientras cargan,** Arial ajustada ocupa el mismo lugar (`IBM Plex Sans Fallback` en `css/fonts.css`):
  `size-adjust` es el ancho medio de Plex sobre el de Arial en un texto en castellano, y los `*-override`,
  las métricas de Plex divididas por ese ajuste. Si cambia la versión de una fuente, se recalculan.
- **Para actualizar:** `npm pack @fontsource/<familia>`, copiar los `files/*-latin-*` y `files/*-latin-ext-*`
  del peso que corresponde y recalcular el fallback.
