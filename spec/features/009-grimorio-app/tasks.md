# 009 · Grimorio en la app · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 009`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [ ] | T1 | Datos del cliente y listas del Grimorio | 008/T3 | Sí |
| [ ] | T2 | Fichas del Grimorio | T1 | Sí |
| [ ] | T3 | Creador | T2, 001/T2 | Sí |
| [ ] | T4 | Buscador, fijados, recientes e inicio; fuera `apps/legacy` | T3, 006/T1 | Sí |
| [ ] | T5 | Editor de entradas | T4 | Sí |
| [ ] | T6 | Wikilinks con autocompletado y aviso al publicar | T5 | Sí |

---

## T1 · Datos del cliente y listas del Grimorio

**Objetivo:** las listas del Grimorio, con sus filtros, leyendo de PocketBase con la sesión del usuario (HU-D01).

- `apps/web/src/data/`: cliente del SDK, sesión, lista de entradas (metadatos), entrada con cuerpo y caché (`spec/constitution/tech-stack.md` (Lectura)).
- Listas por tipo con filtros en la URL (adapta `entry-list` y `entry-meta.ts`), con el nuevo diseño.

**Aceptación:** como dm, las listas muestran los mismos tipos y contadores que la v1 y `/pj` muestra estado y última actividad, con su filtro; recargar conserva los filtros; como jugador solo aparecen entradas `publico` (con una de prueba); 390 px sin scroll horizontal; el build no contiene cadenas de `content/`.

## T2 · Fichas del Grimorio

**Objetivo:** las fichas de cada tipo con backlinks y wikilinks que no revelan nada a quien no puede verlo (HU-D01, HU-J16).

- Ficha genérica, NPC, PJ con historial, situación por regiones y lore de hilo (adapta `entry-view`, `historial`, `pj` y `cronica`): cuerpo, aside, backlinks por `enlaces` y wikilinks resueltos contra lo visible (para un jugador, un enlace a una entrada `dm` es texto).

**Aceptación:** se cumplen los casos de aceptación de T06d, T15, T15b, T15c y T16 de `spec/legacy/tasks.md` con los datos de producción, solo en lo funcional (donde dicen "como la maqueta", manda `/docs/design/`); como jugador, una entrada `publico` que enlaza a una `dm` muestra el enlace como texto y la `dm` no llega en ninguna petición; 390 px.

## T3 · Creador

**Objetivo:** la paleta del Creator navegable desde la BBDD (HU-D01). La vista de oficio salió a 006/T1.

- Vista del Creador con el árbol desde `entradas.datos.categorias`.

**Aceptación:** se cumplen los casos de aceptación de T18 de `spec/legacy/tasks.md` (los de `Ctrl+K` los cubre T4); 390 px.

## T4 · Buscador, fijados, recientes e inicio; fuera `apps/legacy`

**Objetivo:** el buscador global por nivel de visibilidad, fijados y recientes por usuario e inicio por rol; con esto `apps/web` cubre la v1 y se borra `apps/legacy` (HU-C02).

- Palette (HU-C02) con el índice del nivel del rol (descarga protegida, en segundo plano), grupos como en la v1, botón en móvil y `/buscar`.
- Fijados y recientes por usuario; inicio por rol.
- Borra `apps/legacy/` y lo que descarta `spec/constitution/inventario-codigo.md` (Se descarta); `README.md` al día.

**Aceptación:** "lobo terr" + `Enter` abre el blueprint del Lobo Terrible; "Polvo de zafiro" abre el componente; "draknar" encuentra "Drak'Nar"; una dote con errata abre su manual; como jugador, el canario no sale; búsqueda < 50 ms con el índice cargado; un fijado sigue tras recargar; `apps/legacy/` ya no existe y `lint`, `typecheck` y `build` pasan.

## T5 · Editor de entradas

**Objetivo:** dm y admin crean y editan entradas desde la app, con validación y sin pisarse (HU-D02).

- Crear y editar por tipo (HU-D02): formulario con los campos del tipo desde el esquema de `@grimorio/core`; cuerpo en markdown con vista previa (pestañas en móvil); plantilla de cuerpo por tipo (`content/_templates/`); errores que bloquean y warnings (adapta `ContentIssuesBanner`); aviso si `updated` cambió; selector de visibilidad.
- Solo dm y admin ven "Editar" y "Nueva entrada" (la API ya lo impide al resto desde 008/T1).

**Aceptación:** un NPC creado desde la app a 390 px sale en su lista al guardar y en el buscador en 5 minutos como mucho; un campo inválido impide guardar y dice campo y motivo; editar la misma entrada en dos pestañas avisa en la segunda; un jugador no ve "Editar".

## T6 · Wikilinks con autocompletado y aviso al publicar

**Objetivo:** enlazar entradas al escribir y no filtrar nada `dm` al publicar (HU-D02, HU-D03).

- `[[` abre un autocompletado por título, alias o slug, sin tildes, usable con teclado y en táctil; tras `#`, los anchors del destino (bloques de situación, entradas de historial); `|` para el texto visible.
- Enlaces rotos marcados en la vista previa.
- Al pasar a `publico`: lista de enlaces a entradas `dm` y de "Secreto poco conocido", con confirmación (HU-D03).

**Aceptación:** `[[wellin` ofrece Sir Wellington; `[[casas-nobles-instituciones#` ofrece sus bloques; publicar una entrada con un enlace a una `dm` pide confirmación; como jugador, ese enlace se ve como texto.
