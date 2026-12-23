# 008 · Grimorio: importación · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 008`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [ ] | T1 | Colecciones del Grimorio | 003/T2 | No |
| [ ] | T2 | Importación del contenido actual | T1, 006/T1 | No |
| [ ] | T3 | Job de derivados e índices | T2, 004/T6 | No |

---

## T1 · Colecciones del Grimorio

**Objetivo:** `entradas` e `indices` en PocketBase, con reglas que un jugador no puede saltarse.

- Migraciones de `entradas` e `indices` (campos y reglas de `spec/features/008-grimorio-importacion/plan.md` (Modelo de datos)), con índice único de `slug`; hook de `editado_en` y `editado_por` en `entradas`, como el de `oficios` (006/T1).
- Amplía `comprobar-acceso.ts` (pedido): una entrada `dm` con canario es invisible para un jugador en list, view, filtros y en el expand de una entrada `publico` que la relaciona; una `publico` es visible; un jugador no crea ni edita, un dm sí; un jugador no descarga el índice `dm`.

**Aceptación:** el script pasa en local y en producción.

## T2 · Importación del contenido actual

**Objetivo:** todo `content/` en `entradas`, con una importación relanzable que respeta lo editado en la app.

- Amplía `scripts/importar-contenido.ts` (nace en 006/T1, solo para oficios) a las entradas, según `spec/constitution/tech-stack.md` (Importación de contenido): upsert por slug; campos comunes a columnas y el resto a `datos`; relaciones en una segunda pasada; respeta `no_importar` y lo editado en la app; opciones nuevas `--solo <tipo>` y `--forzar <slug>`; el informe final cuenta también las entradas.
- `content/README.md`: cómo reimportar.

**Aceptación:** importación completa en local y en producción: 741 `pj`, 7 `cronica`, 3 `lore`, 27 `npc`, 7 `zona` y 1 `creador` en `entradas`, todas `dm`, y Encantamiento sigue en `oficios`, `publico`; relanzar sin cambios modifica 0 registros; una entrada editada en el panel se salta y sale en el informe; `--forzar` la sobrescribe.

## T3 · Job de derivados e índices

**Objetivo:** derivados, enlaces e índices por nivel calculados en el servidor y al día tras cada guardado.

- `apps/pocketbase/jobs/`: derivar e indexar (`spec/features/008-grimorio-importacion/plan.md` (Job de derivados e índices)) con `@grimorio/core` y `@grimorio/reglas`, a partir del `compute()` de `apps/legacy/src/content/vite-plugin-content.ts`; bundle dentro de la imagen.
- El job añade al índice `publico` los manuales (que hasta ahora tenían solo su buscador, 004/T6) y los oficios `publico`.
- Spike del disparo (hook tras guardar + cron de respaldo); la decisión se anota en `spec/features/008-grimorio-importacion/plan.md` (Job de derivados e índices).
- Mide los dos índices comprimidos y lo anota en `spec/constitution/tech-stack.md` (Búsqueda).

**Aceptación:** tras importar, la última actividad de cada PJ y la última actualización de cada situación coinciden con la v1; los backlinks de `casas-nobles-instituciones` coinciden con la v1; editar una entrada en el panel actualiza sus enlaces y los índices en 5 minutos como mucho; el índice `publico` descargado con un token de jugador no contiene el canario; `comprobar-acceso.ts` pasa.
