# 002 · Infraestructura · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/`. La estructura del repo y el inventario de lo que se mueve están en `spec/constitution/tech-stack.md` (Estructura del repo) y `spec/constitution/inventario-codigo.md`._

## Workspaces

npm workspaces (`apps/*`, `packages/*`) con un solo `package-lock.json`. `@grimorio/core` y `@grimorio/reglas` exportan TypeScript fuente, sin build propio: los compilan Vite, `tsx` y el bundle de los jobs. ESLint, Prettier y el `tsconfig` base en la raíz.

## Despliegue y operación

- **Coolify** en el VPS, con dos servicios:
  - `web`: build estático de `apps/web`, con vuelta a `index.html` para las rutas de la SPA.
  - `pocketbase`: imagen de `apps/pocketbase/Dockerfile`, volumen persistente en `/pb_data`, healthcheck en `/api/health`.
- Nada en Vercel ni en hosting sin servidor: PocketBase necesita un proceso continuo y disco persistente.
- Dominios propios con HTTPS de Coolify. Despliegue con cada push a `master` (lo hace el humano). PocketBase aplica las migraciones al arrancar; antes de desplegar una migración se hace un backup manual.
- **PocketBase:** `--origins` con el dominio del front; pocos superusuarios (Nobody y el mantenedor) con MFA; el panel `/_/`, si se puede, restringido por IP.
- **Secretos:** credenciales de la app de Discord (y token del bot, si 003/T3 lo elige) en los ajustes de PocketBase o en variables de Coolify; clave de IA en una variable del servicio `pocketbase`; credenciales del bucket en los ajustes de backups de PocketBase; token de superusuario de los scripts en el `.env` local del mantenedor.
- **Backups:** los programados de PocketBase, diarios, a un bucket compatible con S3 fuera del VPS, con retención (RNF-06). `scripts/backup-verificar.ts` descarga el último y lo abre en un PocketBase local. Restauración documentada paso a paso en `README.md` y probada al menos al cerrar T4.
- **Entornos:** local (PocketBase local + `npm run dev`) y producción. Sin entorno de pruebas en el MVP (pregunta 3 de `spec/constitution/roadmap.md` (Preguntas abiertas)).
