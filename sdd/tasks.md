# Tasks — Grimorio (Asgoria)

> Versión 2 (23/12/2026). Las tareas v1 están en `sdd/legacy/tasks.md`.
> Una tarea por sesión. Cada una cumple la "definición de hecho" de `constitution.md` §3.
> **Playwright Sí** = la comprobación en el navegador se hace navegando con Playwright (sin escribir specs).
> `scripts/comprobar-acceso.ts` y los casos de referencia del motor son los únicos tests del proyecto: los crea o amplía la tarea que lo dice explícitamente.

## Roadmap

| Fase | Tareas | Estado |
|---|---|---|
| 0 · Re-especificación | T0.1 | Hecha |
| 1 · Diseño y design tokens | T1.1–T1.2 | Pendiente |
| 2 · Monorepo, PocketBase, Coolify y backups | T2.1–T2.4 | Pendiente |
| 3 · Login con Discord, roles y lista blanca | T3.1–T3.3 | Pendiente |
| 4 · Importación del contenido actual | T4.1–T4.3 | Pendiente |
| 5 · Grimorio DM servido desde la BBDD | T5.1–T5.6 | Pendiente |
| 6 · Extracción de reglas (2DA/TLK base + Asgoria) y motor | T6.1–T6.6 | Pendiente |
| 7 · Personajes, ficha, objetos e inventario | T7.1–T7.4 | Pendiente |
| 8 · Notas y trasfondo | T8.1–T8.3 | Pendiente |
| 9 · Oficios con progreso | T9.1–T9.2 | Pendiente |
| 10 · Panel admin y Novedades | T10.1–T10.4 | Pendiente |
| 11 · Planificador | T11.1–T11.2 | Pendiente |
| 12 · Importar PDF con revisión | T12.1–T12.3 | Pendiente |

Las dependencias permiten adelantar T6.1 y T6.2 (no necesitan PocketBase); el orden por defecto es el de la tabla.

## Tareas

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [x] | T0.1 | Re-especificación del producto | — | No |
| [ ] | T1.1 | Diseño y design tokens | T0.1 | Sí |
| [ ] | T1.2 | Referencias visuales del resto de pantallas | T1.1 | Sí |
| [ ] | T2.1 | Monorepo con workspaces | T0.1 | Sí |
| [ ] | T2.2 | PocketBase en local | T2.1 | No |
| [ ] | T2.3 | Despliegue en Coolify | T2.2 | No |
| [ ] | T2.4 | Backups fuera del VPS | T2.3 | No |
| [ ] | T3.1 | Entrar con Discord y lista blanca | T2.4, T1.1 | Sí |
| [ ] | T3.2 | Roles y navegación por rol | T3.1 | Sí |
| [ ] | T3.3 | Acceso para miembros del servidor de Discord | T3.2 | No |
| [ ] | T4.1 | Colecciones del Grimorio | T3.2 | No |
| [ ] | T4.2 | Importación del contenido actual | T4.1 | No |
| [ ] | T4.3 | Job de derivados e índices | T4.2 | No |
| [ ] | T5.1 | Datos del cliente y listas del Grimorio | T4.3 | Sí |
| [ ] | T5.2 | Fichas del Grimorio | T5.1 | Sí |
| [ ] | T5.3 | Oficio y Creador | T5.2, T1.2 | Sí |
| [ ] | T5.4 | Buscador, fijados, recientes e inicio; fuera `apps/legacy` | T5.3 | Sí |
| [ ] | T5.5 | Editor de entradas | T5.4 | Sí |
| [ ] | T5.6 | Wikilinks con autocompletado y aviso al publicar | T5.5 | Sí |
| [ ] | T6.1 | Fuentes de reglas | T0.1 | No |
| [ ] | T6.2 | Extracción a JSON normalizado | T6.1, T2.1 | No |
| [ ] | T6.3 | Colecciones de reglas e importación | T6.2, T4.1 | No |
| [ ] | T6.4 | Motor: estado del personaje | T6.3 | No |
| [ ] | T6.5 | Motor: opciones y validación de nivel | T6.4 | No |
| [ ] | T6.6 | Manuales | T6.3, T5.4 | Sí |
| [ ] | T7.1 | Personajes: selector y creación | T6.5, T6.6, T1.2 | Sí |
| [ ] | T7.2 | Mi personaje y subir de nivel | T7.1 | Sí |
| [ ] | T7.3 | Objetos e inventario | T7.2 | Sí |
| [ ] | T7.4 | Efectos de lo equipado | T7.3 | Sí |
| [ ] | T8.1 | Notas y evolución | T7.2 | Sí |
| [ ] | T8.2 | Trasfondo y normas | T8.1, T5.5 | Sí |
| [ ] | T8.3 | Personajes de todos (DM) | T8.1, T7.4 | Sí |
| [ ] | T9.1 | Progreso de oficio | T7.3, T5.3 | Sí |
| [ ] | T9.2 | ¿Qué puedo fabricar? con el personaje | T9.1 | Sí |
| [ ] | T10.1 | Admin: usuarios, lista blanca y acceso | T3.3, T1.2 | Sí |
| [ ] | T10.2 | Historial de cambios y Novedades | T6.3, T5.3 | Sí |
| [ ] | T10.3 | Editor de reglas y reglas de la casa | T10.2 | Sí |
| [ ] | T10.4 | Editor de oficios y recetas | T10.2, T9.2 | Sí |
| [ ] | T11.1 | Planificador | T6.5, T7.2, T1.2 | Sí |
| [ ] | T11.2 | Compartir, adoptar y siguiente nivel | T11.1 | Sí |
| [ ] | T12.1 | PDF: subida y extracción de texto | T10.4 | Sí |
| [ ] | T12.2 | PDF: conversión con IA | T12.1 | No |
| [ ] | T12.3 | PDF: diff y revisión | T12.2, T1.2 | Sí |

