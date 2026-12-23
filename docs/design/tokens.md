# Tokens de diseño · Grimorio (Asgoria)

> 001/T1 · Dirección «Grimorio moderno». Fuente de verdad: [`tokens.css`](tokens.css). Contraste medido en [`contraste.html`](contraste.html). Componentes en [`componentes.html`](componentes.html).
> Estado: dirección **aprobada por el humano el 23/12/2026**; todas las decisiones de 001/T1, cerradas (al final).

## Cómo se usa

- `tokens.css` es el **único** fichero con hex, tamaños y breakpoints. `componentes.css` y las maquetas solo usan `var(--…)`. 003/T1 copia `tokens.css` a `apps/web/src/styles/` tal cual y sustituye a `src/styles/tokens.css`, `global.css` y `fonts.css` de la v1.
- **Temas.** Cada color se escribe una vez con `light-dark(CLARO, OSCURO)`:
  - sin `data-theme`, la app sigue a `prefers-color-scheme`;
  - `[data-theme="dark"]` o `[data-theme="light"]` en `<html>` es la elección del usuario y gana al sistema.
  - `light-dark()` lo soportan Chrome 123, Firefox 120 y Safari 17.5: dentro de RNF-08 (últimas dos versiones).
- **Tokens responsivos.** Las media queries viven solo al final de `tokens.css` y cambian tokens (`--show-mobile`, `--shell-columns`, `--font-size-h1`…), no componentes. Así ningún componente lleva un breakpoint suelto.
- **Movimiento.** Solo transiciones de color de 120–180 ms; `prefers-reduced-motion: reduce` las pone a `0ms`.

## Color

Los pares que se usan de verdad (texto sobre fondo, borde de control sobre su superficie, foco) se miden abajo. Los tokens `*-border` de avisos y `--color-border` son decorativos: el significado lo llevan el icono y el texto.

