# 004 · Reglas, motor y manuales · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 004`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [ ] | T1 | Fuentes de reglas | — | No |
| [ ] | T2 | Extracción a JSON normalizado | T1, 002/T1 | No |
| [ ] | T3 | Colecciones de reglas e importación | T2, 003/T2 | No |
| [ ] | T4 | Motor: estado del personaje | T3 | No |
| [ ] | T5 | Motor: opciones y validación de nivel y de alta | T4 | No |
| [ ] | T6 | Manuales | T3, 001/T2 | Sí |

T1 y T2 se pueden adelantar: no necesitan PocketBase.

---

## T1 · Fuentes de reglas

**Objetivo:** saber de dónde sale cada tabla, del juego base y de Asgoria, y cómo se extrae, sin meter ningún dato en el repo.

- Base: dónde están los 2DA y el TLK de NWN:EE y cómo se extraen con las utilidades de neverwinter.nim (versión fijada).
- Asgoria, los dos caminos: (a) hak y TLK del server que facilite Nobody; (b) caché de NWSync del cliente tras conectar al server. Para cada uno: ficheros, orden de prioridad (con la fuente de cómo lo aplica el juego) y cómo detectar una versión nueva.
- Pasos en `README.md`; decisión en `spec/features/004-reglas-motor-manuales/plan.md` (Extracción de reglas y Motor de reglas). Ningún dato al repo.

**Aceptación:** tabla con cada 2DA de la lista (`classes`, `cls_atk_*`, `cls_savthr_*`, `cls_feat_*`, `cls_skill_*`, `cls_bfeat_*`, `cls_pres_*`, `feat`, `skills`, `racialtypes`, `race_feat_*`, `spells`, `cls_spgn_*`, `cls_spkn_*`, `exptable`, `baseitems`, `itempropdef`, `iprp_*`) y su origen (base, Asgoria o ambos) por al menos un camino; el mantenedor reproduce la extracción con el README; las preguntas para Nobody, en `spec/constitution/roadmap.md` (Preguntas abiertas).

## T2 · Extracción a JSON normalizado

**Objetivo:** `data/reglas/` con cada tabla efectiva, su capa y su fuente, reproducible.

- `scripts/reglas/extraer.ts`: lanza neverwinter.nim → `data/raw/`; lee 2DA y TLK; aplica la prioridad; resuelve los strref (también los del TLK propio); escribe `data/reglas/<tabla>.json` con capa y fuente por fila e informa de las filas que sobrescribe Asgoria.
- Esquemas Zod de cada tabla normalizada en `packages/reglas`.

**Aceptación:** dos ejecuciones seguidas dan ficheros idénticos; la tabla de clases tiene todas las filas del 2DA efectivo con nombre y descripción resueltos; las filas que cambia Asgoria tienen capa `asgoria` y salen en el informe; `data/raw/` no aparece en `git status`.

## T3 · Colecciones de reglas e importación

**Objetivo:** las reglas en PocketBase, reimportables sin perder los ajustes del admin.

- Migraciones de `clases`, `dotes`, `habilidades`, `razas`, `conjuros`, `objetos_base`, `propiedades_objeto`, `tablas` y `reglas_casa` (con `pg_maximo` activa), según `spec/features/004-reglas-motor-manuales/plan.md` (Modelo de datos).
- `scripts/reglas/importar.ts`: upsert por clave; reemplaza `datos_juego`, respeta `ajuste_manual`, marca `conflicto` e informa.
- Amplía `comprobar-acceso.ts` (pedido): un jugador lee y no escribe; el admin escribe.

**Aceptación:** los recuentos coinciden con `data/reglas/`; relanzar no cambia nada; un `ajuste_manual` en una dote sobrevive a la reimportación y, si en el JSON cambia ese mismo campo, la dote queda en conflicto; el script pasa.

## T4 · Motor: estado del personaje

**Objetivo:** el motor calcula el estado de un personaje, dado nivel a nivel o de alta, igual que su hoja en el juego.

- `packages/reglas`: carga de tablas (fila efectiva), esquemas `NivelElegido` y `AltaPersonaje` y `calcularPersonaje` (con `alta?`): atributos, PG (`pg_maximo`), ataque base, salvaciones, habilidades, dotes (de clase, bonus, raciales y elegidas), conjuros por día y conocidos, PX por nivel.
- `packages/reglas/REGLAS-MOTOR.md`: cada regla programada a mano con su fuente.
- **Esta tarea pide explícitamente** casos de referencia: `packages/reglas/casos/*.json` (personaje real, metido como alta → estado esperado según su hoja en el juego) y un script que los compara.

**Aceptación:** al menos tres personajes reales (de Zai, Kmos o Nobody) dan en el motor los mismos atributos, PG, ataque base, salvaciones y habilidades que su hoja en el juego, o la diferencia está corregida o explicada en `REGLAS-MOTOR.md`; cambiar la CON recalcula los PG de todos los niveles.

## T5 · Motor: opciones y validación de nivel y de alta

**Objetivo:** el motor dice qué es legal en el nivel siguiente y qué falla en una build o en un alta, y dónde.

- `opcionesNivel` y `validarBuild`: prerrequisitos de dotes (`feat`) y de clases de prestigio (`cls_pres_*`), puntos y rangos máximos de habilidad, conjuros elegibles y mejora de atributo; penalización por multiclase si se confirma (pregunta 5 de `spec/constitution/roadmap.md` (Preguntas abiertas)); las dotes con lógica especial, en `REGLAS-MOTOR.md`.
- `validarAlta`: valida un alta en su estado final; solo avisos, con el motivo. `opcionesNivel` funciona tras un alta.
- Mide `validarBuild` a nivel 40 (RNF-04) y lo anota en `spec/features/004-reglas-motor-manuales/plan.md` (Motor de reglas).
- Amplía los casos de referencia (pedido) con builds legales e ilegales.

**Aceptación:** una build legal de 1 a 40 pasa; quitar un prerrequisito marca el nivel exacto con el motivo; una clase de prestigio con requisitos sin cumplir no sale en `opcionesNivel`; validar 40 niveles tarda < 100 ms (en móvil o con throttling de CPU ×4); un alta con más rangos de los que dan sus niveles avisa con la diferencia; tras un alta de nivel 12, `opcionesNivel` da las del 13.

## T6 · Manuales

**Objetivo:** los jugadores consultan clases, dotes, conjuros y habilidades con los cambios de Asgoria, con su propio buscador (HU-J12).

- `/manual/clases`, `/manual/dotes`, `/manual/conjuros` y `/manual/habilidades`: lista con buscador y filtros, y página por clave con descripción y progresión o prerrequisitos (HU-J12).
- Caché de tablas en IndexedDB por `reglas_rev` (`spec/constitution/tech-stack.md` (Lectura)); descripciones al abrir.
- Buscador propio sobre las tablas en caché (`spec/features/004-reglas-motor-manuales/plan.md` (Manuales)); no depende del buscador global.

**Aceptación:** como jugador, una clase muestra su progresión desde las tablas; el buscador de los manuales encuentra una dote escrita con una errata; `/manual/dotes/<clave>` abre directamente; cerrar sesión borra la caché; 390 px.
