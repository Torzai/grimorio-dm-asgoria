# 006 · Oficios · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 006`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [ ] | T1 | Oficios: colección, importación y vista | 003/T2, 001/T2 | Sí |
| [ ] | T2 | Progreso de oficio | T1, 005/T4 | Sí |
| [ ] | T3 | ¿Qué puedo fabricar? con el personaje | T2 | Sí |

T1 se hace antes que 005/T4, que guarda componentes de `oficios` en el inventario.

---

## T1 · Oficios: colección, importación y vista

**Objetivo:** Encantamiento en la BBDD y su vista para jugadores, antes del Grimorio (ADR-15).

- Migración de `oficios` (campos y reglas de `spec/features/006-oficios/plan.md` (Modelo de datos)), con índice único de `slug`; hook de `editado_en` y `editado_por`.
- `scripts/importar-contenido.ts` nace aquí, solo para oficios (`spec/features/006-oficios/plan.md` (Importación de oficios)): `validate` antes; upsert por slug; respeta lo editado en la app; `--simular`; informe final (creados, actualizados, sin cambios y saltados con motivo). 008/T2 lo amplía a las entradas.
- Token de superusuario en `.env` (ignorado).
- Vista de oficio (cuatro pestañas) leyendo `oficios`; "¿Qué puedo fabricar?" con inventario local hasta T3.
- Amplía `comprobar-acceso.ts` (pedido): un oficio `dm` es invisible para un jugador.

**Aceptación:** Encantamiento importado como `publico`; relanzar sin cambios modifica 0 registros; como jugador, se cumplen los casos de aceptación de T17b de `spec/legacy/tasks.md` en lo funcional (el de la palette, "Polvo de zafiro", lo cubre 009/T4); 390 px.

## T2 · Progreso de oficio

**Objetivo:** cada personaje aprende habilidades de oficio, respetando lo que requieren, y anota su AXP (HU-J11).

- Migración de `progreso_oficio` (`spec/features/006-oficios/plan.md` (Modelo de datos)); aprender habilidades respetando `requiere` y anotar AXP (HU-J11).
- Esquema de receta en `@grimorio/core`: campo opcional `habilidad` (número de la que la desbloquea). Se rellena desde el panel hasta 007/T4 y solo con datos de Nobody o de los DMs (pregunta 6 de `spec/constitution/roadmap.md` (Preguntas abiertas)).
- Amplía `comprobar-acceso.ts` (pedido).

**Aceptación:** aprender una habilidad sin la que requiere se bloquea con el motivo; el AXP persiste; otro jugador no ve el progreso; `validate` y la importación siguen pasando con Encantamiento sin el campo nuevo.

## T3 · ¿Qué puedo fabricar? con el personaje

**Objetivo:** el simulador usa el inventario y las habilidades del personaje (HU-J11).

- `oficio-craft` con los componentes del inventario del personaje y sus habilidades; si una receta no tiene el dato de habilidad, se avisa; añadir al inventario desde el simulador; modo libre sin personaje (inventario local, como hoy).

**Aceptación:** con el inventario del caso de T17b de `spec/legacy/tasks.md` en el personaje y todas las habilidades aprendidas, salen los tres bloques como en la v1; sin una habilidad, sus recetas (si tienen el dato) desaparecen de los dos primeros bloques; 390 px.