| Custom property | Oscuro | Claro | Uso |
|---|---|---|---|
| `--color-bg` | `#0e1013` | `#f4eee1` | Fondo de página: tinta de noche, pergamino de día |
| `--color-surface` | `#15181d` | `#fffbf3` | Tarjetas, paneles, cabecera, navegación |
| `--color-surface-2` | `#1c2027` | `#ece5d5` | Bloques anidados, cabecera de tabla, deshabilitado |
| `--color-surface-3` | `#262b34` | `#e2d9c5` | Hover y pulsado |
| `--color-input` | `#111418` | `#fffdf8` | Fondo de campos |
| `--color-backdrop` | `rgb(5 6 8 / 78%)` | `rgb(31 27 20 / 55%)` | Velo tras diálogos y palette |
| `--color-border` | `#2c313a` | `#d6ccb6` | Separadores decorativos (sin requisito de contraste) |
| `--color-border-control` | `#77705f` | `#857a66` | Borde de campos, botón secundario y chips (≥ 3:1) |
| `--color-border-strong` | `#a39a86` | `#5e5545` | Borde de control en hover |
| `--color-text` | `#ece5d6` | `#1f1b14` | Texto principal |
| `--color-text-muted` | `#c2baa9` | `#4a4337` | Secundario, meta, cabeceras de tabla |
| `--color-text-subtle` | `#a29a8a` | `#625a4b` | Pistas, eyebrows, placeholder |
| `--color-text-disabled` | `#6b6559` | `#8f8676` | Deshabilitado (exento de AA) |
| `--color-accent` | `#d4ab5c` | `#7d5a12` | Latón: relleno del botón primario, barras y bordes activos |
| `--color-accent-hover` | `#e4c07a` | `#664909` | Primario en hover/pulsado |
| `--color-on-accent` | `#16120a` | `#fffaf0` | Texto sobre latón |
| `--color-accent-text` | `#e2bf78` | `#6e4f0e` | Enlaces, nav activa, títulos h2 de lectura |
| `--color-accent-tint` | `#2b2416` | `#f1e3c1` | Fondo de seleccionado y nav activa |
| `--color-focus` | `#f3d084` | `#7a4a00` | Anillo de foco |
| `--color-mark-bg` | `#5b4a25` | `#f3d98f` | Resaltado de coincidencias |
| `--color-mark-text` | `#fbe8bd` | `#1f1b14` | Texto resaltado |
| `--color-danger` | `#f29685` | `#a3271c` | Error: texto, icono, borde de campo con error |
| `--color-danger-tint` | `#2c1715` | `#fbe6e2` | Fondo de aviso de error |
| `--color-danger-border` | `#8d4a40` | `#c86a5f` | Borde de aviso de error (decorativo) |
| `--color-danger-fill` | `#f08a78` | `#a3271c` | Botón peligro |
| `--color-on-danger` | `#1b0b08` | `#ffffff` | Texto del botón peligro |
| `--color-warning` | `#f2b860` | `#7f4c00` | Aviso: texto, icono («no cuadra») |
| `--color-warning-tint` | `#2b2111` | `#fbeed3` | Fondo de aviso y fila marcada |
| `--color-warning-border` | `#87652c` | `#c4913c` | Borde de aviso (decorativo) |
| `--color-success` | `#93cd8d` | `#2c6631` | Éxito: texto, icono |
| `--color-success-tint` | `#132417` | `#e2f0df` | Fondo de aviso de éxito |
| `--color-success-border` | `#3f6d43` | `#6ea56f` | Borde (decorativo) |
| `--color-info` | `#8bbcf2` | `#1d5794` | Información: texto, icono |
| `--color-info-tint` | `#122030` | `#e1ecf8` | Fondo de aviso informativo |
| `--color-info-border` | `#3c5f86` | `#6d98c9` | Borde (decorativo) |
| `--color-vis-dm` | `#ffffff` | `#ffffff` | Texto del sello «Solo DM» |
| `--color-vis-dm-bg` | `#7b5fd0` | `#5b3aa8` | Relleno del sello «Solo DM» |
| `--color-vis-dm-tint` | `#221b35` | `#ede6fb` | Fondo de la banda «Solo DM» |
| `--color-vis-dm-text` | `#c8b3ff` | `#4f2f9a` | Texto e icono de la banda «Solo DM» |
| `--color-vis-dm-border` | `#6f55b8` | `#8f74d6` | Filo de la banda «Solo DM» |
| `--color-vis-public` | `#8fd5c8` | `#17665d` | Texto, icono y contorno «Pública» |
| `--color-vis-public-tint` | `#0f2528` | `#dff1ee` | Fondo del distintivo y la banda «Pública» |
| `--color-vis-public-border` | `#3d7c73` | `#4d958b` | Contorno «Pública» |
| `--color-layer-base` | `#b6c0cd` | `#434e5c` | Capa base: texto |
| `--color-layer-base-bg` | `#1b2129` | `#e8ecf1` | Capa base: fondo |
| `--color-layer-base-border` | `#6b7584` | `#778596` | Capa base: contorno liso |
| `--color-layer-asgoria` | `#93b4ff` | `#2546a8` | Capa Asgoria: texto (azul glaciar, color propio) |
| `--color-layer-asgoria-bg` | `#16203d` | `#e3e9fb` | Capa Asgoria: fondo |
| `--color-layer-asgoria-border` | `#5677d6` | `#6a86d6` | Capa Asgoria: contorno liso |
| `--color-layer-manual` | `#f1a6d6` | `#8a2468` | Ajuste manual: texto |
| `--color-layer-manual-bg` | `#2c1727` | `#f8e2f0` | Ajuste manual: fondo |
| `--color-layer-manual-border` | `#a0629a` | `#b0598f` | Ajuste manual: contorno discontinuo |
| `--color-discord` | `#4752c4` | `#4752c4` | Botón «Entrar con Discord» (tono hover de la marca: 6.4:1 con blanco; el #5865f2 de la marca da 4.6:1, demasiado justo) |
| `--color-discord-hover` | `#3c45a5` | `#3c45a5` | Hover del botón de Discord |
| `--color-on-discord` | `#ffffff` | `#ffffff` | Texto del botón de Discord |
| `--color-selection` | `rgb(212 171 92 / 32%)` | `rgb(125 90 18 / 25%)` | Selección de texto |

### Marcas del dominio

| Marca | Cómo se ve | Sin color, se distingue por |
|---|---|---|
| Visibilidad **Solo DM** (`.vis--dm`) | Sello relleno violeta, texto blanco | Candado + texto «Solo DM» + forma rellena |
| Visibilidad **Pública** (`.vis--public`) | Contorno verde azulado sobre tinte | Ojo + texto «Pública» + forma de contorno |
| Banda de visibilidad (`.vis-banner--*`) | Filo izquierdo y tinte en la cabecera de la ficha | Frase completa: «Solo DM. Los jugadores no ven esta entrada…» / «Pública. La ve cualquier jugador con sesión.» |
| Capa **Base** (`.layer--base`) | Pizarra, contorno liso | Cubo + «Base» |
| Capa **Asgoria** (`.layer--asgoria`) | Azul glaciar, contorno liso: color propio, distinto del latón de la app y del azul cielo de «info» | Runa ansuz (ᚨ, la de Odín) + «Asgoria» |
| Capa **Ajuste manual** (`.layer--manual`) | Magenta, contorno **discontinuo** | Lápiz + «Ajuste manual» |

El violeta queda reservado a «Solo DM»: no se usa para nada más, así que un DM lo reconoce de un vistazo.

**Dónde se ve cada uno.** En listas y en la palette solo se marca lo **público**: casi todo el Grimorio es `dm` (785 de 786) y un sello en cada fila no diría nada. Las filas sin distintivo llevan «Solo DM» oculto para lectores de pantalla y la cabecera de la lista lo explica («Sin distintivo: solo DM»). En la ficha de una entrada siempre se ve su sello y su banda, sea `dm` o `publico`.

## Contraste medido

**71 pares medidos en dos temas, todos cumplen**, medido en el navegador con `contraste.html` (Chromium, 23/12/2026): pinta cada token en `[data-theme="dark"]` y `[data-theme="light"]`, lee el color calculado y aplica la fórmula de WCAG 2.2. Umbrales: 4.5:1 para texto (también el grande, por margen), 3:1 para bordes de controles, foco y marcas no textuales; lo deshabilitado queda exento (WCAG 1.4.3) y se mide solo como referencia.

Los más bajos de cada tema:

| Tema | Texto (mín. 4.5) | Controles y foco (mín. 3) |
|---|---|---|
| Oscuro | `vis-dm` / `vis-dm-bg` (sello «Solo DM»): **4.78** | `border-control` / `surface-2`: **3.32** |
| Claro | `text-subtle` / `surface-3` (pista en hover): **4.85** | `border-control` / `surface-2`: **3.37** |

| Primer plano | Fondo | Uso | Mín. | Oscuro | Claro |
|---|---|---|--:|--:|--:|
| `text` | `bg` | Texto principal | 4.5:1 | 15.19 | 14.83 |
| `text` | `surface` | Texto principal | 4.5:1 | 14.19 | 16.61 |
| `text` | `surface-2` | Texto principal | 4.5:1 | 13.03 | 13.66 |
| `text` | `surface-3` | Texto en hover | 4.5:1 | 11.33 | 12.22 |
| `text` | `input` | Valor de un campo | 4.5:1 | 14.73 | 16.86 |
| `text-muted` | `bg` | Secundario | 4.5:1 | 9.88 | 8.45 |
| `text-muted` | `surface` | Secundario | 4.5:1 | 9.23 | 9.47 |
| `text-muted` | `surface-2` | Cabecera de tabla | 4.5:1 | 8.47 | 7.79 |
| `text-muted` | `surface-3` | Secundario en hover | 4.5:1 | 7.37 | 6.96 |
| `text-subtle` | `bg` | Pista, eyebrow | 4.5:1 | 6.83 | 5.89 |
| `text-subtle` | `surface` | Pista, eyebrow | 4.5:1 | 6.38 | 6.60 |
| `text-subtle` | `surface-2` | Pista sobre bloque | 4.5:1 | 5.86 | 5.43 |
| `text-subtle` | `surface-3` | Pista en hover | 4.5:1 | 5.09 | 4.85 |
| `text-subtle` | `input` | Placeholder | 4.5:1 | 6.62 | 6.70 |
| `accent-text` | `bg` | Enlace | 4.5:1 | 10.85 | 6.52 |
| `accent-text` | `surface` | Enlace, nav activa | 4.5:1 | 10.13 | 7.30 |
| `accent-text` | `surface-2` | Enlace en bloque | 4.5:1 | 9.30 | 6.00 |
| `accent-text` | `accent-tint` | Nav activa, chip activo | 4.5:1 | 8.75 | 5.92 |
| `text` | `accent-tint` | Fila seleccionada | 4.5:1 | 12.25 | 13.47 |
| `text-muted` | `accent-tint` | Meta en fila seleccionada | 4.5:1 | 7.97 | 7.68 |
| `on-accent` | `accent` | Botón primario | 4.5:1 | 8.69 | 6.04 |
| `on-accent` | `accent-hover` | Botón primario (hover) | 4.5:1 | 10.77 | 8.00 |
| `mark-text` | `mark-bg` | Coincidencia de búsqueda | 4.5:1 | 7.09 | 12.35 |
| `danger` | `danger-tint` | Aviso de error | 4.5:1 | 7.64 | 6.12 |
| `danger` | `surface` | Mensaje de error de campo | 4.5:1 | 8.03 | 7.10 |
| `danger` | `bg` | Mensaje de error de campo | 4.5:1 | 8.60 | 6.34 |
| `text` | `danger-tint` | Cuerpo de aviso de error | 4.5:1 | 13.50 | 14.30 |
| `on-danger` | `danger-fill` | Botón peligro | 4.5:1 | 7.84 | 7.33 |
| `on-danger` | `danger` | Botón peligro (hover) | 4.5:1 | 8.63 | 7.33 |
| `warning` | `warning-tint` | Aviso «no cuadra» | 4.5:1 | 8.88 | 6.22 |
| `warning` | `surface` | Texto de aviso | 4.5:1 | 10.00 | 6.93 |
| `text` | `warning-tint` | Cuerpo de aviso, fila marcada | 4.5:1 | 12.61 | 14.91 |
| `text-muted` | `warning-tint` | Meta en fila marcada | 4.5:1 | 8.20 | 8.50 |
| `success` | `success-tint` | Aviso de éxito | 4.5:1 | 8.79 | 5.82 |
| `success` | `surface` | Texto de éxito | 4.5:1 | 9.62 | 6.67 |
| `text` | `success-tint` | Cuerpo de aviso de éxito | 4.5:1 | 12.96 | 14.50 |
| `info` | `info-tint` | Aviso informativo | 4.5:1 | 8.29 | 6.17 |
| `info` | `surface` | Texto informativo | 4.5:1 | 8.96 | 7.16 |
| `text` | `info-tint` | Cuerpo de aviso informativo | 4.5:1 | 13.13 | 14.33 |
| `vis-dm` | `vis-dm-bg` | Distintivo «Solo DM» | 4.5:1 | 4.78 | 8.03 |
| `vis-dm-text` | `vis-dm-tint` | Banda «Solo DM» | 4.5:1 | 8.89 | 7.85 |
| `vis-public` | `vis-public-tint` | Distintivo y banda «Pública» | 4.5:1 | 9.52 | 5.80 |
| `vis-public` | `surface` | Texto «Pública» | 4.5:1 | 10.61 | 6.57 |
| `layer-base` | `layer-base-bg` | Capa base | 4.5:1 | 8.80 | 7.13 |
| `layer-asgoria` | `layer-asgoria-bg` | Capa Asgoria | 4.5:1 | 7.81 | 6.87 |
| `layer-asgoria` | `surface` | Capa Asgoria sobre tarjeta | 4.5:1 | 8.65 | 8.07 |
| `layer-asgoria` | `surface-3` | Capa Asgoria en fila con hover | 4.5:1 | 6.91 | 5.94 |
| `layer-manual` | `layer-manual-bg` | Capa ajuste manual | 4.5:1 | 8.87 | 6.76 |
| `on-discord` | `discord` | Entrar con Discord | 4.5:1 | 6.42 | 6.42 |
| `on-discord` | `discord-hover` | Entrar con Discord (hover) | 4.5:1 | 8.12 | 8.12 |
| `border-control` | `bg` | Borde de control | 3:1 | 3.87 | 3.65 |
| `border-control` | `surface` | Borde de control | 3:1 | 3.62 | 4.09 |
| `border-control` | `surface-2` | Borde de control | 3:1 | 3.32 | 3.37 |
| `border-control` | `input` | Borde de campo | 3:1 | 3.75 | 4.15 |
| `border-strong` | `surface-3` | Borde en hover | 3:1 | 5.09 | 5.23 |
| `accent` | `surface` | Borde de chip activo, barra de nav | 3:1 | 8.29 | 6.09 |
| `accent` | `accent-tint` | Barra de selección | 3:1 | 7.16 | 4.93 |
| `danger` | `input` | Borde de campo con error | 3:1 | 8.33 | 7.21 |
| `warning` | `surface` | Borde de atributo marcado | 3:1 | 10.00 | 6.93 |
| `vis-dm-bg` | `surface` | Sello «Solo DM» sobre tarjeta | 3:1 | 3.72 | 7.78 |
| `vis-dm-bg` | `bg` | Sello «Solo DM» sobre página | 3:1 | 3.98 | 6.94 |
| `vis-public-border` | `surface` | Contorno «Pública» | 3:1 | 3.67 | 3.40 |
| `layer-base-border` | `surface` | Contorno capa base | 3:1 | 3.82 | 3.65 |
| `layer-asgoria-border` | `surface` | Contorno capa Asgoria | 3:1 | 4.24 | 3.39 |
| `layer-manual-border` | `surface` | Contorno capa manual | 3:1 | 3.99 | 4.36 |
| `focus` | `bg` | Anillo de foco | 3:1 | 12.85 | 6.47 |
| `focus` | `surface` | Anillo de foco | 3:1 | 12.00 | 7.25 |
| `focus` | `surface-2` | Anillo de foco | 3:1 | 11.02 | 5.96 |
| `focus` | `surface-3` | Anillo de foco | 3:1 | 9.59 | 5.33 |
| `focus` | `accent-tint` | Anillo de foco | 3:1 | 10.37 | 5.88 |
| `text-disabled` | `surface-2` | Deshabilitado (exento) | exento | 2.82 | 2.87 |

Si cambia un color, se abre `contraste.html`, se comprueba que el resumen dice «todos cumplen» y se pega aquí su bloque de markdown.

## Tipografía

### Familias

| Token | Familia | Para qué | Por qué |
|---|---|---|---|
| `--font-display` | **Cinzel** (variable, 400–900) | Marca, h1 de página, h2 dentro de un texto de lectura. Nunca párrafos, botones ni tablas. | Mayúsculas romanas: es la seña de la v1 y lo que hace que «se reconozca como Asgoria». Solo en títulos, porque en tamaños pequeños o en frases largas se lee mal. |
| `--font-read` | **Literata** (variable, eje de tamaño óptico, con cursiva) | Texto largo: lore, situaciones, historiales de PJ, notas. Clase `.prose`. | Diseñada para leer en pantalla (Google Play Books): ojo medio alto, buen gris a 18 px de noche, cursiva de verdad y todos los acentos del castellano. Sustituye a Crimson Pro, que tiene el ojo pequeño y en móvil se queda corta. |
| `--font-ui` | **IBM Plex Sans** (variable, 100–700) | Todo lo demás: controles, navegación, tablas, fichas, cifras, meta. | Sans con carácter algo mecánico que casa con el latón y con la v1 (que ya usaba Plex Mono). Cifras tabulares (`tnum`) para que las columnas de la ficha y de las reglas cuadren (`.num`), y buena legibilidad a 14–16 px. |

Carga (**decidido**, 23/12/2026): autoalojadas, solo los subconjuntos **latin** y **latin-ext**, `font-display: swap`. Dependencias aprobadas para `apps/web`: `@fontsource-variable/cinzel`, `@fontsource-variable/literata` y `@fontsource-variable/ibm-plex-sans` (sustituyen a las tres `@fontsource/*` de la v1); las instala 003/T1. Como el CSS de esos paquetes declara todos sus subconjuntos (cirílico, griego, vietnamita…), `apps/web` mantiene su propio `fuentes.css` con los ocho `@font-face` de esta referencia, cada `src` apuntando al fichero del paquete. En esta referencia, `fuentes.css` + `fonts/` (copiadas de los paquetes 5.3.1, OFL 1.1, licencias en `fonts/`).

Peso final (woff2, KB):

| Familia | latin | latin-ext | Total |
|---|--:|--:|--:|
| Cinzel | 25,9 | 14,5 | 40,4 |
| Literata normal | 110,1 | 89,7 | 199,8 |
| Literata cursiva | 113,2 | 91,4 | 204,6 |
| IBM Plex Sans | 45,7 | 31,0 | 76,7 |
| **Total** | **294,9** | **226,6** | **521,5** |

Lo que se descarga de verdad es menos: `unicode-range` hace que latin-ext solo baje si aparece un carácter fuera de latin (el castellano y los nombres del server, como «Hrafnsdóttir» o «Söndergaard», caben en latin), y Literata solo en pantallas con texto de lectura. Una pantalla de interfaz pide 71,6 KB (Cinzel + Plex); una ficha del Grimorio, 181,7 KB (más Literata normal).

### Escala

| Token | rem | px | Uso |
|---|---|---|---|
| `--font-size-xs` | 0.8125 | 13 | Eyebrows en mayúsculas y teclas. Nunca texto corrido. |
| `--font-size-sm` | 0.875 | 14 | Meta, pies, distintivos, cabeceras de tabla |
| `--font-size-md` | 1 | 16 | **Cuerpo de UI**, celdas de tabla, campos (en iOS, < 16 hace zoom al enfocar) |
| `--font-size-lg` | 1.125 | 18 | **Texto de lectura** (serif) en móvil, títulos de tarjeta |
| `--font-size-xl` | 1.3125 | 21 | h3, h2 de lectura |
| `--font-size-2xl` | 1.625 | 26 | h2 en escritorio; h1 en móvil |
| `--font-size-3xl` | 2.125 | 34 | h1 en escritorio |
| `--font-size-4xl` | 2.75 | 44 | Marca en «Entrar» |
| `--font-size-stat` | 1.75 | 28 | Puntuaciones de atributo y PG en la ficha |

Roles responsivos: `--font-size-h1` (26 → 34 desde 64em), `--font-size-h2` (21 → 26) y `--font-size-read` (18 → 19 desde 90em).

| Token | Valor | Uso |
|---|---|---|
| `--line-height-tight` | 1.2 | Títulos |
| `--line-height-ui` | 1.45 | Controles, tablas |
| `--line-height-read` | 1.7 | Lore |
| `--measure-read` | 68ch | Ancho máximo de una línea de lectura |
| `--letter-spacing-display` | 0.04em | Cinzel |
| `--letter-spacing-caps` | 0.08em | Eyebrows en mayúsculas |
| `--font-weight-regular` · `-medium` · `-semibold` · `-bold` | 400 · 500 · 600 · 700 | |

### Reglas de uso

1. **Display (Cinzel)** solo para la marca, el h1 de cada página y los h2 dentro de `.prose`. Un h2 de interfaz («Habilidades», «Novedades») va en sans semibold.
2. **Serif (Literata)** para cualquier texto que se lee de corrido más de dos líneas: cuerpo del Grimorio, historiales, notas. Nunca en controles.
3. **Sans (Plex)** para todo lo que se pulsa, se compara o se cuenta. Toda cifra que va en columna lleva `.num` (cifras tabulares).
4. El cuerpo nunca baja de 16 px en móvil; 13–14 px solo para meta, eyebrows y distintivos.
5. **Secciones de plantilla vacías.** Las secciones que pone la plantilla de un tipo (en un NPC: «Cómo interpretarlo», «Qué sabe», «Ganchos») no se muestran en lectura si no tienen contenido. Solo el editor de entradas las enseña, para rellenarlas.

### Patrones

- **Aviso compacto desplegable** (`.engine-note`, `<details>` nativo): los avisos del motor encima de una ficha son una línea de 44 de alto («1 aviso del motor · Ver»); desplegada, muestra el detalle y las acciones. No empuja la ficha hacia abajo.
- **Tabla que en móvil es lista** (`.list--mobile` + `.table-wrap--desktop`): cuando las celdas son texto (el equipo de la ficha), en móvil cada fila es un elemento de lista (el hueco en eyebrow, el objeto y el efecto debajo) y la tabla aparece desde `--bp-lg`. Las tablas de cifras (habilidades, recetas) siguen siendo tablas densas también en móvil.

## Espaciado

Rejilla de 4 px.

| Token | rem | px |
|---|---|---|
| `--space-0-5` | 0.125 | 2 |
| `--space-1` | 0.25 | 4 |
| `--space-1-5` | 0.375 | 6 |
| `--space-2` | 0.5 | 8 |
| `--space-3` | 0.75 | 12 |
| `--space-4` | 1 | 16 |
| `--space-5` | 1.25 | 20 |
| `--space-6` | 1.5 | 24 |
| `--space-8` | 2 | 32 |
| `--space-10` | 2.5 | 40 |
| `--space-12` | 3 | 48 |
| `--space-16` | 4 | 64 |

`--page-padding`: 16 en móvil, 24 desde 48em, 32 desde 64em. `--main-padding-bottom` deja sitio a la navegación inferior en móvil.

## Radios, bordes y sombras

| Token | Valor | Uso |
|---|---|---|
| `--radius-sm` | 0.25rem (4) | Distintivos, teclas, etiquetas |
| `--radius-md` | 0.5rem (8) | Botones, campos, avisos |
| `--radius-lg` | 0.75rem (12) | Tarjetas, listas, diálogos |
| `--radius-full` | 62.5rem | Chips, avatares, selector de personaje |
| `--border-width` | 0.0625rem (1) | Bordes |
| `--border-width-strong` | 0.125rem (2) | Campo con error |
| `--border-width-accent` | 0.1875rem (3) | Barra de nav activa, filo de avisos y bandas |
| `--focus-ring-width` / `--focus-ring-offset` | 3 / 2 | Anillo de foco: `outline` sólido `--color-focus` en todo `:focus-visible` |
| `--underline-offset` | 0.2em | Enlaces |
| `--shadow-1` | 0 1 2 | Tarjetas |
| `--shadow-2` | 0 4 12 | Popovers, tarjeta de entrada |
| `--shadow-3` | 0 16 48 | Diálogos, palette |

Las sombras también usan `light-dark()`: en oscuro son más densas porque la separación la da sobre todo la superficie.

## Capas (z-index)

| Token | Valor | Qué |
|---|---|---|
| `--z-base` | 0 | Contenido |
| `--z-sticky` | 10 | Barra de secciones de la ficha, cabeceras fijas |
| `--z-nav` | 20 | Cabecera, navegación inferior, lateral |
| `--z-popover` | 30 | Selector de personaje, menú «Más» |
| `--z-overlay` | 40 | Velo |
| `--z-dialog` | 50 | Diálogos, palette |
| `--z-toast` | 60 | Avisos flotantes, enlace «Saltar al contenido» |

## Breakpoints y layout

| Token | Valor | Qué cambia |
|---|---|---|
| — | < 48em | **Móvil (diseño base, 390 px):** cabecera compacta (marca, selector de personaje, buscar, tema) y navegación inferior de 4–5 destinos; la palette ocupa la pantalla entera. |
| `--bp-md` | 48em (768) | Márgenes de 24; la palette pasa a diálogo centrado. |
| `--bp-lg` | 64em (1024) | **Escritorio:** lateral de `--sidebar-width` (16.5rem) en lugar de la navegación inferior; ficha con columna lateral (`--split-columns`); buscador ancho con `Ctrl K` visible; h1 a 34. |
| `--bp-xl` | 90em (1440) | Lectura a 19 px y lateral de 20rem. |

Interruptores: `--show-mobile`, `--show-mobile-inline`, `--show-desktop`, `--show-desktop-inline` (valores de `display`), `--shell-columns`, `--split-columns`, `--palette-offset`, `--palette-radius`, `--palette-height`, `--palette-maxh`.

Medidas: `--header-height` 3.5rem, `--bottom-nav-height` 4rem, `--content-max` 72rem, `--dialog-max` 36rem, `--palette-max` 40rem, `--palette-top` 12vh, `--aside-width` 18rem, `--card-min` 16rem, `--stat-min` 6.5rem.

## Tamaño táctil y densidad

| Token | Valor | Uso |
|---|---|---|
| `--tap-min` | 2.75rem (44) | **Todo lo pulsable**: botones, chips, pestañas, filas de lista, opciones de la palette, enlaces de fila |
| `--control-height` | 2.75rem (44) | Botones y campos |
| `--row-height` | 3.5rem (56) | Fila de lista cómoda (dos líneas) |
| `--row-height-dense` | 2.25rem (36) | Fila de tabla densa (`.table--dense`) que **no** se pulsa entera |
| `--icon-sm` · `--icon-md` · `--icon-lg` | 16 · 20 · 24 | Iconos |
| `--icon-stroke` | 1.75 | Grosor del trazo de los iconos |
| `--avatar-sm` · `--avatar-md` | 32 · 40 | Avatares |

**Variante densa.** La ficha y las tablas de reglas usan `.table--dense`: filas de 36 para leer más de un vistazo. Si una celda tiene algo pulsable, va dentro de `.row-link`, que mantiene 44 de alto, y la fila crece. Nada pulsable baja de 44 × 44.

## Movimiento

| Token | Valor | Con `prefers-reduced-motion: reduce` |
|---|---|---|
| `--duration-fast` | 120ms | 0ms |
| `--duration-base` | 180ms | 0ms |
| `--ease-standard` | cubic-bezier(0.2, 0, 0, 1) | — |

Solo se animan colores de fondo y borde. Sin desplazamientos, rebotes ni parallax.

## Iconos

Trazo propio en `demo.js` (sprite de `<symbol>`, 24 × 24, `currentColor`, trazo `--icon-stroke`), sin dependencias. Sin emojis. Los botones de solo icono llevan `aria-label`; los iconos decorativos, `aria-hidden="true"`. En `apps/web` el sprite pasa a un componente `<Icon name>` (o a un `.svg` servido con el bundle). El logo de Discord solo aparece en su botón.

La marca es un rombo con la runa **ansuz** (ᚨ): la runa de Odín, que encaja con la cosmología nórdica del server (Yggdrasil, Odín, Ginnungagap) y se reutiliza como icono de la capa Asgoria.

## Decisiones

Todas las de 001/T1 están cerradas (23/12/2026). Dirección visual aprobada por el humano, con estos retoques: distintivo de visibilidad solo en lo público en listas y palette, aviso del motor compacto y desplegable, equipo como lista en móvil y secciones de plantilla vacías ocultas en lectura.

| # | Decisión | Resultado |
|---|---|---|
| 1 | Tema por defecto | Sigue al sistema (`prefers-color-scheme`); el usuario puede fijar oscuro o claro con `data-theme`. |
| 2 | Fuentes | Las tres `@fontsource-variable/*`, solo latin y latin-ext (ver «Tipografía»). Se instalan en 003/T1. |
| 3 | «Solo DM» en listas | En listas y palette solo se marca lo público; la ficha siempre lleva su sello. |
| 4 | Color de la capa Asgoria | Azul glaciar propio, distinto del latón de la app; AA medido en los dos temas. |
| 5 | Navegación inferior del DM | Inicio, Grimorio, Personaje, Manuales y «Más» (Oficios, Novedades, Personajes de jugadores). |

## Capturas

`capturas/` no va en git. Se regeneran navegando con Playwright: con `python -m http.server` en `docs/design/`, cada maqueta y `componentes.html` con `?tema=oscuro` y `?tema=claro` a 390 × 844 y 1280 × 800, a página completa y sin barra de scroll, en `capturas/nombre-ancho-tema.png`.
