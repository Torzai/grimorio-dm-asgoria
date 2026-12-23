# 006 · Oficios · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/`. Los helpers de las reglas de acceso están en `spec/constitution/tech-stack.md` (Reglas de acceso)._

## Modelo de datos

**`oficios`**

| Campo | Tipo | Notas |
|---|---|---|
| `slug` (único), `titulo`, `resumen`, `fuente` | text | |
| `grupos` | json | Grupos → recetas → componentes, con la forma de hoy (`spec/legacy/spec.md` (Modelo de contenido › Oficio: recetas, componentes y habilidades)) |
| `habilidades` | json | `numero`, `nivel`, `nombre`, `requiere`, `axp`, `descripcion` |
| `cuerpo` | text (markdown) | Tiradas y notas |
| `visibilidad` | select `dm` \| `publico` | Por defecto `publico`: los jugadores lo usan |
| `importado_en` | date | Última importación que lo escribió |
| `editado_en`, `editado_por` | date, relation → `users` | Los pone un hook en todo guardado que no sea de la importación |

`importado_en`, `editado_en` y `editado_por` no estaban en la v2 para `oficios`: se añaden para que la importación pueda saltar lo editado en la app (P2), igual que con `entradas` (`spec/features/008-grimorio-importacion/plan.md` (Modelo de datos)).

Reglas: list / view `esDM || (logueado && visibilidad = "publico")` · create / update / delete `esAdmin`. El catálogo de componentes, los totales y "¿Qué puedo fabricar?" se calculan en el cliente con `@grimorio/reglas`: es rápido y no cruza datos.

Cada alta, cambio o baja en `oficios` la registra un hook en `cambios_reglas` (`spec/features/007-admin-novedades/plan.md` (Modelo de datos)). Quién edita oficios: pregunta 14 de `spec/constitution/roadmap.md` (Preguntas abiertas).

**`progreso_oficio`**: `personaje`, `oficio`, `habilidades` (json: números aprendidos), `axp` (int). Índice único (`personaje`, `oficio`).

Reglas de `progreso_oficio`, las mismas que las de `inventario` (`spec/features/005-personajes/plan.md` (Modelo de datos)): list / view `dueñoPJ || esDM` · create / update / delete `dueñoPJ` (al crear, el personaje es del usuario).

## Importación de oficios

`scripts/importar-contenido.ts` nace en T1 solo con la parte de oficios del flujo de `spec/constitution/tech-stack.md` (Importación de contenido): `content/oficio/*.md`, upsert por slug, `publico` al crear y sin cambiar la visibilidad de uno que ya existe, y salta lo editado en la app (`editado_en > importado_en`). 008/T2 lo amplía a las entradas (ADR-15).

## Vista de oficio

Lee `oficios/{id}` y calcula con `@grimorio/reglas` (`spec/constitution/tech-stack.md` (Lectura)). Adapta las pestañas de oficio de la v1 (`spec/constitution/inventario-codigo.md`): en T1, "¿Qué puedo fabricar?" usa un inventario local, como hoy; en T3 pasa al inventario del personaje, y el modo libre sin personaje se conserva.
