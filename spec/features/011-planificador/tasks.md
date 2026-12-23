# 011 · Planificador · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 011`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [ ] | T1 | Planificador | 004/T5, 005/T2, 001/T2, 009/T4 | Sí |
| [ ] | T2 | Compartir, adoptar y siguiente nivel | T1 | Sí |

---

## T1 · Planificador

**Objetivo:** varias builds por cuenta, de 1 a 40, validadas en vivo nivel a nivel (HU-J06).

- Migración de `builds` (`spec/features/011-planificador/plan.md` (Modelo de datos)); varias builds, duplicar y borrar; editor de 1 a 40 con validación en vivo por nivel (HU-J06), reutilizando el asistente de 005/T2.
- Builds propias en el buscador.
- Amplía `comprobar-acceso.ts` (pedido).

**Aceptación:** una build de 40 niveles se valida en vivo sin bloqueo perceptible; un error sale en su nivel con el motivo; otro jugador no ve una build no compartida; 390 px.

## T2 · Compartir, adoptar y siguiente nivel

**Objetivo:** compartir builds por enlace y usarlas como plan de un personaje (HU-J07, HU-J05).

- Compartir por enlace y copiar (HU-J07); adoptar como plan; en Mi personaje, "Siguiente nivel" y desviaciones (HU-J05).

**Aceptación:** otro jugador abre el enlace, ve la build y la copia, y sin el enlace no la encuentra; adoptarla en un personaje muestra su nivel N+1; un nivel subido distinto del plan sale como desviación con el detalle; 390 px.
