# 002 · Infraestructura · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 002`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [ ] | T1 | Monorepo con workspaces | — | Sí |
| [ ] | T2 | PocketBase en local | T1 | No |
| [ ] | T3 | Despliegue en Coolify | T2 | No |
| [ ] | T4 | Backups fuera del VPS | T3 | No |

---

## T1 · Monorepo con workspaces

**Objetivo:** pasar a monorepo sin cambiar lógica: la app v1 sigue igual en `apps/legacy` y `apps/web` nace sin datos.

- npm workspaces según `spec/constitution/tech-stack.md` (Estructura del repo), `spec/constitution/inventario-codigo.md` y `spec/features/002-infraestructura/plan.md` (Workspaces): `apps/legacy` (la app v1 tal cual: `src/`, `index.html`, `vite.config.ts`), `apps/web` (shell mínimo con React y React Router, sin datos ni plugin de contenido), `packages/core`, `packages/reglas` y `scripts/lib`.
- `scraper/` y `scripts/` importan de `@grimorio/core`.
- Scripts en la raíz: `dev` (web), `dev:legacy`, `build`, `lint`, `typecheck`, `validate` y los `scrape:*` actuales.
- `README.md` en la raíz, mínimo: requisitos y cómo arrancar legacy y web en local.
- `.gitignore`: `data/raw/` y las salidas de `apps/*`.
- Sin cambios de lógica: solo movimientos e imports.

**Aceptación:** `lint`, `typecheck`, `validate` y `build` en verde desde la raíz; en `apps/legacy`, `/pj/einar-eriksson`, `/cronica/situacion-gadelica`, `/oficio/encantamiento`, `/creador/criaturas` y `Ctrl+K` funcionan como antes (Playwright); el build de `apps/web` no contiene "Sir Wellington" ni "Tinta ferrogálica"; `git diff -M --stat` muestra los movimientos como renombrados.

## T2 · PocketBase en local

**Objetivo:** PocketBase arrancable en local, con la primera migración y la imagen que se desplegará.

- `apps/pocketbase/`: `Dockerfile` (PocketBase con versión fijada + Node LTS), `pb_migrations/`, `pb_hooks/`; `npm run pb` lo arranca en local con un `pb_data` ignorado por git.
- Primera migración: `users`, `lista_blanca` y `ajustes`, con los campos y reglas de `spec/features/003-acceso-discord/plan.md` (Modelo de datos).
- Aprobar la dependencia `pocketbase` (SDK).
- `README.md`: arrancar PocketBase en local y crear el superusuario.

**Aceptación:** desde un `pb_data` vacío, `npm run pb` aplica la migración y el panel muestra las tres colecciones con las reglas de `spec/features/003-acceso-discord/plan.md` (Modelo de datos); la imagen de `apps/pocketbase` se construye sin errores.

## T3 · Despliegue en Coolify

**Objetivo:** `web` y `pocketbase` en producción, con HTTPS y despliegue por push.

- Servicios `web` (build estático de `apps/web`, con vuelta a `index.html`) y `pocketbase` (imagen, volumen en `/pb_data`, healthcheck), dominios con HTTPS, `--origins` con el dominio del front; superusuarios de Nobody y del mantenedor con MFA (`spec/features/002-infraestructura/plan.md` (Despliegue y operación)).
- Despliegue con cada push a `master`.
- `README.md`: cómo se despliega y qué variables y secretos hay (sin valores).

**Aceptación:** las dos URLs responden por HTTPS; un registro creado antes de reiniciar `pocketbase` sigue después; una petición desde otro origen la rechaza CORS; el bundle desplegado no contiene cadenas de `content/`.

## T4 · Backups fuera del VPS

**Objetivo:** backups automáticos fuera del VPS y una restauración probada, antes de meter datos reales (P12).

- Bucket compatible con S3 fuera del VPS; backups programados de PocketBase, diarios y con retención (RNF-06).
- `scripts/backup-verificar.ts`: descarga el último backup, lo abre en un PocketBase local y cuenta colecciones y registros.
- `README.md`: restauración paso a paso.

**Aceptación:** hay un backup en el bucket (programado o forzado); restaurarlo en local da las mismas colecciones y registros; la restauración sale siguiendo solo el README.