Ninguna tarea usa `sdd/legacy/design/`. Las de UI dependen, directa o indirectamente, de T1.1, y las que tienen pantallas de T1.2, de T1.2.

---

## Fase 0 · Re-especificación

### T0.1 · Re-especificación del producto
- `sdd/constitution.md`, `sdd/spec.md`, `sdd/plan.md` y `sdd/tasks.md` v2 para la app web con roles; los v1 y sus maquetas, a `sdd/legacy/` sin modificar; inventario del código en `plan.md` §9.

**Aceptación:** los documentos v1 están intactos en `sdd/legacy/`; cada decisión del encargo está en spec o plan; lo fuera del MVP está marcado; nada fuera de `sdd/` cambia.

**Estado:** hecha (23/12/2026).

## Fase 1 · Diseño

### T1.1 · Diseño y design tokens
**Objetivo:** la nueva identidad visual, mobile-first. Todo el entregable va en `/sdd/design/`; no se toca código de la app.
- `sdd/design/tokens.md`: colores (con los pares texto/fondo y su contraste medido), tipografías (familias, escala, interlineado y cómo se cargan), espaciado, radios, sombras, capas, breakpoints y tamaño táctil mínimo, con el nombre de cada custom property.
- `sdd/design/tokens.css`: los tokens como custom properties, listos para copiar a `apps/web`.
- `sdd/design/componentes.html`: botón, chip, pestañas, campo, select, lista, tarjeta, aviso y diálogo, con sus estados (foco, hover, deshabilitado, error).
- Maquetas HTML estáticas (referencia visual, no código de la app), a 390 px y en escritorio: shell por rol (navegación, selector de personaje, botón de búsqueda), "Entrar con Discord", palette `Ctrl+K`, lista y ficha del Grimorio y Mi personaje.
- No se usa `sdd/legacy/design/` como referencia.

**Aceptación (Playwright):** cada maqueta abre sin errores de consola; capturas a 390 y 1280 px, sin scroll horizontal a 390; todos los pares de `tokens.md` llegan a 4.5:1; ninguna maqueta usa colores fuera de `tokens.css`; el humano aprueba la dirección visual.

### T1.2 · Referencias visuales del resto de pantallas
- Maquetas en `/sdd/design/`: subir de nivel; planificador (lista de builds y editor por nivel con errores); minicreador de objetos e inventario con huecos; oficio con "¿Qué puedo fabricar?"; notas y evolución; editor de entradas (Editar / Vista previa en móvil, autocompletado de `[[`); admin (usuarios, lista blanca, reglas con capa y conflicto, reglas de la casa); Novedades; revisión de un PDF.
- Solo tokens de T1.1; los patrones nuevos se añaden a `componentes.html`.

**Aceptación (Playwright):** las mismas de T1.1.

## Fase 2 · Monorepo, PocketBase, Coolify y backups

