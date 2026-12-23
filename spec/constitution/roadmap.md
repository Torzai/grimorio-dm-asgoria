# Roadmap · Grimorio (Asgoria)

> Versión 2 (23/12/2026), repartida por features el mismo día. Las tareas v1 están en `spec/legacy/tasks.md`.
> Orden, estado y preguntas abiertas. Cada feature tiene su carpeta en `spec/features/`; las tareas se numeran dentro de cada una (`005/T3` es la T3 de la feature 005).

## Features

El orden de la tabla es el orden de trabajo.

| # | Feature | Tareas | Hito | Estado |
|---|---|---|---|---|
| 001 | [Diseño](../features/001-diseno/spec.md) | 2 | Demo | En curso · 001/T1 hecha · siguiente: 001/T2 |
| 002 | [Infraestructura](../features/002-infraestructura/spec.md) | 4 | Demo | Pendiente |
| 003 | [Acceso con Discord](../features/003-acceso-discord/spec.md) | 3 | Demo | Pendiente |
| 004 | [Reglas, motor y manuales](../features/004-reglas-motor-manuales/spec.md) | 6 | Demo | Pendiente |
| 005 | [Personajes](../features/005-personajes/spec.md) | 5 | Demo | Pendiente |
| 006 | [Oficios](../features/006-oficios/spec.md) | 3 | Demo | Pendiente |
| 007 | [Admin y Novedades](../features/007-admin-novedades/spec.md) | 4 | Demo | Pendiente |
| — | **Hito «Demo para Nobody»** | — | — | Pendiente |
| 008 | [Grimorio: importación](../features/008-grimorio-importacion/spec.md) | 3 | — | Pendiente |
| 009 | [Grimorio en la app](../features/009-grimorio-app/spec.md) | 6 | — | Pendiente |
| 010 | [Notas y trasfondo](../features/010-notas-trasfondo/spec.md) | 3 | — | Pendiente |
| 011 | [Planificador](../features/011-planificador/spec.md) | 2 | — | Pendiente |
| 012 | [Importar PDF](../features/012-importar-pdf/spec.md) | 3 | — | Pendiente |

44 tareas en total. Por qué la demo va antes que el Grimorio: ADR-15 en `spec/constitution/tech-stack.md` (Decisiones).

Salvedades al orden, que permiten las dependencias de cada `tasks.md`:
- 004/T1 y 004/T2 se pueden adelantar: no necesitan PocketBase.
- 006/T1 va antes que 005/T4: el inventario guarda componentes de `oficios`.

Ninguna tarea usa `spec/legacy/design/`. Las de UI dependen, directa o indirectamente, de 001/T1, y las que tienen pantallas de 001/T2, de 001/T2.

## Hito «Demo para Nobody»

Al cerrar 007 tiene que poder enseñarse, con la lista blanca:

1. Entrar con Discord (003).
2. Los manuales, con los cambios de Asgoria (004).
3. Dar de alta un PJ real y ver su ficha con PG máximos (005/T3, 005/T2).
4. Crear y equipar objetos (005/T4, 005/T5).
5. Encantamiento con progreso y "¿Qué puedo fabricar?" desde el inventario del personaje (006).
6. Como admin, editar una receta o un ajuste de regla y verlo en Novedades (007).

## Estado

Al 23/12/2026.

- **Hecho:** la re-especificación del 23/12/2026: constitución, spec, plan y tasks v2 para la app web con roles, con el inventario del código; los documentos v1 y sus maquetas, sin modificar, hoy en `spec/legacy/`. Se aceptó con los documentos v1 intactos, cada decisión del encargo en la spec o el plan, lo fuera del MVP marcado y nada fuera de la documentación cambiado. Su reparto en esta estructura por features, con ADR-15 (la demo antes que el Grimorio) y HU-J02b (alta de un personaje existente), el mismo día (`Spec: 000`). 001/T1 (23/12/2026): la referencia visual «Grimorio moderno» en `/docs/design/` (tokens con contraste medido en los dos temas, componentes y maquetas a 390 y 1280 px); dirección aprobada por el humano el mismo día.
- **Siguiente:** 001/T2 · Referencias visuales del resto de pantallas. Con 001/T1 hecha, las tareas de UI que no esperan a T2 ya pueden fijar estilo con `/docs/design/`.
- **Pendiente:** 001/T2 y las features 002 a 012 (43 tareas).
- **Código existente:** la app local v1 (Grimorio de solo lectura con el contenido en el bundle), sin cambios. El Creador (T18 de `spec/legacy/tasks.md`) ya está commiteado.
- **Contenido listo para importar:** 741 PJ del foro, 7 situaciones por región, 3 entradas de lore (cosmología, casas nobles e instituciones, normas DM), 27 NPC, 7 zonas, 1 oficio (Encantamiento) y 1 paleta del Creador (Criaturas).

