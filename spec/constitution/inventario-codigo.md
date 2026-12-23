# Inventario del código actual · Grimorio (Asgoria)

> Qué se reaprovecha, qué se adapta y qué se descarta del código de la v1, ruta a ruta. Estaba en `tech-stack.md` hasta el 23/12/2026.
> Solo se lee cuando la tarea mueve o adapta código existente (`/CLAUDE.md`).

Rutas completas desde la raíz. 002/T1 hace los movimientos a `packages/*`, `scripts/lib/` y `apps/legacy/`; las tareas de UI (003/T1 y 003/T2 el shell, 006/T1 el oficio y 009 el resto del Grimorio) llevan lo de UI de `apps/legacy/` a `apps/web/`, y 009/T4 borra `apps/legacy/`.

## Se reaprovecha tal cual (se mueve; solo cambian los imports)

| Ruta actual | Destino |
|---|---|
| `src/content/normalize.ts` | `packages/core/src/normalize.ts` |
| `src/content/wikilinks.ts` | `packages/core/src/wikilinks.ts` |
| `src/content/remark-wikilinks.ts` | `packages/core/src/remark-wikilinks.ts` |
| `src/content/links.ts` | `packages/core/src/links.ts` |
| `src/content/markdown-text.ts` | `packages/core/src/markdown-text.ts` |
| `src/content/post-structure.ts` | `packages/core/src/post-structure.ts` |
| `src/content/historial.ts` | `packages/core/src/historial.ts` |
| `src/content/historial-items.ts` | `packages/core/src/historial-items.ts` |
| `src/content/cronica.ts` | `packages/core/src/cronica.ts` |
| `src/content/pj.ts` | `packages/core/src/pj.ts` |
| `src/content/pj-names.ts` | `packages/core/src/pj-names.ts` |
| `src/content/creador.ts` | `packages/core/src/creador.ts` |
| `src/content/highlight.ts` | `packages/core/src/highlight.ts` |
| `src/content/frontmatter.ts` | `packages/core/src/frontmatter.ts` |
| `src/content/schemas.ts` | `packages/core/src/schemas.ts` (006/T2 añade la habilidad de la receta) |
| `src/content/type-labels.ts` | `packages/core/src/type-labels.ts` |
| `src/content/oficio.ts` | `packages/reglas/src/oficios/oficio.ts` |
| `src/content/oficio-craft.ts` | `packages/reglas/src/oficios/oficio-craft.ts` (006/T3 añade el filtro por habilidades) |
| `src/content/loader.ts` | `scripts/lib/loader.ts` |
| `src/content/build-content.ts` | `scripts/lib/build-content.ts` |
| `src/content/load-from-fs.ts` | `scripts/lib/load-from-fs.ts` |
| `scripts/validate-content.ts` | `scripts/validate-content.ts` |
| `src/content/idle.ts` | `apps/web/src/data/idle.ts` |
| `src/hooks/use-local-storage.ts` | `apps/web/src/hooks/use-local-storage.ts` |
| `src/hooks/use-document-title.ts` | `apps/web/src/hooks/use-document-title.ts` |
| `src/features/entry-view/scroll-to.ts` | `apps/web/src/features/entry-view/scroll-to.ts` |
| `src/features/entry-view/historial/historial-filter.ts` | `apps/web/src/features/entry-view/historial/historial-filter.ts` |
| `src/features/entry-view/historial/historial-ui.ts` | `apps/web/src/features/entry-view/historial/historial-ui.ts` |
| `src/features/entry-view/oficio/master-detail.ts` | `apps/web/src/features/entry-view/oficio/master-detail.ts` |
| `src/features/entry-view/oficio/oficio-filter.ts` | `apps/web/src/features/entry-view/oficio/oficio-filter.ts` |
| `src/features/entry-view/oficio/oficio-url.ts` | `apps/web/src/features/entry-view/oficio/oficio-url.ts` |
| `src/features/entry-view/creador/creador-tree.ts` | `apps/web/src/features/entry-view/creador/creador-tree.ts` |
| `src/features/entry-view/creador/creador-url.ts` | `apps/web/src/features/entry-view/creador/creador-url.ts` |
| `src/features/palette/palette-results.ts` | `apps/web/src/features/palette/palette-results.ts` |
| `src/features/pins/saved-items.ts` | `apps/web/src/features/pins/saved-items.ts` (la clave pasa a llevar el usuario) |
| `content/` (todo: `content/npc/`, `content/pj/`, `content/zona/`, `content/lore/`, `content/cronica/`, `content/oficio/`, `content/creador/`, `content/assets/`, `content/_inbox/`) | Igual; fuente de importación |
| `scraper/` (salvo los ficheros de "Se adapta") | Igual; fuente de importación |