### T2.1 · Monorepo con workspaces
- npm workspaces según `plan.md` §2 y §9: `apps/legacy` (la app v1 tal cual: `src/`, `index.html`, `vite.config.ts`), `apps/web` (shell mínimo con React y React Router, sin datos ni plugin de contenido), `packages/core`, `packages/reglas` y `scripts/lib`.
- `scraper/` y `scripts/` importan de `@grimorio/core`.
- Scripts en la raíz: `dev` (web), `dev:legacy`, `build`, `lint`, `typecheck`, `validate` y los `scrape:*` actuales.
- `README.md` en la raíz, mínimo: requisitos y cómo arrancar legacy y web en local.
- `.gitignore`: `data/raw/` y las salidas de `apps/*`.
- Sin cambios de lógica: solo movimientos e imports.

**Aceptación:** `lint`, `typecheck`, `validate` y `build` en verde desde la raíz; en `apps/legacy`, `/pj/einar-eriksson`, `/cronica/situacion-gadelica`, `/oficio/encantamiento`, `/creador/criaturas` y `Ctrl+K` funcionan como antes (Playwright); el build de `apps/web` no contiene "Sir Wellington" ni "Tinta ferrogálica"; `git diff -M --stat` muestra los movimientos como renombrados.

### T2.2 · PocketBase en local
- `apps/pocketbase/`: `Dockerfile` (PocketBase con versión fijada + Node LTS), `pb_migrations/`, `pb_hooks/`; `npm run pb` lo arranca en local con un `pb_data` ignorado por git.
- Primera migración: `users`, `lista_blanca` y `ajustes`, con los campos y reglas de `plan.md` §4.1.
- Aprobar la dependencia `pocketbase` (SDK).
- `README.md`: arrancar PocketBase en local y crear el superusuario.

**Aceptación:** desde un `pb_data` vacío, `npm run pb` aplica la migración y el panel muestra las tres colecciones con las reglas de §4.1; la imagen de `apps/pocketbase` se construye sin errores.

### T2.3 · Despliegue en Coolify
- Servicios `web` (build estático de `apps/web`, con vuelta a `index.html`) y `pocketbase` (imagen, volumen en `/pb_data`, healthcheck), dominios con HTTPS, `--origins` con el dominio del front; superusuarios de Nobody y del mantenedor con MFA (`plan.md` §8).
- Despliegue con cada push a `master`.
- `README.md`: cómo se despliega y qué variables y secretos hay (sin valores).

**Aceptación:** las dos URLs responden por HTTPS; un registro creado antes de reiniciar `pocketbase` sigue después; una petición desde otro origen la rechaza CORS; el bundle desplegado no contiene cadenas de `content/`.

### T2.4 · Backups fuera del VPS
- Bucket compatible con S3 fuera del VPS; backups programados de PocketBase, diarios y con retención (RNF-06).
- `scripts/backup-verificar.ts`: descarga el último backup, lo abre en un PocketBase local y cuenta colecciones y registros.
- `README.md`: restauración paso a paso.

**Aceptación:** hay un backup en el bucket (programado o forzado); restaurarlo en local da las mismas colecciones y registros; la restauración sale siguiendo solo el README.

## Fase 3 · Login con Discord, roles y lista blanca

### T3.1 · Entrar con Discord y lista blanca
- App OAuth2 de Discord configurada en PocketBase; hook de acceso (`plan.md` §4.1, pasos 1, 2 y 4); lista blanca inicial: Zai, Kmos y Nobody.
- `apps/web`: tokens de T1.1 en `apps/web/src/styles/`; pantalla "Entrar con Discord" (HU-C01); sesión con el SDK; "Cerrar sesión" borra las cachés; sin sesión solo se ve la entrada.

**Aceptación (producción, Playwright):** las tres cuentas entran; una cuenta fuera de la lista ve el mensaje y no se crea usuario; recargar conserva la sesión; cerrar sesión vuelve a la entrada; bloquear a un usuario en el panel le corta el acceso en la siguiente petición; 390 px.

### T3.2 · Roles y navegación por rol
- Rol y estado solo los cambia el admin (reglas de §4.1).
- Shell de `apps/web` por rol según `/sdd/design/`, con secciones vacías: jugador (Personajes, Manuales, Novedades, Normas), dm (+ Grimorio y Personajes de todos), admin (+ Admin). "No tienes acceso" y 404 con el nuevo diseño (adapta `NotFoundPage.tsx` y `Page.tsx`).
- **Esta tarea pide explícitamente** `scripts/comprobar-acceso.ts`: con tokens de cuentas de prueba jugador, dm y admin (impersonación de superusuario o login real), comprueba las reglas de `users`, `lista_blanca` y `ajustes`. Las tareas que añaden colecciones lo amplían.

