# 010 · Notas y trasfondo · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 010`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [ ] | T1 | Notas y evolución | 005/T2, 009/T4 | Sí |
| [ ] | T2 | Trasfondo y normas | T1, 009/T5 | Sí |
| [ ] | T3 | Personajes de todos (DM) | T1, 005/T5 | Sí |

---

## T1 · Notas y evolución

**Objetivo:** notas de PNJ y de quest por personaje, privadas o para DMs, y la línea de tiempo del personaje (HU-J13, HU-J04).

- Migración de `notas` (`spec/features/010-notas-trasfondo/plan.md` (Modelo de datos)); crear, editar y borrar notas de PNJ y de quest, privadas o visibles para DMs, con enlace opcional a una entrada visible (HU-J13).
- Línea de tiempo (HU-J04).
- Personajes y notas propios en el buscador (índice en el cliente).
- Amplía `comprobar-acceso.ts` (pedido): una nota privada es invisible para dm y admin; una visible para DMs, no.

**Aceptación:** el script pasa; la línea de tiempo mezcla niveles y notas por fecha y filtra por tipo; `Ctrl+K` encuentra una nota propia; 390 px.

## T2 · Trasfondo y normas

**Objetivo:** el trasfondo del personaje dentro de la app y las normas públicas para jugadores (HU-J14).

- Trasfondo en markdown con vista previa (reutiliza el editor de 009/T5) dentro de la ficha (HU-J14).
- Sección Normas con las entradas de normas `publico`.

**Aceptación:** un jugador escribe su trasfondo y un dm lo lee; marcar una entrada de normas como `publico` la muestra en Normas a un jugador; 390 px.

## T3 · Personajes de todos (DM)

**Objetivo:** los DMs ven en solo lectura los personajes de todos los jugadores (HU-D04).

- Lista de los personajes de todos (HU-D04) y, de cada uno, ficha, evolución, inventario y notas visibles, en solo lectura.

**Aceptación:** un dm ve los personajes de dos jugadores con sus datos; no ve las notas privadas; no puede editar (ni en la UI ni por la API); 390 px.