## Se adapta

| Ruta actual | Cambio |
|---|---|
| `src/content/types.ts` | `packages/core/src/types.ts`: `EntryMeta` y `Entry` con id de PocketBase y `visibilidad`; fuera `path` y `LazyFields`; `oficio` deja de ser tipo de entrada en la BBDD (colección propia) |
| `src/content/search-index.ts` | `packages/core/src/search-index.ts`: documentos de entradas, manuales y propios; construcción por nivel |
| `src/content/content-queries.ts` | `packages/core/src/content-queries.ts`: filtros sobre la lista que da PocketBase |
| `src/content/vite-plugin-content.ts` | Su `compute()` pasa a `apps/pocketbase/jobs/` (008/T3); el plugin desaparece con `apps/legacy/` |
| `src/content/ContentContext.tsx`, `src/content/use-content.ts` | `apps/web/src/data/`: contenido desde PocketBase con sesión (009/T1) |
| `src/content/use-entry-body.ts` | `apps/web/src/data/`: el cuerpo llega con la entrada; caché en memoria |
| `src/content/search-data.ts` | `apps/web/src/data/`: descarga el índice protegido del nivel del rol (009/T4) |
| `src/content/historial-data.ts`, `src/content/cronica-data.ts`, `src/content/oficio-data.ts`, `src/content/creador-data.ts`, `src/content/pj-data.ts` | `apps/web/src/data/`: leen la entrada cargada y `derivados`, no módulos virtuales |
| `src/main.tsx`, `src/App.tsx`, `src/app/AppShell.tsx`, `src/app/AppShell.module.css`, `src/app/router.tsx` | `apps/web/src/app/`: sesión, rutas por rol, navegación móvil y nuevo diseño (003/T1, 003/T2) |
| `src/features/palette/CommandPalette.tsx`, `src/features/palette/CommandPalette.module.css`, `src/features/palette/Highlighted.tsx`, `src/features/palette/PalettePreview.tsx`, `src/features/palette/PalettePreview.module.css`, `src/features/palette/ResultGroups.tsx`, `src/features/palette/ResultGroups.module.css`, `src/features/palette/SearchPage.tsx`, `src/features/palette/SearchPage.module.css`, `src/features/palette/palette-context.ts` | Índice por nivel + documentos propios; botón en móvil; nuevo diseño (009/T4) |
| `src/features/entry-list/entry-meta.ts` | `apps/web/src/features/entry-list/entry-meta.ts`: la línea meta de cada fila sale de `derivados`, no de `cronica-data.ts` ni `historial-data.ts` (009/T1) |
| `src/features/entry-list/EntryListColumn.tsx`, `src/features/entry-list/EntryListColumn.module.css`, `src/features/entry-list/EntryListEmpty.tsx`, `src/features/entry-list/EntryListEmpty.module.css`, `src/features/entry-list/EntryListLayout.tsx`, `src/features/entry-list/EntryListLayout.module.css` | Datos de PocketBase; nuevo diseño (009/T1) |
| `src/features/entry-view/EntryPage.tsx`, `src/features/entry-view/EntryPage.module.css`, `src/features/entry-view/EntryAside.tsx`, `src/features/entry-view/EntryAside.module.css`, `src/features/entry-view/EntryBody.tsx`, `src/features/entry-view/EntryBody.module.css`, `src/features/entry-view/EntryTabs.tsx`, `src/features/entry-view/EntryTabs.module.css`, `src/features/entry-view/ThematicBlocks.tsx`, `src/features/entry-view/ThematicBlocks.module.css` | Datos de PocketBase, backlinks por `enlaces`, wikilinks contra lo visible, botón Editar; nuevo diseño (009/T2) |
| `src/features/entry-view/historial/HistorialEntry.tsx`, `src/features/entry-view/historial/HistorialPanel.tsx`, `src/features/entry-view/historial/HistorialPanel.module.css`, `src/features/entry-view/historial/NameCountList.tsx`, `src/features/entry-view/historial/NameCountList.module.css`, `src/features/entry-view/pj/PjView.tsx`, `src/features/entry-view/pj/PjView.module.css`, `src/features/entry-view/cronica/CronicaView.tsx`, `src/features/entry-view/cronica/CronicaView.module.css` | Ídem (009/T2) |
| `src/features/entry-view/oficio/OficioPage.tsx`, `src/features/entry-view/oficio/OficioParts.tsx`, `src/features/entry-view/oficio/OficioView.module.css`, `src/features/entry-view/oficio/RecipesTab.tsx`, `src/features/entry-view/oficio/ComponentsTab.tsx`, `src/features/entry-view/oficio/CraftTab.tsx`, `src/features/entry-view/oficio/SkillsTab.tsx` | Lee `oficios` (006/T1); el inventario de `CraftTab.tsx` pasa al del personaje en 006/T3 |
| `src/features/entry-view/creador/CreadorPage.tsx`, `src/features/entry-view/creador/CreadorParts.tsx`, `src/features/entry-view/creador/CreadorView.module.css`, `src/features/entry-view/creador/PaletteTree.tsx` | Árbol desde `entradas.datos.categorias` (009/T3) |
| `src/features/pins/PinButton.tsx`, `src/features/pins/PinButton.module.css`, `src/features/pins/PinnedNav.tsx`, `src/features/pins/PinnedNav.module.css`, `src/features/pins/use-saved-items.ts` | Clave por usuario; nuevo diseño (009/T4) |
| `src/features/home/HomePage.tsx`, `src/features/home/HomePage.module.css` | Inicio por rol (009/T4) |
| `src/features/not-found/NotFoundPage.tsx` | Nuevo diseño (003/T2) |
| `src/features/content-issues/ContentIssuesBanner.tsx`, `src/features/content-issues/ContentIssuesBanner.module.css` | Muestra los avisos de validación en el editor (009/T5) |
| `src/ui/Page.tsx`, `src/ui/Page.module.css` | Nuevo diseño (003/T2) |
| `scraper/config.ts`, `scraper/convert-all.ts`, `scraper/sync-topics.ts`, `scraper/lib/cronica-draft.ts`, `scraper/lib/pj-draft.ts`, `scraper/lib/pj-sheet.ts`, `scraper/lib/pj-thread.ts`, `scraper/lib/region-split.ts`, `scraper/lib/thread-npcs.ts` | Importan de `@grimorio/core` en vez de `src/content/` (002/T1) |
| `content/_templates/comando.md`, `content/_templates/creador.md`, `content/_templates/cronica.md`, `content/_templates/lore.md`, `content/_templates/npc.md`, `content/_templates/oficio.md`, `content/_templates/pj.md`, `content/_templates/sesion.md`, `content/_templates/zona.md` | Además de plantillas de `content/`, cuerpos por defecto del editor (009/T5) |
| `content/README.md` | Documenta `content/` como fuente de importación y cómo reimportar (008/T2) |
| `package.json`, `package-lock.json`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`, `.prettierrc`, `.prettierignore`, `.nvmrc` | Raíz de workspaces (002/T1) |
| `index.html`, `vite.config.ts` | A `apps/legacy/` tal cual; `apps/web/` tiene los suyos, sin plugin de contenido ni `__REPO_ROOT__` (002/T1) |
| `.gitignore` | Añade `data/raw/` y las salidas de `apps/*` (002/T1) |

## Se descarta

| Ruta | Por qué |
|---|---|
| `src/content/load-from-glob.ts` | Importa `content/` en el bundle (contra P1) |
| `src/globals.d.ts` | Declara los módulos virtuales del plugin y `__REPO_ROOT__` |
| `src/features/entry-view/editor-link.ts` | Enlace `vscode://` al `.md`; lo sustituye el editor de la app |
| `src/features/image-viewer/.gitkeep` | Carpeta vacía: el visor de mapas v1 no llegó a hacerse |
| `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/fonts.css` | Restyling completo: los sustituyen los tokens de 001/T1 |
| `spec/legacy/design/maqueta-ficha.html`, `spec/legacy/design/maqueta-palette.html`, `spec/legacy/design/maqueta-pj.html` | Solo referencia histórica (P7) |
| `apps/legacy/` entera (tras 002/T1) | Se borra en 009/T4, cuando `apps/web` cubre lo mismo |