**Aceptación:** el script pasa; un jugador no puede cambiar su rol por la API; la navegación cambia por rol a 390 y 1280 px; una URL de admin con una cuenta jugador muestra "No tienes acceso".

### T3.3 · Acceso para miembros del servidor de Discord
- `ajustes.registro_abierto` y `discord_guild_id`; el hook comprueba la membresía (§4.1, paso 3). Se elige entre un bot en el servidor o un permiso extra de OAuth2 y se anota en `plan.md` §4.1.
- En producción queda apagado hasta que Nobody lo apruebe.

**Aceptación:** en local, apagado solo entra la lista blanca; encendido entra un miembro del servidor y no alguien que no lo es; `comprobar-acceso.ts` ampliado (pedido): un dm no puede editar `ajustes`.

## Fase 4 · Importación del contenido actual

### T4.1 · Colecciones del Grimorio
- Migraciones de `entradas`, `oficios` e `indices` (campos y reglas de `plan.md` §4.2), con índice único de `slug`; hook de `editado_en` y `editado_por`.
- Amplía `comprobar-acceso.ts` (pedido): una entrada `dm` con canario es invisible para un jugador en list, view, filtros y en el expand de una entrada `publico` que la relaciona; una `publico` es visible; un jugador no crea ni edita, un dm sí; un jugador no descarga el índice `dm`.

**Aceptación:** el script pasa en local y en producción.

### T4.2 · Importación del contenido actual
- `scripts/importar-contenido.ts` según `plan.md` §5.1: `validate` antes; upsert por slug; campos comunes a columnas y el resto a `datos`; relaciones en una segunda pasada; respeta `no_importar` y lo editado en la app; opciones `--simular`, `--solo <tipo>` y `--forzar <slug>`; informe final (creadas, actualizadas, sin cambios y saltadas con motivo).
- Token de superusuario en `.env` (ignorado).
- `content/README.md`: cómo reimportar.

**Aceptación:** importación completa en local y en producción: 741 `pj`, 7 `cronica`, 3 `lore`, 27 `npc`, 7 `zona` y 1 `creador` en `entradas`, todas `dm`, y Encantamiento en `oficios`, `publico`; relanzar sin cambios modifica 0 registros; una entrada editada en el panel se salta y sale en el informe; `--forzar` la sobrescribe.

### T4.3 · Job de derivados e índices
- `apps/pocketbase/jobs/`: derivar e indexar (`plan.md` §5.4) con `@grimorio/core` y `@grimorio/reglas`, a partir del `compute()` de `apps/legacy/src/content/vite-plugin-content.ts`; bundle dentro de la imagen.
- Spike del disparo (hook tras guardar + cron de respaldo); la decisión se anota en `plan.md` §5.4.
- Mide los dos índices comprimidos y lo anota en `plan.md` §7.

**Aceptación:** tras importar, la última actividad de cada PJ y la última actualización de cada situación coinciden con la v1; los backlinks de `casas-nobles-instituciones` coinciden con la v1; editar una entrada en el panel actualiza sus enlaces y los índices en 5 minutos como mucho; el índice `publico` descargado con un token de jugador no contiene el canario; `comprobar-acceso.ts` pasa.

## Fase 5 · Grimorio DM servido desde la BBDD

### T5.1 · Datos del cliente y listas del Grimorio
- `apps/web/src/data/`: cliente del SDK, sesión, lista de entradas (metadatos), entrada con cuerpo y caché (`plan.md` §5.2).
- Listas por tipo con filtros en la URL (adapta `entry-list` y `entry-meta.ts`), con el nuevo diseño.

**Aceptación:** como dm, las listas muestran los mismos tipos y contadores que la v1 y `/pj` muestra estado y última actividad, con su filtro; recargar conserva los filtros; como jugador solo aparecen entradas `publico` (con una de prueba); 390 px sin scroll horizontal; el build no contiene cadenas de `content/`.

### T5.2 · Fichas del Grimorio
- Ficha genérica, NPC, PJ con historial, situación por regiones y lore de hilo (adapta `entry-view`, `historial`, `pj` y `cronica`): cuerpo, aside, backlinks por `enlaces` y wikilinks resueltos contra lo visible (para un jugador, un enlace a una entrada `dm` es texto).

