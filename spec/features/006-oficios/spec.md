# 006 · Oficios

**Estado:** pendiente · 0 de 3 tareas
**Hito:** Demo para Nobody
**Cambios del 23/12/2026:** nueva T1 (colección `oficios`, su importación y la vista de oficio, que salen del Grimorio por ADR-15).

## Objetivo

Encantamiento (y los oficios que vengan) en la BBDD y consultable por los jugadores; el progreso de cada personaje en cada oficio; y "¿Qué puedo fabricar?" con sus habilidades y los componentes de su inventario.

## Historias

**HU-J11 · Oficios**
- Progreso por personaje y oficio: habilidades aprendidas (respetando lo que cada una requiere) y AXP.
- Consulta del oficio como en el Grimorio actual: recetas, componentes, habilidades y tiradas.
- "¿Qué puedo fabricar?" con las habilidades del personaje y los componentes de su inventario: "Puedes hacer ya", "Encadenando" y "Te falta poco", con la lógica actual de Encantamiento.
- Una receta que pide una habilidad no aprendida no sale en los dos primeros bloques. Hoy las recetas no dicen qué habilidad las desbloquea (pregunta 6 de `spec/constitution/roadmap.md` (Preguntas abiertas)): mientras falte el dato, el simulador lo avisa.
