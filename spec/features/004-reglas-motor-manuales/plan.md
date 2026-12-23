# 004 · Reglas, motor y manuales · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/`. Los helpers de las reglas de acceso están en `spec/constitution/tech-stack.md` (Reglas de acceso)._

## Modelo de datos

### Tablas del juego

Colecciones `clases`, `dotes`, `habilidades`, `razas`, `conjuros`, `objetos_base`, `propiedades_objeto` y `tablas`. Campos comunes:

| Campo | Tipo | Notas |
|---|---|---|
| `clave` | text, único | Estable entre extracciones (fichero 2DA + fila + etiqueta) |
| `fila` | int | Fila en el 2DA |
| `nombre`, `descripcion` | text | Del TLK, resuelto con la prioridad del juego |
| `datos_juego` | json | Columnas del 2DA y sus subtablas |
| `capa` | select `base` \| `asgoria` | De qué capa sale la fila efectiva |
| `fuente` | text | Fichero y versión (juego base, hak o caché de NWSync) |
| `ajuste_manual` | json | Sobrescritura parcial del admin; gana sobre `datos_juego` |
| `conflicto` | bool | La reimportación cambió algo que tiene ajuste manual |
| `oculta` | bool | Filas vacías o retiradas |

| Colección | 2DA de origen |
|---|---|
| `clases` | `classes` + `cls_atk_*`, `cls_savthr_*`, `cls_feat_*`, `cls_skill_*`, `cls_bfeat_*`, `cls_pres_*`, `cls_spgn_*`, `cls_spkn_*` (como subtablas) |
| `dotes` | `feat` |
| `habilidades` | `skills` |
| `razas` | `racialtypes` + `race_feat_*` |
| `conjuros` | `spells` |
| `objetos_base` | `baseitems` |
| `propiedades_objeto` | `itempropdef` + subtipos de `iprp_*` |
| `tablas` | `exptable` y las tablas de coste y parámetro de `iprp_*` |

Reglas: list / view `logueado` · create / update / delete `esAdmin`. Fila efectiva = `datos_juego` con `ajuste_manual` encima (fusión profunda en `@grimorio/reglas`).

### `reglas_casa`

`clave` (única; una que el motor sabe aplicar: `pg_maximo`), `nombre`, `descripcion`, `activa` (bool), `parametros` (json). Reglas: list / view `logueado` · update `esAdmin` · create / delete `null` (las crea la migración de la tarea que enseña la regla al motor).

Cada alta, cambio o baja en las tablas del juego y en `reglas_casa` la registra un hook en `cambios_reglas` (`spec/features/007-admin-novedades/plan.md` (Modelo de datos)).

## Niveles y alta

Esquemas Zod en `@grimorio/reglas`, no colecciones.

**`NivelElegido`**, la misma forma en `personajes.niveles` (005, con fecha) y en `builds.niveles` (011, sin fecha):

```
{ nivel, clase, atributo?, dotes: clave[], habilidades: { [clave]: rangos }, conjuros: clave[], fecha? }
```

**`AltaPersonaje`** (nuevo, HU-J02b), lo guarda `personajes.alta` (005):

```
{ hasta_nivel,
  clases: clave[],                       // una por nivel, en orden
  mejoras_atributo: { [nivel]: atributo },
  dotes: clave[],
  habilidades: { [clave]: rangos totales },
  conjuros: clave[],
  fecha_alta }
```

- Describe de una vez los niveles 1 a `hasta_nivel` de un personaje que ya existe en el server: la clase de cada nivel, en qué niveles subió cada atributo y las dotes, rangos y conjuros actuales, sin el detalle de cada nivel ni fechas.
- Tras un alta, los `NivelElegido` del personaje empiezan en `hasta_nivel + 1` (ADR-08).

## Extracción de reglas

```
NWN:EE (key/bif + dialog.tlk) ─────────────┐
Asgoria (hak + TLK del server, o caché NWSync del cliente) ── dos caminos, se confirma en T1
                                            ▼  utilidades CLI de neverwinter.nim (máquina del mantenedor)
data/raw/  (gitignored)
      ▼  scripts/reglas/extraer.ts: prioridad del juego por recurso; strref del TLK propio (≥ 16777216) → TLK del server
data/reglas/<tabla>.json  (fila efectiva + capa + fuente; versionado)
      ▼  scripts/reglas/importar.ts: upsert por clave; reemplaza datos_juego, respeta ajuste_manual, marca conflicto
colecciones de reglas ─▶ hook ─▶ cambios_reglas (Novedades) · ajustes.reglas_rev + 1
```

## Motor de reglas

### Funciones

`@grimorio/reglas`, puro y sin PocketBase:

- `calcularPersonaje(reglas, casa, raza, atributos, niveles, equipo, alta?)` → estado y avisos. Con `alta`, los niveles 1 a `hasta_nivel` salen del alta y los de `niveles` van después.
- `opcionesNivel(...)` → lo legal para el nivel siguiente. Funciona también tras un alta.
- `validarBuild(...)` → por nivel, con el motivo.
- `validarAlta(...)` → valida el alta en su estado final. Solo da avisos, con el motivo: nunca impide guardar, porque el personaje ya existe en el server.

El mismo código sirve a la ficha, a la subida de nivel, al alta y al planificador.

### Reglas que aplica

- **Capas.** Juego base < Asgoria (hak o NWSync), con la prioridad que aplica el juego entre recursos (se documenta con su fuente en T1) < `ajuste_manual` del admin. Las cadenas del TLK propio del server se resuelven por el bit de TLK personalizado de los strref (≥ 16777216).
- **Programado a mano** (en `packages/reglas/REGLAS-MOTOR.md`, cada regla con su fuente): penalización por multiclase si aplica (pregunta 5 de `spec/constitution/roadmap.md` (Preguntas abiertas)), dotes con lógica especial, apilamiento de bonificadores de objetos y lo que no esté en tablas para calcular CA, ataque y salvaciones.
- **Reglas de la casa.** El motor expone puntos de extensión con clave; `reglas_casa` decide si se aplican y con qué parámetros. Una regla nueva es una tarea (código + migración que crea su registro).
  - `pg_maximo`: PG = Σ dado máximo de la clase de cada nivel + mod. de CON actual × nivel + bonificadores que sumen PG (como Dureza). Se recalcula entero al cambiar la CON. Sin la regla activa, el motor usa el comportamiento del juego descrito en `REGLAS-MOTOR.md`.
- **Objetos.** Cada propiedad se traduce en un efecto (CA, atributo, habilidad, salvación, ataque, daño) que el motor suma con el apilamiento del juego; el resto (reducciones, inmunidades, efectos raros) solo se lista.
- **Rendimiento.** Tablas indexadas por clave al cargarlas y cálculo por nivel reutilizando el anterior (RNF-04).
- **Contraste con PDFs.** El diff de importación marca como contradicción toda diferencia con un dato de capa `base` o `asgoria` (lo usa `spec/features/012-importar-pdf/plan.md` (Flujo del PDF con IA)).

## Manuales

- Las tablas se leen como dice `spec/constitution/tech-stack.md` (Lectura): sin `descripcion`, en IndexedDB por `ajustes.reglas_rev`; la descripción, al abrir el manual.
- Buscador propio sobre las tablas en caché, en el cliente, con MiniSearch (ya en el stack) y la normalización de `spec/constitution/tech-stack.md` (Búsqueda). No depende del buscador global: los manuales entran en el índice con 008/T3 y en `Ctrl+K` con 009/T4 (ADR-15).