**Aceptación:** se cumplen los casos de aceptación de T06d, T15, T15b, T15c y T16 de `sdd/legacy/tasks.md` con los datos de producción, solo en lo funcional (donde dicen "como la maqueta", manda `/sdd/design/`); como jugador, una entrada `publico` que enlaza a una `dm` muestra el enlace como texto y la `dm` no llega en ninguna petición; 390 px.

### T5.3 · Oficio y Creador
- Vista de oficio (cuatro pestañas) leyendo `oficios`; "¿Qué puedo fabricar?" con inventario local hasta T9.2.
- Vista del Creador con el árbol desde `entradas.datos.categorias`.

**Aceptación:** se cumplen los casos de aceptación de T17b y T18 de `sdd/legacy/tasks.md`; 390 px.

### T5.4 · Buscador, fijados, recientes e inicio; fuera `apps/legacy`
- Palette (HU-C02) con el índice del nivel del rol (descarga protegida, en segundo plano), grupos como en la v1, botón en móvil y `/buscar`.
- Fijados y recientes por usuario; inicio por rol.
- Borra `apps/legacy/` y lo que descarta `plan.md` §9.3; `README.md` al día.

**Aceptación:** "lobo terr" + `Enter` abre el blueprint del Lobo Terrible; "Polvo de zafiro" abre el componente; "draknar" encuentra "Drak'Nar"; como jugador, el canario no sale; búsqueda < 50 ms con el índice cargado; un fijado sigue tras recargar; `apps/legacy/` ya no existe y `lint`, `typecheck` y `build` pasan.

### T5.5 · Editor de entradas
- Crear y editar por tipo (HU-D02): formulario con los campos del tipo desde el esquema de `@grimorio/core`; cuerpo en markdown con vista previa (pestañas en móvil); plantilla de cuerpo por tipo (`content/_templates/`); errores que bloquean y warnings (adapta `ContentIssuesBanner`); aviso si `updated` cambió; selector de visibilidad.
- Solo dm y admin ven "Editar" y "Nueva entrada" (la API ya lo impide al resto desde T4.1).

**Aceptación:** un NPC creado desde la app a 390 px sale en su lista al guardar y en el buscador en 5 minutos como mucho; un campo inválido impide guardar y dice campo y motivo; editar la misma entrada en dos pestañas avisa en la segunda; un jugador no ve "Editar".

### T5.6 · Wikilinks con autocompletado y aviso al publicar
- `[[` abre un autocompletado por título, alias o slug, sin tildes, usable con teclado y en táctil; tras `#`, los anchors del destino (bloques de situación, entradas de historial); `|` para el texto visible.
- Enlaces rotos marcados en la vista previa.
- Al pasar a `publico`: lista de enlaces a entradas `dm` y de "Secreto poco conocido", con confirmación (HU-D03).

**Aceptación:** `[[wellin` ofrece Sir Wellington; `[[casas-nobles-instituciones#` ofrece sus bloques; publicar una entrada con un enlace a una `dm` pide confirmación; como jugador, ese enlace se ve como texto.

## Fase 6 · Extracción de reglas y motor

### T6.1 · Fuentes de reglas
- Base: dónde están los 2DA y el TLK de NWN:EE y cómo se extraen con las utilidades de neverwinter.nim (versión fijada).
- Asgoria, los dos caminos: (a) hak y TLK del server que facilite Nobody; (b) caché de NWSync del cliente tras conectar al server. Para cada uno: ficheros, orden de prioridad (con la fuente de cómo lo aplica el juego) y cómo detectar una versión nueva.
- Pasos en `README.md`; decisión en `plan.md` §5.5 y §6. Ningún dato al repo.

**Aceptación:** tabla con cada 2DA de la lista (`classes`, `cls_atk_*`, `cls_savthr_*`, `cls_feat_*`, `cls_skill_*`, `cls_bfeat_*`, `cls_pres_*`, `feat`, `skills`, `racialtypes`, `race_feat_*`, `spells`, `cls_spgn_*`, `cls_spkn_*`, `exptable`, `baseitems`, `itempropdef`, `iprp_*`) y su origen (base, Asgoria o ambos) por al menos un camino; el mantenedor reproduce la extracción con el README; las preguntas para Nobody, en `plan.md` §12.

### T6.2 · Extracción a JSON normalizado
- `scripts/reglas/extraer.ts`: lanza neverwinter.nim → `data/raw/`; lee 2DA y TLK; aplica la prioridad; resuelve los strref (también los del TLK propio); escribe `data/reglas/<tabla>.json` con capa y fuente por fila e informa de las filas que sobrescribe Asgoria.
- Esquemas Zod de cada tabla normalizada en `packages/reglas`.

