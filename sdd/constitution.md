# Constitución — Grimorio (Asgoria)

> Documento rector. Spec, plan y tasks lo respetan. Si una tarea choca con él, se para y se consulta al humano.
> Versión 2 (23/12/2026). La versión 1 (app local de solo lectura para DMs) está en `sdd/legacy/constitution.md` y ya no rige.

## 1. Propósito

Una sola app web con roles (**jugador**, **dm**, **admin**) para el servidor de rol Asgoria (Neverwinter Nights: Enhanced Edition, D&D 3.5):

- Los **jugadores** llevan sus personajes validados por las reglas del server, planifican builds, crean objetos, gestionan inventario y oficios y consultan los manuales.
- Los **DMs** tienen el Grimorio (lore, NPCs, casas, situación por regiones, PJs del foro, normas DM, Creador), lo editan y ven los personajes de todos.
- El **admin** (Nobody, dueño del server) mantiene usuarios, reglas, clases, oficios y recetas.

Todo se usa y se edita desde el navegador, primero en el móvil. Fuera del mantenedor técnico, nadie necesita Node ni git.

## 2. Principios no negociables

Cada principio dice cómo se verifica.

### P1 — La visibilidad la garantiza el servidor
- Ningún dato restringido (visibilidad `dm`, datos de otro jugador, datos extraídos del juego o del server) viaja en el bundle, en chunks estáticos ni en ficheros públicos. El front desplegado no contiene datos.
- Todo dato se sirve desde PocketBase tras el login y lo filtran las reglas de acceso de su colección. Ocultar algo con un `if` en el cliente no es control de acceso.
- Lo derivado (índices de búsqueda, resúmenes, enlaces) se genera por nivel de visibilidad y nunca copia texto de una entrada más restringida que aquella donde se guarda.
- Las colecciones y sus reglas de acceso viven en migraciones versionadas (`apps/pocketbase/pb_migrations/`). En producción, el panel de PocketBase se usa para datos, no para cambiar esquema ni reglas.
- **Se verifica:** el build del front no contiene cadenas de `content/` ni el canario `dm`; `scripts/comprobar-acceso.ts` pasa con cuentas jugador, dm y admin; toda colección nueva declara sus cinco reglas (list, view, create, update, delete).

### P2 — Una sola fuente de verdad
- PocketBase es la única fuente de verdad de contenido, reglas y datos de jugador.
- `content/`, `scraper/` y `data/reglas/` son fuentes de **importación**. Importar es relanzable y nunca pisa en silencio lo editado en la app: lo salta y lo informa, salvo orden explícita (`--forzar`).
- Lo derivado se puede borrar y regenerar sin perder nada.
- **Se verifica:** relanzar una importación sin cambios en la fuente no modifica ningún registro; una entrada editada en la app sobrevive a una reimportación.

### P3 — La IA propone, un humano decide
- Ninguna salida de un modelo de IA se escribe en la BBDD sin que un admin acepte cada cambio, uno a uno, en una pantalla de revisión.
- La salida se valida con el esquema Zod antes de mostrarse; lo que no valida se descarta y se explica.
- Las claves de API solo existen en el servidor.
- **Se verifica:** el flujo de importación de PDF no tiene ningún camino que escriba en la BBDD sin decisiones registradas; la clave no aparece en el bundle.

### P4 — Mobile-first
- Cada pantalla se diseña y se comprueba primero a **390 px** y después en escritorio (1280–1920 px).
- Sin scroll horizontal a 390 px; objetivos táctiles de 44 × 44 px como mínimo; todo lo que tiene atajo de teclado tiene también un control visible.
- **Se verifica:** la comprobación de toda tarea de UI incluye 390 px.

### P5 — Datos privados
- Los datos extraídos del juego y del server (2DA, TLK, hak, manuales, PDFs de Nobody) solo viven en este repo privado y en la BBDD. No se publican, no se redistribuyen y no se sirven sin login. Enviarlos a un servicio externo (p. ej. un modelo de IA) requiere el permiso previo del admin del server.
- De cada usuario se guarda lo mínimo para el login: id de Discord, nombre visible y avatar. El email, si PocketBase lo pide, nunca se muestra. Ni mensajes privados ni datos de terceros.
- Las notas privadas de un jugador no las lee nadie más desde la app, tampoco DMs ni admin.
- Repo privado. Ningún secreto en el repo: `.env*`, `scraper/auth.json`, `scraper/raw/` y `data/raw/` van en `.gitignore`; los secretos de producción viven en Coolify o en los ajustes de PocketBase.
- **Se verifica:** `git status` sin secretos ni datos en bruto; reglas de `notas` comprobadas con `scripts/comprobar-acceso.ts`.

