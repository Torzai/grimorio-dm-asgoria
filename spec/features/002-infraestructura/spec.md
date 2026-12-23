# 002 · Infraestructura

**Estado:** pendiente · 0 de 4 tareas
**Hito:** Demo para Nobody

## Objetivo

El repo como monorepo con workspaces, PocketBase en local y en producción (Coolify, HTTPS) y backups fuera del VPS con una restauración probada, todo antes de meter datos reales. La app v1 sigue funcionando en local mientras tanto.

## Requisitos

No tiene historias de usuario. Aplican (texto completo en `spec/constitution/mission.md`):

- **P1 · La visibilidad la garantiza el servidor:** `apps/web` nace sin datos; las colecciones y sus reglas viven en migraciones versionadas; en producción el panel de PocketBase es para datos, no para esquema ni reglas.
- **P5 · Datos privados:** ningún secreto ni dato en bruto en el repo (`.env*`, `scraper/auth.json`, `scraper/raw/`, `data/raw/` en `.gitignore`); los secretos de producción, en Coolify o en los ajustes de PocketBase.
- **P8 · Dependencias cerradas:** el SDK `pocketbase` se aprueba en T2.
- **P12 · Operación heredable:** `README.md` para el mantenedor; backups automáticos fuera del VPS antes de datos reales, con una restauración probada.
- **RNF-05:** solo HTTPS; PocketBase acepta peticiones solo desde el dominio del front (CORS).
- **RNF-06:** backup diario fuera del VPS, retención ≥ 30 días, restauración probada (pérdida máxima: 24 h).
- **RNF-09:** el front desplegado no contiene datos.