**Aceptación:** dos ejecuciones seguidas dan ficheros idénticos; la tabla de clases tiene todas las filas del 2DA efectivo con nombre y descripción resueltos; las filas que cambia Asgoria tienen capa `asgoria` y salen en el informe; `data/raw/` no aparece en `git status`.

### T6.3 · Colecciones de reglas e importación
- Migraciones de `clases`, `dotes`, `habilidades`, `razas`, `conjuros`, `objetos_base`, `propiedades_objeto`, `tablas` y `reglas_casa` (con `pg_maximo` activa), según `plan.md` §4.3.
- `scripts/reglas/importar.ts`: upsert por clave; reemplaza `datos_juego`, respeta `ajuste_manual`, marca `conflicto` e informa.
- Amplía `comprobar-acceso.ts` (pedido): un jugador lee y no escribe; el admin escribe.

**Aceptación:** los recuentos coinciden con `data/reglas/`; relanzar no cambia nada; un `ajuste_manual` en una dote sobrevive a la reimportación y, si en el JSON cambia ese mismo campo, la dote queda en conflicto; el script pasa.

### T6.4 · Motor: estado del personaje
- `packages/reglas`: carga de tablas (fila efectiva), esquema `NivelElegido` y `calcularPersonaje`: atributos, PG (`pg_maximo`), ataque base, salvaciones, habilidades, dotes (de clase, bonus, raciales y elegidas), conjuros por día y conocidos, PX por nivel.
- `packages/reglas/REGLAS-MOTOR.md`: cada regla programada a mano con su fuente.
- **Esta tarea pide explícitamente** casos de referencia: `packages/reglas/casos/*.json` (personaje real → estado esperado según su hoja en el juego) y un script que los compara.

**Aceptación:** al menos tres personajes reales (de Zai, Kmos o Nobody) dan en el motor los mismos atributos, PG, ataque base, salvaciones y habilidades que su hoja en el juego, o la diferencia está corregida o explicada en `REGLAS-MOTOR.md`; cambiar la CON recalcula los PG de todos los niveles.

### T6.5 · Motor: opciones y validación de nivel
- `opcionesNivel` y `validarBuild`: prerrequisitos de dotes (`feat`) y de clases de prestigio (`cls_pres_*`), puntos y rangos máximos de habilidad, conjuros elegibles y mejora de atributo; penalización por multiclase si se confirma (`plan.md` §12); las dotes con lógica especial, en `REGLAS-MOTOR.md`.
- Mide `validarBuild` a nivel 40 (RNF-04) y lo anota en `plan.md` §6.
- Amplía los casos de referencia (pedido) con builds legales e ilegales.

**Aceptación:** una build legal de 1 a 40 pasa; quitar un prerrequisito marca el nivel exacto con el motivo; una clase de prestigio con requisitos sin cumplir no sale en `opcionesNivel`; validar 40 niveles tarda < 100 ms (en móvil o con throttling de CPU ×4).

### T6.6 · Manuales
- `/manual/clases`, `/manual/dotes`, `/manual/conjuros` y `/manual/habilidades`: lista con buscador y filtros, y página por clave con descripción y progresión o prerrequisitos (HU-J12).
- Caché de tablas en IndexedDB por `reglas_rev` (`plan.md` §5.2); descripciones al abrir.
- El job añade los manuales al índice `publico`.

**Aceptación:** como jugador, una clase muestra su progresión desde las tablas; `Ctrl+K` encuentra una dote escrita con una errata; `/manual/dotes/<clave>` abre directamente; cerrar sesión borra la caché; 390 px.

## Fase 7 · Personajes, ficha, objetos e inventario

### T7.1 · Personajes: selector y creación
- Migración de `personajes` (`plan.md` §4.4).
- Selector (HU-J01); crear personaje con un asistente de nivel 1 validado (HU-J02); renombrar y archivar.
- Amplía `comprobar-acceso.ts` (pedido): otro jugador no ve ni edita; un dm lee y no edita.

**Aceptación:** un jugador crea dos personajes y cambia de uno a otro; el asistente no deja guardar un nivel 1 inválido; el script pasa; 390 px.

### T7.2 · Mi personaje y subir de nivel
- Ficha (HU-J03) con el estado del motor y enlaces a los manuales; lo inválido, con motivo y nivel.
- Asistente de subida de nivel (opciones legales y fecha) y deshacer el último nivel.

