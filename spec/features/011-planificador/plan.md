# 011 · Planificador · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/`. Los helpers de las reglas de acceso están en `spec/constitution/tech-stack.md` (Reglas de acceso); `NivelElegido`, `AltaPersonaje` y `validarBuild`, en `spec/features/004-reglas-motor-manuales/plan.md` (Niveles y alta y Motor de reglas)._

## Modelo de datos

**`builds`**: `owner`, `nombre`, `descripcion`, `raza`, `atributos_base`, `niveles` (json, 1–40, sin fecha), `compartida` (bool).

| Regla | Pseudocódigo |
|---|---|
| list | `owner = auth.id \|\| esDM` |
| view | `owner = auth.id \|\| esDM \|\| (logueado && compartida = true)` |
| create | `logueado && body.owner = auth.id` |
| update / delete | `owner = auth.id` |

El enlace compartido es la URL con el id de la build: se puede ver, no listar. Si también sin sesión: pregunta 10 de `spec/constitution/roadmap.md` (Preguntas abiertas).

La migración de `builds` (T1) añade también la relación `personajes.plan` → `builds` (`spec/features/005-personajes/plan.md` (Modelo de datos)).

## Plan y desviaciones

Adoptar y comparar con el plan es comparar dos listas de `NivelElegido` (ADR-08). Con un alta, los niveles 1 a `alta.hasta_nivel` se comparan con el plan solo por clase (`alta.clases`) y por el estado final.
