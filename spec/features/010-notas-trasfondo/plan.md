# 010 · Notas y trasfondo · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/`. Los helpers de las reglas de acceso (`esDM`, `dueñoPJ`) están en `spec/constitution/tech-stack.md` (Reglas de acceso); `personajes`, con `trasfondo` y `alta`, en `spec/features/005-personajes/plan.md` (Modelo de datos)._

## Modelo de datos

**`notas`**: `personaje`, `tipo` (`pnj` \| `quest`), `titulo`, `cuerpo` (markdown), `fecha`, `visibilidad` (`privada` \| `dm`; por defecto `privada`), `entrada` (relation → `entradas`, opcional).

Reglas: list / view `dueñoPJ || (esDM && visibilidad = "dm")` · create / update / delete `dueñoPJ`.

## Evolución

La línea de tiempo mezcla los `niveles` del personaje (con su fecha) y sus `notas`. Si el personaje tiene `alta`, el primer hito es "Alta en nivel N", con `alta.hasta_nivel` y `alta.fecha_alta` (`spec/features/004-reglas-motor-manuales/plan.md` (Niveles y alta)).

## Normas para jugadores

Quién las escribe: pregunta 13 de `spec/constitution/roadmap.md` (Preguntas abiertas).