**Aceptación:** subir del 1 al 3 solo ofrece opciones legales; cambiar la CON recalcula los PG de todos los niveles; desactivar `pg_maximo` en el panel cambia los PG como dice `REGLAS-MOTOR.md`; un cambio de reglas que invalida un nivel lo marca sin borrarlo; 390 px.

### T7.3 · Objetos e inventario
- Migración de `inventario` (`plan.md` §4.4).
- Minicreador (HU-J08): tipo base y solo las propiedades que admite, con subtipo y valor.
- Inventario único (HU-J10) y equipar en huecos válidos (HU-J09).
- Amplía `comprobar-acceso.ts` (pedido).

**Aceptación:** se crean una armadura +3, un objeto con reducción de daño perforante 1/- y otro con +4 a Sigilo; un objeto no entra en un hueco que su tipo base no admite; objetos y componentes salen en la misma lista con buscador; otro jugador no los ve; 390 px.

### T7.4 · Efectos de lo equipado
- Motor: propiedades → CA, atributos, habilidades, salvaciones, ataque y daño, con el apilamiento del juego; el resto se lista (HU-J09); documentado en `REGLAS-MOTOR.md`.
- Amplía los casos de referencia (pedido) con equipo.

**Aceptación:** con dos bonificadores del mismo tipo cuenta el mayor; de tipos distintos, suman; la reducción de daño sale listada sin cálculo; un personaje real con equipo coincide con su hoja del juego.

## Fase 8 · Notas y trasfondo

### T8.1 · Notas y evolución
- Migración de `notas` (`plan.md` §4.4); crear, editar y borrar notas de PNJ y de quest, privadas o visibles para DMs, con enlace opcional a una entrada visible (HU-J13).
- Línea de tiempo (HU-J04).
- Personajes y notas propios en el buscador (índice en el cliente).
- Amplía `comprobar-acceso.ts` (pedido): una nota privada es invisible para dm y admin; una visible para DMs, no.

**Aceptación:** el script pasa; la línea de tiempo mezcla niveles y notas por fecha y filtra por tipo; `Ctrl+K` encuentra una nota propia; 390 px.

### T8.2 · Trasfondo y normas
- Trasfondo en markdown con vista previa (reutiliza el editor de T5.5) dentro de la ficha (HU-J14).
- Sección Normas con las entradas de normas `publico`.

**Aceptación:** un jugador escribe su trasfondo y un dm lo lee; marcar una entrada de normas como `publico` la muestra en Normas a un jugador; 390 px.

### T8.3 · Personajes de todos (DM)
- Lista de los personajes de todos (HU-D04) y, de cada uno, ficha, evolución, inventario y notas visibles, en solo lectura.

**Aceptación:** un dm ve los personajes de dos jugadores con sus datos; no ve las notas privadas; no puede editar (ni en la UI ni por la API); 390 px.

## Fase 9 · Oficios con progreso

### T9.1 · Progreso de oficio
- Migración de `progreso_oficio` (`plan.md` §4.4); aprender habilidades respetando `requiere` y anotar AXP (HU-J11).
- Esquema de receta en `@grimorio/core`: campo opcional `habilidad` (número de la que la desbloquea). Se rellena desde el panel hasta T10.4 y solo con datos de Nobody o de los DMs (`plan.md` §12).
- Amplía `comprobar-acceso.ts` (pedido).

**Aceptación:** aprender una habilidad sin la que requiere se bloquea con el motivo; el AXP persiste; otro jugador no ve el progreso; `validate` y la importación siguen pasando con Encantamiento sin el campo nuevo.

### T9.2 · ¿Qué puedo fabricar? con el personaje
- `oficio-craft` con los componentes del inventario del personaje y sus habilidades; si una receta no tiene el dato de habilidad, se avisa; añadir al inventario desde el simulador; modo libre sin personaje (inventario local, como hoy).

**Aceptación:** con el inventario del caso de T17b de `sdd/legacy/tasks.md` en el personaje y todas las habilidades aprendidas, salen los tres bloques como en la v1; sin una habilidad, sus recetas (si tienen el dato) desaparecen de los dos primeros bloques; 390 px.

## Fase 10 · Panel admin y Novedades

### T10.1 · Admin: usuarios, lista blanca y acceso
- HU-A01: usuarios con rol y estado (cambiar rol, bloquear), lista blanca e interruptor de acceso para miembros del servidor.