## Historias → feature

| Historia | Título | Feature |
|---|---|---|
| HU-C01 | Entrar con Discord | 003 |
| HU-C02 | Buscador global | 009 |
| HU-C03 | Navegación por rol | 003 |
| HU-J01 | Varios personajes | 005 |
| HU-J02 | Crear personaje y subir de nivel | 005 |
| HU-J02b | Dar de alta un personaje que ya existe | 005 |
| HU-J03 | Mi personaje | 005 |
| HU-J04 | Evolución | 010 |
| HU-J05 | Siguiente nivel según el plan | 011 |
| HU-J06 | Planificador "quiero hacerme…" | 011 |
| HU-J07 | Compartir y adoptar | 011 |
| HU-J08 | Minicreador de objetos | 005 |
| HU-J09 | Equipar y efectos en la ficha | 005 |
| HU-J10 | Inventario | 005 |
| HU-J11 | Oficios | 006 |
| HU-J12 | Manuales | 004 |
| HU-J13 | Notas de PNJ y quests | 010 |
| HU-J14 | Trasfondo y normas | 010 |
| HU-J15 | Novedades | 007 |
| HU-J16 | Grimorio público | 009 |
| HU-D01 | Grimorio servido desde la BBDD | 009 |
| HU-D02 | Editar entradas | 009 |
| HU-D03 | Visibilidad | 009 |
| HU-D04 | Personajes de los jugadores | 010 |
| HU-D05 | Pendiente de definir | Sin feature (ver abajo) |
| HU-A01 | Usuarios y acceso | 007 |
| HU-A02 | Reglas y clases | 007 |
| HU-A03 | Reglas de la casa | 007 |
| HU-A04 | Oficios y recetas | 007 |
| HU-A05 | Historial de cambios y Novedades | 007 |
| HU-A06 | Importar un PDF con revisión | 012 |

**HU-D05 sigue sin definir:** el resto de la parte DM no está especificado (pregunta 1). Cuando se decida, será una feature nueva.

## Preguntas abiertas

Entre paréntesis, la feature a la que afecta cada una.

1. **Parte DM**: ¿qué más necesita? No está definido. Por preguntar a los DMs, sin decidir: notas de DM sobre un personaje, ver quién subió de nivel hace poco, preparar quests o sesiones, ¿se mantienen los tipos `comando` y `sesion` (hoy sin contenido)? (HU-D05; 008 y 009)
2. **Discord**: ids de Zai, Kmos y Nobody; id del servidor de Asgoria; quién crea y es dueño de la app de Discord; ¿se puede añadir un bot al servidor para comprobar la membresía? (003)
3. **Infraestructura**: proveedor y tamaño del VPS, dominio, quién administra Coolify; proveedor del bucket de backups (la retención mínima la fija RNF-06); ¿hace falta un entorno de pruebas? (002)
4. **Fuentes de Asgoria**: ¿hak y TLK del server facilitados por Nobody, o la caché de NWSync del cliente? ¿Orden de los hak? ¿Cada cuánto cambian? (004)
5. **Reglas**: ¿Asgoria aplica la penalización de PX por multiclase? ¿Hay más reglas de la casa además de PG al máximo? (004)
6. **Oficios**: ¿qué habilidad desbloquea cada receta? ¿Cómo se calcula el nivel del oficio (el "nivel de encantador" de las tiradas) y qué relación tiene con el AXP? ¿Se muestra la tirada del personaje contra la DC? (006)
7. **PJ del foro**: ¿siguen siendo solo `dm`? ¿Se vinculan a un personaje de la app (`ficha_foro`) y, si es así, ve su dueño el historial del foro? (005 y 008)
8. **Zonas**: ¿`dm` o `publico` por defecto? (Propuesta: `dm`.) (008)
9. **Reglas ocultas**: ¿hay clases, dotes o reglas del server que los jugadores no deban ver? Hoy todas las reglas se leen con sesión. (004)
10. **Compartir builds**: ¿también sin sesión? (MVP: con sesión.) (011)
11. **Fijados y recientes**: ¿solo en el dispositivo o sincronizados por usuario? (009)
12. **IA**: proveedor, modelo, coste y permiso de Nobody para enviar el texto de sus PDFs. (012)
13. **Normas para jugadores**: ¿quién las escribe? En el repo solo existe "Ampliación de reglas para DMs". (010)
14. **Edición de oficios**: ¿solo el admin o también los DMs? (Propuesta: solo el admin.) (007)
