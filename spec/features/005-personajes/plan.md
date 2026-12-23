# 005 · Personajes · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/`. Los helpers de las reglas de acceso (`logueado`, `esDM`, `dueñoPJ`) están en `spec/constitution/tech-stack.md` (Reglas de acceso). El motor, `NivelElegido` y `AltaPersonaje` están en `spec/features/004-reglas-motor-manuales/plan.md` (Niveles y alta y Motor de reglas)._

## Modelo de datos

**`personajes`**

| Campo | Tipo | Notas |
|---|---|---|
| `owner` | relation → `users` | |
| `nombre`, `sexo`, `alineamiento`, `deidad` | text | |
| `raza` | text | `clave` de `razas` |
| `atributos_base` | json | FUE, DES, CON, INT, SAB, CAR antes de la raza |
| `alta` | json, opcional | `AltaPersonaje`: solo si el personaje ya existía en el server (HU-J02b) |
| `niveles` | json | Lista de `NivelElegido` con fecha. Con `alta`, empieza en `alta.hasta_nivel + 1` |
| `px` | int | Opcional |
| `plan` | relation → `builds` | Plan adoptado |
| `trasfondo` | text (markdown) | |
| `ficha_foro` | relation → `entradas` (tipo `pj`) | Solo si se decide vincular (pregunta 7 de `spec/constitution/roadmap.md` (Preguntas abiertas)) |
| `archivado` | bool | |

| Regla | Pseudocódigo |
|---|---|
| list / view | `owner = auth.id \|\| esDM` |
| create | `logueado && body.owner = auth.id` |
| update | `(owner = auth.id && owner y ficha_foro no cambian) \|\| (esDM && solo cambia ficha_foro)` |
| delete | `owner = auth.id` |

Dos relaciones apuntan a colecciones que nacen después que `personajes` (T1): `plan` (→ `builds`, de 011/T1) y `ficha_foro` (→ `entradas`, de 008/T1). T1 no las crea: `plan` la añade la migración de 011/T1, y `ficha_foro`, si se decide vincular, una migración posterior a 008/T1.

**`inventario`**: `personaje` (relation), `tipo` (`objeto` \| `componente`), `nombre`, `cantidad` (int ≥ 1); solo objeto: `objeto_base` (clave), `propiedades` (json: `[{ propiedad, subtipo, valor, parametro }]`), `equipado_en` (select con los huecos del juego, o vacío); solo componente: `oficio` (relation → `oficios`), `componente` (clave normalizada del catálogo).

`oficios` y su catálogo de componentes están en `spec/features/006-oficios/plan.md` (Modelo de datos); por eso T4 depende de 006/T1. Renombrar un componente migra los inventarios que lo tienen (007/T4, ADR-09).

Reglas de `inventario`, las mismas que las de `progreso_oficio` (`spec/features/006-oficios/plan.md` (Modelo de datos)): list / view `dueñoPJ || esDM` · create / update / delete `dueñoPJ` (al crear, el personaje es del usuario).

## Alta de un personaje existente

- El alta se guarda en `personajes.alta` como un `AltaPersonaje`; `niveles` sigue desde `alta.hasta_nivel + 1` y desde ahí se sube de nivel con el asistente normal.
- `calcularPersonaje` recibe el alta y `validarAlta` da los avisos, que se muestran sin bloquear el guardado.
- El alta se puede editar mientras el personaje no tenga niveles posteriores.
- En la evolución, el alta es un único hito (`spec/features/010-notas-trasfondo/spec.md`, HU-J04); en las desviaciones del plan, sus niveles solo se comparan por clase y por el estado final (`spec/features/011-planificador/spec.md`, HU-J05).

## Objetos y equipo

Los efectos de las propiedades y el apilamiento los calcula el motor (`spec/features/004-reglas-motor-manuales/plan.md` (Motor de reglas)); se documentan en `REGLAS-MOTOR.md` (T5).