**Aceptación:** el admin cambia el rol de una cuenta de prueba y su navegación cambia al recargar; bloquear le corta el acceso; un dm no ve la sección (ni en la UI ni por la API); 390 px.

### T10.2 · Historial de cambios y Novedades
- Migración de `cambios_reglas` y hooks en las colecciones de reglas, `reglas_casa` y `oficios` (`plan.md` §4.3); resumen en lenguaje llano; `reglas_rev`.
- Novedades (HU-J15) con indicador de no leídas; el admin oculta un cambio.
- Amplía `comprobar-acceso.ts` (pedido).

**Aceptación:** cambiar la DC de una receta en el panel crea un cambio con antes, después y origen `panel`, y sale en Novedades para un jugador; una reimportación sin cambios no crea ninguno; un cambio en un oficio `dm` no sale; ocultar un cambio lo quita de Novedades.

### T10.3 · Editor de reglas y reglas de la casa
- HU-A02: buscar una fila, ver `datos_juego` y su capa, editar `ajuste_manual` (formulario de los campos habituales + JSON avanzado validado) y resolver conflictos.
- HU-A03: activar y parametrizar reglas de la casa.

**Aceptación:** un ajuste manual en una dote cambia lo que calcula el motor en la ficha de un personaje y genera una Novedad; resolver un conflicto lo quita de la lista; desactivar `pg_maximo` cambia los PG; 390 px.

### T10.4 · Editor de oficios y recetas
- HU-A04: grupos, recetas, componentes, habilidades y cuerpo, con la validación actual; renombrar un componente migra los inventarios que lo tienen y dice cuántos.

**Aceptación:** una receta nueva sale en el oficio y en Novedades; una receta sin componentes no se guarda; renombrar un componente que está en un inventario lo actualiza y lo informa; 390 px.

## Fase 11 · Planificador

### T11.1 · Planificador
- Migración de `builds` (`plan.md` §4.4); varias builds, duplicar y borrar; editor de 1 a 40 con validación en vivo por nivel (HU-J06), reutilizando el asistente de T7.2.
- Builds propias en el buscador.
- Amplía `comprobar-acceso.ts` (pedido).

**Aceptación:** una build de 40 niveles se valida en vivo sin bloqueo perceptible; un error sale en su nivel con el motivo; otro jugador no ve una build no compartida; 390 px.

### T11.2 · Compartir, adoptar y siguiente nivel
- Compartir por enlace y copiar (HU-J07); adoptar como plan; en Mi personaje, "Siguiente nivel" y desviaciones (HU-J05).

**Aceptación:** otro jugador abre el enlace, ve la build y la copia, y sin el enlace no la encuentra; adoptarla en un personaje muestra su nivel N+1; un nivel subido distinto del plan sale como desviación con el detalle; 390 px.

## Fase 12 · Importar PDF con revisión

### T12.1 · PDF: subida y extracción de texto
- Migración de `importaciones_pdf` (`plan.md` §4.5); aprobar `pdfjs-dist` (en un chunk solo para el admin); subir, extraer y mostrar el texto; detectar PDFs sin texto.

**Aceptación:** subir un PDF de Encantamiento muestra su texto; un PDF escaneado da un aviso; un no admin no accede (ni en la UI ni por la API); el chunk de pdfjs no se descarga con una cuenta jugador.

### T12.2 · PDF: conversión con IA
- Requisito previo: permiso de Nobody para enviar el texto y proveedor elegido (`plan.md` §12, P5).
- Ruta en `pb_hooks` (`esAdmin`): texto + JSON Schema del oficio (generado desde Zod) → modelo → `propuesta`; los errores se guardan; la clave, en una variable de entorno.

**Aceptación:** con clave, un PDF de Encantamiento da una propuesta que valida con Zod; sin clave, la función sale desactivada con el motivo; la clave no aparece en el bundle; un no admin recibe 403.

### T12.3 · PDF: diff y revisión
- Diff en `packages/reglas` (receta, componente y habilidad, campo a campo; contradicciones con datos del juego); pantalla de revisión con Aceptar y Rechazar uno a uno; "Aplicar aceptados" y "Descartar" (HU-A06).

**Aceptación:** un PDF de prueba que cambia dos valores da exactamente dos cambios; aceptar uno y rechazar el otro cambia solo el aceptado, que sale en Novedades con origen `pdf`; descartar deja la BBDD igual; 390 px.
