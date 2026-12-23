# 009 · Grimorio en la app

**Estado:** pendiente · 0 de 6 tareas
**Hito:** no (va después de la demo para Nobody, ADR-15)
**Cambios del 23/12/2026:** la vista de oficio sale a 006/T1 y T3 se queda con el Creador; `Ctrl+K` encuentra también los manuales.

## Objetivo

El Grimorio de los DMs servido desde PocketBase con el nuevo diseño: listas, fichas, Creador, buscador global, fijados y recientes, y la edición de entradas con wikilinks y visibilidad. Al terminar se borra `apps/legacy`.

## Historias

**HU-C02 · Buscador global**
- `Ctrl+K` / `Cmd+K` lo abre desde cualquier pantalla; en móvil hay un botón de búsqueda siempre visible. `Esc` cierra y devuelve el foco.
- Busca en todo lo que el rol puede ver: entradas y sus partes (entradas de historial, bloques de situación, recetas, componentes, blueprints), manuales y lo propio (personajes, builds, notas).
- Tolera tildes, mayúsculas, apóstrofos, prefijos y erratas leves ("aguila" encuentra "Águila"; "draknar", "Drak'Nar"; "lobo terr", "Lobo Terrible").
- Resultados agrupados por tipo, `↑/↓` y `Enter`; vista previa en escritorio.
- Una entrada `dm` con una cadena canario nunca aparece para un jugador: ni en los resultados ni en el fichero de índice que descarga.
- Con el índice cargado, responde en menos de 50 ms.

**HU-D01 · Grimorio servido desde la BBDD**
- Todo lo que hace hoy el Grimorio local funciona sobre PocketBase: listas y filtros en la URL, fichas por tipo, wikilinks y backlinks, PJ con historial navegable, situación por regiones con anexos, lore importado de un hilo, PNJ con secretos, oficios, Creador, palette, fijados y recientes. Los oficios los cubre 006/T1 (ADR-15).
- El comportamiento detallado es el de `spec/legacy/spec.md` (HU-01 a HU-05, HU-10 a HU-14 y Modelo de contenido), salvo lo que cambia esta spec: los datos vienen de PocketBase, se edita en la app y cada entrada tiene visibilidad. El diseño es el nuevo (`/docs/design/`), no el legacy.
- Se acepta reproduciendo los casos de aceptación de T06d, T15, T15b, T15c, T16, T17b y T18 de `spec/legacy/tasks.md` con los datos importados, solo en lo funcional: donde un caso compara con una maqueta legacy, manda `/docs/design/`.

**HU-D02 · Editar entradas**
- Crear y editar desde la app con un editor por tipo: los campos del tipo en un formulario y el cuerpo en markdown con vista previa (en móvil, pestañas Editar / Vista previa).
- Al escribir `[[` se abre un autocompletado de entradas por título, alias o slug, sin tildes; admite `[[slug|texto]]` y `[[slug#anchor]]` con los anchors del destino.
- Valida con el mismo esquema que la importación: un error impide guardar y dice campo y motivo en español; los warnings no bloquean. Un enlace roto se marca en la vista previa.
- Si otro DM guardó la entrada mientras tanto, avisa antes de sobrescribir.
- Una entrada nueva parte de la plantilla de cuerpo de su tipo (p. ej. NPC: "Cómo interpretarlo", "Qué sabe", "Ganchos").
- Lo guardado se ve al momento en listas y fichas; backlinks y buscador se ponen al día en 5 minutos como mucho.

**HU-D03 · Visibilidad**
- Cada entrada es `dm` (por defecto) o `publico`; solo dm y admin la cambian.
- Al pasar a `publico`, el editor lista los enlaces del cuerpo a entradas `dm` y los "Secreto poco conocido" que contiene, y pide confirmación.
- Un jugador nunca recibe una entrada `dm` de la API (lo comprueba `scripts/comprobar-acceso.ts`).

**HU-J16 · Grimorio público**
- Las entradas `publico` se leen con las mismas vistas del Grimorio, sin edición.
- Un enlace a una entrada que el jugador no puede ver se muestra como texto, sin enlace ni pistas de su destino.