### P6 — Validado con un único código, sin inventar reglas
- Los esquemas Zod viven en `packages/core` (contenido) y `packages/reglas` (reglas, niveles, objetos, oficios) y los usan el cliente, la importación y los jobs.
- Lo que el motor calcula sale de las tablas extraídas del juego (con los cambios de Asgoria) o de reglas de la casa configuradas en la BBDD. Lo que se programa a mano (reglas del juego que no están en tablas) se documenta en `packages/reglas/REGLAS-MOTOR.md` con su fuente.
- No se inventan reglas, clases, dotes ni oficios. Si falta un dato, se pregunta.
- **Se verifica:** cada regla programada a mano tiene su entrada en `REGLAS-MOTOR.md`.

### P7 — Diseño por tokens, accesible
- La referencia visual es `/sdd/design/`, que entrega la tarea T1.1. `/sdd/legacy/design/` es histórico: ninguna tarea lo usa. Hasta que T1.1 esté hecha, las tareas de UI no fijan estilo.
- Colores, tipografías, espaciados y radios salen de tokens CSS. Prohibidos los hex sueltos en componentes.
- Contraste AA (4.5:1 en texto normal), foco visible, `<button>` y `<a>` reales, `aria-label` en botones de solo icono, navegación principal usable con teclado.
- Sin librerías de componentes pesadas (MUI, Ant, Chakra…).

### P8 — Simplicidad y dependencias cerradas
- El stack lo fija `plan.md`. Añadir una dependencia de runtime se justifica en la tarea y lo aprueba el humano.
- Código propio pequeño y legible antes que una librería para algo trivial.

### P9 — Calidad de código
- TypeScript `strict`. Prohibido `any`: `unknown` y narrowing.
- Código, identificadores y comentarios en **inglés**. UI, contenido y esquema de datos (colecciones, campos, frontmatter) en **español**.
- La lógica pura (esquemas, motor, derivados, búsqueda) va en `packages/*`, sin React ni PocketBase.
- ESLint + Prettier sin errores ni warnings.
- **No se escriben tests automáticos salvo que la tarea lo pida explícitamente.**

### P10 — Verificación
- Una tarea se cierra con `lint`, `typecheck` y `build` en verde y con la comprobación que pide su criterio de aceptación:
  - en el navegador, a 390 px y en escritorio, a mano o navegando con Playwright (sin escribir specs salvo que la tarea lo pida);
  - si toca colecciones, contra la API con cuentas jugador, dm y admin.

### P11 — Flujo SDD
- Constitución → spec → plan → tasks. **Una tarea por sesión.**
- El agente **nunca hace commit ni push**: deja el diff y propone el mensaje (Conventional Commits). El humano revisa y commitea. Desplegar es un push del humano a `master`.
- El agente no amplía el alcance; lo que vea fuera lo anota como propuesta.
- Al cerrar una tarea se marcan sus casillas en `tasks.md` y se pone al día el apartado Estado de `spec.md`.

### P12 — Operación heredable
- `README.md` en la raíz, para el mantenedor: arrancar en local, desplegar, importar contenido, extraer reglas, backups y restauración.
- Backups automáticos fuera del VPS desde antes de meter datos reales, con una restauración probada.
- Narradores y jugadores no instalan nada.

## 3. Definición de "hecho" (cualquier tarea)

1. Cumple todos los criterios de aceptación de su tarea en `tasks.md`.
2. `lint`, `typecheck` y `build` en verde; comprobación en el navegador (390 px y escritorio) si hay UI y contra la API con jugador, dm y admin si hay colecciones.
3. No se han escrito tests, salvo los que la tarea pide.
4. No hay cambios fuera de lo que la tarea justifica.
5. Casillas de `tasks.md` y Estado de `spec.md` al día.
6. La respuesta final incluye: resumen, ficheros tocados (ruta completa desde la raíz), cómo verificarlo y mensaje de commit propuesto (Conventional Commits).
