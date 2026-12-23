# 008 · Grimorio: importación

**Estado:** pendiente · 0 de 3 tareas
**Hito:** no (va después de la demo para Nobody, ADR-15)
**Cambios del 23/12/2026:** la colección `oficios` y la primera versión del importador salen a 006/T1; T3 mete en el índice los manuales y los oficios `publico`.

## Objetivo

Todo el contenido actual del Grimorio (PJ del foro, situaciones, lore, NPC, zonas y Creador) en PocketBase, con una importación relanzable que respeta lo editado en la app, y el job que calcula derivados, enlaces y los índices de búsqueda por nivel de visibilidad.

## Requisitos

No tiene historias de usuario: prepara los datos de 009. Aplican (texto completo en `spec/constitution/mission.md`):

- **P1 · La visibilidad la garantiza el servidor:** `entradas` e `indices` con sus cinco reglas en migraciones; lo derivado se genera por nivel y nunca copia texto de una entrada más restringida; el canario `dm` no sale en nada que lea un jugador.
- **P2 · Una sola fuente de verdad:** importar es relanzable, no modifica nada si la fuente no cambió y nunca pisa en silencio lo editado en la app (salvo `--forzar`); lo derivado se puede borrar y regenerar.
- **P5 · Datos privados:** el token de superusuario de los scripts, solo en el `.env` local del mantenedor.
- **P6 · Un único código:** la importación y el job validan con los mismos esquemas Zod de `packages/*`.
- **RNF-02:** búsqueda < 50 ms con el índice cargado y 2.000 documentos.
