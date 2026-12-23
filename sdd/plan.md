# Plan técnico — Grimorio (Asgoria)

> Versión 2 (23/12/2026). Sustituye a `sdd/legacy/plan.md`. Cumple `constitution.md`; las historias están en `spec.md` y el trabajo en `tasks.md`.

## 1. Arquitectura

```
 Navegador: SPA (apps/web)                               VPS · Coolify · HTTPS
 ┌───────────────────────────────┐   token de sesión  ┌──────────────────────────────────────────┐
 │ React + @grimorio/core         │ ─────────────────▶ │ PocketBase (apps/pocketbase)             │
 │       + @grimorio/reglas       │ ◀───────────────── │  SQLite · auth Discord · reglas de acceso │
 │ caché local por usuario y rev  │  solo lo que las   │  pb_hooks: acceso, historial de reglas,   │
 └───────────────────────────────┘  reglas permiten   │            IA del PDF, disparo de jobs    │
         ▲ build estático, sin datos                   │  jobs Node: derivados, enlaces, índices   │
 ┌───────────────────────────────┐                     │  volumen persistente /pb_data             │
 │ Servicio "web" (Coolify)       │                     └────────────────────┬─────────────────────┘
 └───────────────────────────────┘                                          │ backup diario
                                                                            ▼
                                                   Almacenamiento compatible con S3, fuera del VPS

 Máquina del mantenedor: content/ · scraper/ · data/reglas/ ──scripts/──▶ API de PocketBase (superusuario)
```

- El front es una SPA estática que no contiene datos (P1). Tras el login lo pide todo a PocketBase con el SDK.
- PocketBase es la única fuente de verdad (P2). Las reglas de acceso de cada colección filtran todo lo que sale.
- Lo que hoy calcula el plugin de Vite en el build (historiales, enlaces, índice) lo calcula un job Node dentro de la imagen de PocketBase (ADR-04).
- El motor de reglas corre en el navegador sobre las tablas que sirve PocketBase (ADR-07).

## 2. Estructura del repo

```
/
├─ apps/
│  ├─ web/                  SPA nueva: React + Vite; nace sin datos
│  │  └─ src/ app/ data/ features/ ui/ hooks/ styles/
│  ├─ legacy/               app v1 durante la transición (solo local, nunca se despliega; se borra en T5.4)
│  └─ pocketbase/
│     ├─ Dockerfile         PocketBase (versión fijada) + Node LTS para los jobs
│     ├─ pb_migrations/     colecciones y reglas de acceso, versionadas
│     ├─ pb_hooks/          acceso OAuth2, editado_en, historial de reglas, IA del PDF, disparo de jobs
│     └─ jobs/              derivados, enlaces e índices (TS → bundle .mjs dentro de la imagen)
├─ packages/
│  ├─ core/                 @grimorio/core: esquemas de contenido, normalize, wikilinks, enlaces,
│  │                        historial, situación, PJ, creador, búsqueda
│  └─ reglas/               @grimorio/reglas: motor NWN + Asgoria, niveles, objetos, oficios
│     └─ REGLAS-MOTOR.md    reglas programadas a mano, con su fuente
├─ content/                 fuente de importación (markdown, como hoy)
├─ scraper/                 fuente de importación (foro → content/)
├─ data/
│  ├─ raw/                  2DA y TLK extraídos (gitignored)
│  └─ reglas/               JSON normalizado por tabla, con capa y fuente (versionado)
├─ scripts/
│  ├─ lib/                  lector de content/ (loader, build-content, load-from-fs)
│  ├─ validate-content.ts
│  ├─ importar-contenido.ts
│  ├─ comprobar-acceso.ts
│  ├─ reglas/extraer.ts · reglas/importar.ts
│  └─ backup-verificar.ts
├─ sdd/                     constitution, spec, plan, tasks, design/ (T1.1), legacy/
└─ README.md                guía del mantenedor (P12)
```

Validación de la estructura propuesta (`apps/web`, `apps/pocketbase`, `packages/core`, `packages/reglas`, `content`, `scraper`, `scripts`): se mantiene, con estos cambios:

| Cambio | Por qué |
|---|---|
| `apps/legacy/` temporal | La app v1 mete `content/` en el bundle (contra P1). Se conserva para uso local hasta que `apps/web` hace lo mismo desde la BBDD (T5.4); así `apps/web` nunca importa contenido y se puede desplegar desde T2.3. |
| `apps/pocketbase/jobs/` | El trabajo del plugin de Vite (derivados, enlaces, índice) necesita Node y leer todo el contenido; corre en la imagen de PocketBase, sin añadir un servicio a Coolify (ADR-04). |
| `data/` (`raw/` ignorado, `reglas/` versionado) | Separa los datos del juego del código y de `content/`. El JSON versionado deja ver en el diff qué cambió Nobody entre versiones del hak. Solo en el repo privado (P5). |
| `scripts/lib/` con el lector de `content/` | `loader.ts` y `build-content.ts` validan oficios con `oficio.ts`, que pasa a `packages/reglas`: dejarlos en `core` crearía un ciclo `core ↔ reglas`. Además, solo los usa la importación. |
| Esquema Zod del oficio en `core`, lógica en `reglas` | El esquema valida el frontmatter de `content/oficio/` como el del resto de tipos. Dependencias en un solo sentido: `reglas → core`. |
| `README.md` en la raíz | No existe; lo pide P12. |

Workspaces: npm workspaces (`apps/*`, `packages/*`) con un solo `package-lock.json`. `@grimorio/core` y `@grimorio/reglas` exportan TypeScript fuente, sin build propio: los compilan Vite, `tsx` y el bundle de los jobs. ESLint, Prettier y el `tsconfig` base en la raíz.

## 3. Stack

| Pieza | Elección | Estado |
|---|---|---|
| Front | Vite + React + TypeScript strict + React Router + CSS Modules | Se mantiene |
| Validación | Zod (v4) | Se mantiene |
| Markdown | `react-markdown` + `remark-gfm` + plugin propio de wikilinks | Se mantiene |
| Búsqueda | MiniSearch | Se mantiene; el índice lo genera el job (§7) |
| Backend | PocketBase, versión fijada en `apps/pocketbase/Dockerfile` | Nuevo (decidido) |
| SDK | `pocketbase` (SDK JS oficial) en web, scripts y jobs | Dependencia nueva, se aprueba en T2.2 |
| Lógica de servidor | Hooks JS de PocketBase (`pb_hooks`) | Nuevo |
| Jobs | Node LTS dentro de la imagen de PocketBase; bundle con Vite en modo SSR (sin dependencias nuevas) | Nuevo |
| Caché local | IndexedDB con un envoltorio propio | Nuevo, sin dependencia |
| PDF | `pdfjs-dist`, en un chunk que solo carga el admin | Dependencia nueva, se aprueba en T12.1 |
| IA | API de un modelo, llamada desde `pb_hooks` | Proveedor por decidir (§12) |
| Extracción de reglas | Utilidades CLI de neverwinter.nim, invocadas desde `scripts/reglas/` | Externo, solo en la máquina del mantenedor |
| Importador del foro | Playwright (lib) + turndown, en `scraper/` | Se mantiene |
| Despliegue | Coolify en VPS propio; HTTPS con su proxy | Nuevo (decidido) |
| Backups | Backups programados de PocketBase a almacenamiento compatible con S3 | Nuevo (decidido) |
| Tipografías | Las que fije T1.1 (hoy `@fontsource/*`) | Se decide en T1.1 |

## 4. Modelo de datos (PocketBase)

Reglas en pseudocódigo. `null` = solo superusuario. Hooks y jobs escriben con privilegios de la app. Toda colección tiene `id`, `created` y `updated`.

```
logueado := auth.id != "" && auth.estado = "activo"
esDM     := logueado && auth.rol in ("dm", "admin")
esAdmin  := logueado && auth.rol = "admin"
dueñoPJ  := personaje.owner = auth.id          // colecciones que cuelgan de un personaje
```

### 4.1 Acceso

**`users`** (colección auth; solo OAuth2 con Discord, sin contraseña)

| Campo | Tipo | Notas |
|---|---|---|
| `discord_id` | text, único | |
| `nombre` | text | Nombre visible en Discord |
| `avatar` | url | |
| `rol` | select `jugador` \| `dm` \| `admin` | Por defecto `jugador` |
| `estado` | select `activo` \| `bloqueado` | Por defecto `activo` |

El email, si PocketBase lo exige, con `emailVisibility = false`; nunca se muestra (P5).

| Regla | Pseudocódigo |
|---|---|
| list / view | `id = auth.id \|\| esDM` |
| create | solo por el flujo OAuth2, tras el hook de acceso |
| update | `(id = auth.id && rol, estado y discord_id no cambian) \|\| esAdmin` |
| delete | `esAdmin` |

**`lista_blanca`**: `discord_id` (único), `nombre`, `nota`. Reglas: las cinco `esAdmin`.

**`ajustes`** (un solo registro): `registro_abierto` (bool, `false`), `discord_guild_id`, `reglas_rev` (int; lo sube el hook de historial). Reglas: view `logueado` · update `esAdmin` · list, create, delete `null`.

**Hook de acceso** (autenticación OAuth2):
1. Usuario existente con `estado = bloqueado` → rechaza.
2. `discord_id` en `lista_blanca` → entra.
3. Si no, con `registro_abierto` y miembro del servidor de Discord (`discord_guild_id`) → entra. Cómo se comprueba la membresía (bot del servidor o permiso extra en OAuth2) se decide en T3.3.
4. Si no → rechaza sin crear usuario.
Un usuario nuevo entra como `jugador`.

### 4.2 Grimorio

**`entradas`**

| Campo | Tipo | Notas |
|---|---|---|
| `tipo` | select `npc`, `pj`, `zona`, `lore`, `cronica`, `creador`, `comando`, `sesion` | `pj` = PJ del foro |
| `slug` | text, único | kebab-case; el nombre del fichero en `content/` |
| `titulo`, `resumen` | text | |
| `aliases`, `tags` | json (string[]) | |
| `zona` | relation → `entradas` | |
| `relacionados` | relation múltiple → `entradas` | |
| `datos` | json | Campos propios del tipo (frontmatter actual menos los comunes); los valida `@grimorio/core` |
| `cuerpo` | text (markdown) | |
| `visibilidad` | select `dm` \| `publico` | Por defecto `dm` |
| `origen` | select `importado` \| `app` | |
| `hilo` | url | Hilo del foro |
| `importado_en` | date | Última importación que la escribió |
| `editado_en`, `editado_por` | date, relation → `users` | Los pone un hook en todo guardado que no sea de la importación |
| `no_importar` | bool | El `importar: false` de hoy |
| `derivados` | json | Del job: lo ligero que piden listas y cabeceras (última actividad, última actualización, totales del historial, compañeros resueltos a ids). **Solo datos de esta entrada e ids, nunca texto de otra** (P1) |
| `enlaces` | relation múltiple → `entradas` | Del job: salientes (cuerpo, `relacionados`, `participantes`). Backlinks = `entradas` con `enlaces ?= id` |

| Regla | Pseudocódigo |
|---|---|
| list / view | `esDM \|\| (logueado && visibilidad = "publico")` |
| create / update / delete | `esDM` |

Expandir una relación respeta la regla de view de su colección: un jugador no expande una entrada `dm`, y un id de relación no revela nada.

**`oficios`**

| Campo | Tipo | Notas |
|---|---|---|
| `slug` (único), `titulo`, `resumen`, `fuente` | text | |
| `grupos` | json | Grupos → recetas → componentes, con la forma de hoy (`sdd/legacy/spec.md` §3) |
| `habilidades` | json | `numero`, `nivel`, `nombre`, `requiere`, `axp`, `descripcion` |
| `cuerpo` | text (markdown) | Tiradas y notas |
| `visibilidad` | select `dm` \| `publico` | Por defecto `publico`: los jugadores lo usan |

Reglas: list / view `esDM || (logueado && visibilidad = "publico")` · create / update / delete `esAdmin`. El catálogo de componentes, los totales y "¿Qué puedo fabricar?" se calculan en el cliente con `@grimorio/reglas`: es rápido y no cruza datos.

**`indices`**: `nivel` (select `publico` \| `dm`), `archivo` (file **protegido**), `rev` (int), `generado_en` (date). Reglas: list / view `(nivel = "publico" && logueado) || esDM` · create / update / delete `null` (los escribe el job). Un fichero protegido solo se descarga con token de fichero y cumpliendo la regla de view.

### 4.3 Reglas

Tablas del juego: `clases`, `dotes`, `habilidades`, `razas`, `conjuros`, `objetos_base`, `propiedades_objeto`, `tablas`. Campos comunes:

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

**`reglas_casa`**: `clave` (única; una que el motor sabe aplicar: `pg_maximo`), `nombre`, `descripcion`, `activa` (bool), `parametros` (json). Reglas: list / view `logueado` · update `esAdmin` · create / delete `null` (las crea la migración de la tarea que enseña la regla al motor).

**`cambios_reglas`** (Novedades): `coleccion`, `registro`, `clave`, `accion` (`alta` \| `cambio` \| `baja`), `antes` (json), `despues` (json), `autor` (relation → `users`; vacío si viene del panel o de la importación), `origen` (`app` \| `panel` \| `importacion` \| `pdf`), `resumen` (texto llano), `visible` (bool).
- Lo escribe un hook tras cada alta, cambio o baja en las colecciones de reglas, `reglas_casa` y `oficios`; no registra cambios sin diferencias; `visible = false` si el registro no lo ven los jugadores; sube `ajustes.reglas_rev`.
- Reglas: list / view `esAdmin || (logueado && visible = true)` · update `esAdmin` (solo `visible`) · create / delete `null`.

### 4.4 Jugador

**`personajes`**

| Campo | Tipo | Notas |
|---|---|---|
| `owner` | relation → `users` | |
| `nombre`, `sexo`, `alineamiento`, `deidad` | text | |
| `raza` | text | `clave` de `razas` |
| `atributos_base` | json | FUE, DES, CON, INT, SAB, CAR antes de la raza |
| `niveles` | json | Lista de `NivelElegido` con fecha |
| `px` | int | Opcional |
| `plan` | relation → `builds` | Plan adoptado |
| `trasfondo` | text (markdown) | |
| `ficha_foro` | relation → `entradas` (tipo `pj`) | Solo si se decide vincular (§12) |
| `archivado` | bool | |

| Regla | Pseudocódigo |
|---|---|
| list / view | `owner = auth.id \|\| esDM` |
| create | `logueado && body.owner = auth.id` |
| update | `(owner = auth.id && owner y ficha_foro no cambian) \|\| (esDM && solo cambia ficha_foro)` |
| delete | `owner = auth.id` |

`NivelElegido` (Zod en `@grimorio/reglas`; la misma forma en `builds`, sin fecha):
`{ nivel, clase, atributo?, dotes: clave[], habilidades: { [clave]: rangos }, conjuros: clave[], fecha? }`

**`builds`**: `owner`, `nombre`, `descripcion`, `raza`, `atributos_base`, `niveles` (json, 1–40, sin fecha), `compartida` (bool).

| Regla | Pseudocódigo |
|---|---|
| list | `owner = auth.id \|\| esDM` |
| view | `owner = auth.id \|\| esDM \|\| (logueado && compartida = true)` |
| create | `logueado && body.owner = auth.id` |
| update / delete | `owner = auth.id` |

El enlace compartido es la URL con el id de la build: se puede ver, no listar.

**`inventario`**: `personaje` (relation), `tipo` (`objeto` \| `componente`), `nombre`, `cantidad` (int ≥ 1); solo objeto: `objeto_base` (clave), `propiedades` (json: `[{ propiedad, subtipo, valor, parametro }]`), `equipado_en` (select con los huecos del juego, o vacío); solo componente: `oficio` (relation → `oficios`), `componente` (clave normalizada del catálogo).

**`progreso_oficio`**: `personaje`, `oficio`, `habilidades` (json: números aprendidos), `axp` (int). Índice único (`personaje`, `oficio`).

Reglas de `inventario` y `progreso_oficio`: list / view `dueñoPJ || esDM` · create / update / delete `dueñoPJ` (al crear, el personaje es del usuario).

**`notas`**: `personaje`, `tipo` (`pnj` \| `quest`), `titulo`, `cuerpo` (markdown), `fecha`, `visibilidad` (`privada` \| `dm`; por defecto `privada`), `entrada` (relation → `entradas`, opcional).

Reglas: list / view `dueñoPJ || (esDM && visibilidad = "dm")` · create / update / delete `dueñoPJ`.

### 4.5 Admin

**`importaciones_pdf`**: `archivo` (file protegido), `oficio` (relation), `texto`, `propuesta` (json), `cambios` (json: `[{ ruta, tipo: alta|cambio|baja, antes, despues, decision: pendiente|aceptado|rechazado }]`), `estado` (`texto_extraido` \| `propuesta` \| `en_revision` \| `aplicada` \| `descartada`), `error`, `autor`, `aplicada_en`. Reglas: las cinco `esAdmin`.

Fijados y recientes: en `localStorage`, con la clave del usuario (`grimorio.<userId>.pins.v1`), como hoy (ADR-14).

## 5. Flujo de datos

### 5.1 Importación de contenido (relanzable)

```
scraper/ ──▶ content/**/*.md ──▶ scripts/validate-content.ts (un error para la importación)
                    │
                    ▼  scripts/importar-contenido.ts  (Node, máquina del mantenedor; token de superusuario en .env)
     scripts/lib (loader) + @grimorio/core + @grimorio/reglas
     · entradas: npc, pj, zona, lore, cronica, creador, comando, sesion → upsert por slug; visibilidad dm
     · oficios:  content/oficio/*.md → upsert por slug; visibilidad publico
     · relaciones (zona, relacionados) en una segunda pasada, por slug
     · salta y lo informa: no_importar, o editado_en > importado_en   (salvo --forzar <slug>)
     · nunca cambia la visibilidad de un registro que ya existe
                    ▼
             job de derivados e índices (§5.4)
```

### 5.2 Lectura

```
"Entrar con Discord" ─▶ token ─▶ SDK pocketbase
  listas   entradas (sin cuerpo: fields=id,tipo,slug,titulo,aliases,tags,resumen,zona,datos,visibilidad,derivados)
  ficha    entradas/{id} con cuerpo ─▶ @grimorio/core en el cliente (historial, situación, creador)
  oficio   oficios/{id} ─▶ @grimorio/reglas (catálogo, totales, fabricar)
  reglas   colecciones de reglas sin descripcion ─▶ IndexedDB por ajustes.reglas_rev; descripción al abrir el manual
  índice   indices (nivel del rol, fichero protegido) ─▶ MiniSearch.loadJSON + documentos propios del usuario
```

Cerrar sesión borra IndexedDB (cachés de datos). Los fijados y recientes de `localStorage` solo guardan tipo y slug, van por usuario y se conservan.

### 5.3 Edición

```
editor ─▶ Zod (@grimorio/core) ─▶ ¿updated cambió desde que se abrió? → aviso
       ─▶ PATCH entradas ─▶ hook: editado_en, editado_por, origen = app
       ─▶ hook encola el job (con espera de unos segundos para agrupar guardados)
```

### 5.4 Job de derivados e índices

Sustituye a `compute()` de `src/content/vite-plugin-content.ts`.
- Corre en Node dentro de la imagen de PocketBase. Lo disparan un hook tras guardar (agrupando) y un cron de respaldo cada 15 min que solo trabaja si hay cambios. El mecanismo (lanzar Node desde `pb_hooks` o tarea programada de Coolify en el mismo contenedor) se decide en el spike de T4.3 y se anota aquí.
- Lee como superusuario y aplica las mismas funciones puras que hoy: historiales, situación, resolución de nombres de PJ, grafo de enlaces y documentos de búsqueda de oficios y Creador.
- Escribe `derivados` y `enlaces` de las entradas cambiadas y de las que las enlazan; una vez al día, una pasada completa.
- Genera dos índices, cada uno **solo con documentos de su nivel**:
  - `publico`: entradas `publico`, oficios `publico` y manuales (clases, dotes, conjuros, habilidades).
  - `dm`: todo lo anterior más entradas y oficios `dm`.

### 5.5 Reglas

```
NWN:EE (key/bif + dialog.tlk) ─────────────┐
Asgoria (hak + TLK del server, o caché NWSync del cliente) ── dos caminos, se confirma en T6.1
                                            ▼  utilidades CLI de neverwinter.nim (máquina del mantenedor)
data/raw/  (gitignored)
      ▼  scripts/reglas/extraer.ts: prioridad del juego por recurso; strref del TLK propio (≥ 16777216) → TLK del server
data/reglas/<tabla>.json  (fila efectiva + capa + fuente; versionado)
      ▼  scripts/reglas/importar.ts: upsert por clave; reemplaza datos_juego, respeta ajuste_manual, marca conflicto
colecciones de reglas ─▶ hook ─▶ cambios_reglas (Novedades) · ajustes.reglas_rev + 1
```

### 5.6 Motor (en el cliente)

`@grimorio/reglas`, puro y sin PocketBase:
- `calcularPersonaje(reglas, casa, raza, atributos, niveles, equipo)` → estado y avisos.
- `opcionesNivel(...)` → lo legal para el nivel siguiente.
- `validarBuild(...)` → por nivel, con el motivo.

El mismo código sirve a la ficha, a la subida de nivel y al planificador.

### 5.7 PDF con IA

```
admin sube el PDF ─▶ pdfjs extrae el texto en el cliente ─▶ importaciones_pdf (texto_extraido)
  ─▶ POST /api/grimorio/pdf/{id}/propuesta  (pb_hooks, esAdmin; clave de API en variable de entorno)
       └▶ modelo de IA con el texto y el JSON Schema del oficio (generado desde Zod) ─▶ propuesta
  ─▶ cliente: Zod + diff contra oficios (@grimorio/reglas) ─▶ cambios (pendientes)
  ─▶ revisión uno a uno ─▶ "Aplicar aceptados": oficio actual + cambios aceptados ─▶ PATCH oficios
       └▶ hook ─▶ cambios_reglas (origen pdf)
```

## 6. Motor de reglas

- **Capas.** Juego base < Asgoria (hak o NWSync), con la prioridad que aplica el juego entre recursos (se documenta con su fuente en T6.1) < `ajuste_manual` del admin. Las cadenas del TLK propio del server se resuelven por el bit de TLK personalizado de los strref (≥ 16777216).
- **Programado a mano** (en `packages/reglas/REGLAS-MOTOR.md`, cada regla con su fuente): penalización por multiclase si aplica (§12), dotes con lógica especial, apilamiento de bonificadores de objetos y lo que no esté en tablas para calcular CA, ataque y salvaciones.
- **Reglas de la casa.** El motor expone puntos de extensión con clave; `reglas_casa` decide si se aplican y con qué parámetros. Una regla nueva es una tarea (código + migración que crea su registro).
  - `pg_maximo`: PG = Σ dado máximo de la clase de cada nivel + mod. de CON actual × nivel + bonificadores que sumen PG (como Dureza). Se recalcula entero al cambiar la CON. Sin la regla activa, el motor usa el comportamiento del juego descrito en `REGLAS-MOTOR.md`.
- **Objetos.** Cada propiedad se traduce en un efecto (CA, atributo, habilidad, salvación, ataque, daño) que el motor suma con el apilamiento del juego; el resto (reducciones, inmunidades, efectos raros) solo se lista.
- **Rendimiento.** Tablas indexadas por clave al cargarlas y cálculo por nivel reutilizando el anterior (RNF-04).
- **Contraste con PDFs.** El diff de importación marca como contradicción toda diferencia con un dato de capa `base` o `asgoria`.

## 7. Búsqueda

- MiniSearch con las opciones de hoy: `title` 4, `aliases` 3, `tags` 2, `resumen` 1,5, `body` 1; `prefix`, `fuzzy: 0.2`, `combineWith: 'AND'`; normalización (minúsculas, sin tildes ni apóstrofos) al indexar y al consultar.
- Documentos del job (§5.4): entradas y sus partes (entradas de historial, bloques de situación, recetas, componentes y habilidades de oficio, blueprints) y manuales.
- Documentos propios (personajes, builds y notas que el usuario puede leer): índice en el cliente, que la palette une al descargado.
- Hoy `content/` ocupa 16 MB, casi todo historiales de PJ: el índice `dm` será grande. T4.3 mide los dos índices comprimidos y anota aquí el tamaño; si el `dm` no es razonable en móvil, el de móvil deja fuera el texto de las entradas de historial.

## 8. Despliegue y operación

- **Coolify** en el VPS, con dos servicios:
  - `web`: build estático de `apps/web`, con vuelta a `index.html` para las rutas de la SPA.
  - `pocketbase`: imagen de `apps/pocketbase/Dockerfile`, volumen persistente en `/pb_data`, healthcheck en `/api/health`.
- Nada en Vercel ni en hosting sin servidor: PocketBase necesita un proceso continuo y disco persistente.
- Dominios propios con HTTPS de Coolify. Despliegue con cada push a `master` (lo hace el humano). PocketBase aplica las migraciones al arrancar; antes de desplegar una migración se hace un backup manual.
- **PocketBase:** `--origins` con el dominio del front; pocos superusuarios (Nobody y el mantenedor) con MFA; el panel `/_/`, si se puede, restringido por IP.
- **Secretos:** credenciales de la app de Discord (y token del bot, si T3.3 lo elige) en los ajustes de PocketBase o en variables de Coolify; clave de IA en una variable del servicio `pocketbase`; credenciales del bucket en los ajustes de backups de PocketBase; token de superusuario de los scripts en el `.env` local del mantenedor.
- **Backups:** los programados de PocketBase, diarios, a un bucket compatible con S3 fuera del VPS, con retención (RNF-06). `scripts/backup-verificar.ts` descarga el último y lo abre en un PocketBase local. Restauración documentada paso a paso en `README.md` y probada al menos al cerrar T2.4.
- **Entornos:** local (PocketBase local + `npm run dev`) y producción. Sin entorno de pruebas en el MVP (§12).

## 9. Inventario del código actual

Rutas completas desde la raíz. T2.1 hace los movimientos a `packages/*`, `scripts/lib/` y `apps/legacy/`; las tareas de la fase 5 llevan lo de UI de `apps/legacy/` a `apps/web/` y T5.4 borra `apps/legacy/`.

### 9.1 Se reaprovecha tal cual (se mueve; solo cambian los imports)

| Ruta actual | Destino |
|---|---|
| `src/content/normalize.ts` | `packages/core/src/normalize.ts` |
| `src/content/wikilinks.ts` | `packages/core/src/wikilinks.ts` |
| `src/content/remark-wikilinks.ts` | `packages/core/src/remark-wikilinks.ts` |
| `src/content/links.ts` | `packages/core/src/links.ts` |
| `src/content/markdown-text.ts` | `packages/core/src/markdown-text.ts` |
| `src/content/post-structure.ts` | `packages/core/src/post-structure.ts` |
| `src/content/historial.ts` | `packages/core/src/historial.ts` |
| `src/content/historial-items.ts` | `packages/core/src/historial-items.ts` |
| `src/content/cronica.ts` | `packages/core/src/cronica.ts` |
| `src/content/pj.ts` | `packages/core/src/pj.ts` |
| `src/content/pj-names.ts` | `packages/core/src/pj-names.ts` |
| `src/content/creador.ts` | `packages/core/src/creador.ts` |
| `src/content/highlight.ts` | `packages/core/src/highlight.ts` |
| `src/content/frontmatter.ts` | `packages/core/src/frontmatter.ts` |
| `src/content/schemas.ts` | `packages/core/src/schemas.ts` (T9.1 añade la habilidad de la receta) |
| `src/content/type-labels.ts` | `packages/core/src/type-labels.ts` |
| `src/content/oficio.ts` | `packages/reglas/src/oficios/oficio.ts` |
| `src/content/oficio-craft.ts` | `packages/reglas/src/oficios/oficio-craft.ts` (T9.2 añade el filtro por habilidades) |
| `src/content/loader.ts` | `scripts/lib/loader.ts` |
| `src/content/build-content.ts` | `scripts/lib/build-content.ts` |
| `src/content/load-from-fs.ts` | `scripts/lib/load-from-fs.ts` |
| `scripts/validate-content.ts` | `scripts/validate-content.ts` |
| `src/content/idle.ts` | `apps/web/src/data/idle.ts` |
| `src/hooks/use-local-storage.ts` | `apps/web/src/hooks/use-local-storage.ts` |
| `src/hooks/use-document-title.ts` | `apps/web/src/hooks/use-document-title.ts` |
| `src/features/entry-view/scroll-to.ts` | `apps/web/src/features/entry-view/scroll-to.ts` |
| `src/features/entry-view/historial/historial-filter.ts` | `apps/web/src/features/entry-view/historial/historial-filter.ts` |
| `src/features/entry-view/historial/historial-ui.ts` | `apps/web/src/features/entry-view/historial/historial-ui.ts` |
| `src/features/entry-view/oficio/master-detail.ts` | `apps/web/src/features/entry-view/oficio/master-detail.ts` |
| `src/features/entry-view/oficio/oficio-filter.ts` | `apps/web/src/features/entry-view/oficio/oficio-filter.ts` |
| `src/features/entry-view/oficio/oficio-url.ts` | `apps/web/src/features/entry-view/oficio/oficio-url.ts` |
| `src/features/entry-view/creador/creador-tree.ts` | `apps/web/src/features/entry-view/creador/creador-tree.ts` |
| `src/features/entry-view/creador/creador-url.ts` | `apps/web/src/features/entry-view/creador/creador-url.ts` |
| `src/features/palette/palette-results.ts` | `apps/web/src/features/palette/palette-results.ts` |
| `src/features/pins/saved-items.ts` | `apps/web/src/features/pins/saved-items.ts` (la clave pasa a llevar el usuario) |
| `content/` (todo: `content/npc/`, `content/pj/`, `content/zona/`, `content/lore/`, `content/cronica/`, `content/oficio/`, `content/creador/`, `content/assets/`, `content/_inbox/`) | Igual; fuente de importación |
| `scraper/` (salvo los ficheros de 9.2) | Igual; fuente de importación |

### 9.2 Se adapta

| Ruta actual | Cambio |
|---|---|
| `src/content/types.ts` | `packages/core/src/types.ts`: `EntryMeta` y `Entry` con id de PocketBase y `visibilidad`; fuera `path` y `LazyFields`; `oficio` deja de ser tipo de entrada en la BBDD (colección propia) |
| `src/content/search-index.ts` | `packages/core/src/search-index.ts`: documentos de entradas, manuales y propios; construcción por nivel |
| `src/content/content-queries.ts` | `packages/core/src/content-queries.ts`: filtros sobre la lista que da PocketBase |
| `src/content/vite-plugin-content.ts` | Su `compute()` pasa a `apps/pocketbase/jobs/` (T4.3); el plugin desaparece con `apps/legacy/` |
| `src/content/ContentContext.tsx`, `src/content/use-content.ts` | `apps/web/src/data/`: contenido desde PocketBase con sesión (T5.1) |
| `src/content/use-entry-body.ts` | `apps/web/src/data/`: el cuerpo llega con la entrada; caché en memoria |
| `src/content/search-data.ts` | `apps/web/src/data/`: descarga el índice protegido del nivel del rol (T5.4) |
| `src/content/historial-data.ts`, `src/content/cronica-data.ts`, `src/content/oficio-data.ts`, `src/content/creador-data.ts`, `src/content/pj-data.ts` | `apps/web/src/data/`: leen la entrada cargada y `derivados`, no módulos virtuales |
| `src/main.tsx`, `src/App.tsx`, `src/app/AppShell.tsx`, `src/app/AppShell.module.css`, `src/app/router.tsx` | `apps/web/src/app/`: sesión, rutas por rol, navegación móvil y nuevo diseño (T3.1, T3.2) |
| `src/features/palette/CommandPalette.tsx`, `src/features/palette/CommandPalette.module.css`, `src/features/palette/Highlighted.tsx`, `src/features/palette/PalettePreview.tsx`, `src/features/palette/PalettePreview.module.css`, `src/features/palette/ResultGroups.tsx`, `src/features/palette/ResultGroups.module.css`, `src/features/palette/SearchPage.tsx`, `src/features/palette/SearchPage.module.css`, `src/features/palette/palette-context.ts` | Índice por nivel + documentos propios; botón en móvil; nuevo diseño (T5.4) |
| `src/features/entry-list/entry-meta.ts` | `apps/web/src/features/entry-list/entry-meta.ts`: la línea meta de cada fila sale de `derivados`, no de `cronica-data.ts` ni `historial-data.ts` (T5.1) |
| `src/features/entry-list/EntryListColumn.tsx`, `src/features/entry-list/EntryListColumn.module.css`, `src/features/entry-list/EntryListEmpty.tsx`, `src/features/entry-list/EntryListEmpty.module.css`, `src/features/entry-list/EntryListLayout.tsx`, `src/features/entry-list/EntryListLayout.module.css` | Datos de PocketBase; nuevo diseño (T5.1) |
| `src/features/entry-view/EntryPage.tsx`, `src/features/entry-view/EntryPage.module.css`, `src/features/entry-view/EntryAside.tsx`, `src/features/entry-view/EntryAside.module.css`, `src/features/entry-view/EntryBody.tsx`, `src/features/entry-view/EntryBody.module.css`, `src/features/entry-view/EntryTabs.tsx`, `src/features/entry-view/EntryTabs.module.css`, `src/features/entry-view/ThematicBlocks.tsx`, `src/features/entry-view/ThematicBlocks.module.css` | Datos de PocketBase, backlinks por `enlaces`, wikilinks contra lo visible, botón Editar; nuevo diseño (T5.2) |
| `src/features/entry-view/historial/HistorialEntry.tsx`, `src/features/entry-view/historial/HistorialPanel.tsx`, `src/features/entry-view/historial/HistorialPanel.module.css`, `src/features/entry-view/historial/NameCountList.tsx`, `src/features/entry-view/historial/NameCountList.module.css`, `src/features/entry-view/pj/PjView.tsx`, `src/features/entry-view/pj/PjView.module.css`, `src/features/entry-view/cronica/CronicaView.tsx`, `src/features/entry-view/cronica/CronicaView.module.css` | Ídem (T5.2) |
| `src/features/entry-view/oficio/OficioPage.tsx`, `src/features/entry-view/oficio/OficioParts.tsx`, `src/features/entry-view/oficio/OficioView.module.css`, `src/features/entry-view/oficio/RecipesTab.tsx`, `src/features/entry-view/oficio/ComponentsTab.tsx`, `src/features/entry-view/oficio/CraftTab.tsx`, `src/features/entry-view/oficio/SkillsTab.tsx` | Lee `oficios` (T5.3); el inventario de `CraftTab.tsx` pasa al del personaje en T9.2 |
| `src/features/entry-view/creador/CreadorPage.tsx`, `src/features/entry-view/creador/CreadorParts.tsx`, `src/features/entry-view/creador/CreadorView.module.css`, `src/features/entry-view/creador/PaletteTree.tsx` | Árbol desde `entradas.datos.categorias` (T5.3) |
| `src/features/pins/PinButton.tsx`, `src/features/pins/PinButton.module.css`, `src/features/pins/PinnedNav.tsx`, `src/features/pins/PinnedNav.module.css`, `src/features/pins/use-saved-items.ts` | Clave por usuario; nuevo diseño (T5.4) |
| `src/features/home/HomePage.tsx`, `src/features/home/HomePage.module.css` | Inicio por rol (T5.4) |
| `src/features/not-found/NotFoundPage.tsx` | Nuevo diseño (T3.2) |
| `src/features/content-issues/ContentIssuesBanner.tsx`, `src/features/content-issues/ContentIssuesBanner.module.css` | Muestra los avisos de validación en el editor (T5.5) |
| `src/ui/Page.tsx`, `src/ui/Page.module.css` | Nuevo diseño (T3.2) |
| `scraper/config.ts`, `scraper/convert-all.ts`, `scraper/sync-topics.ts`, `scraper/lib/cronica-draft.ts`, `scraper/lib/pj-draft.ts`, `scraper/lib/pj-sheet.ts`, `scraper/lib/pj-thread.ts`, `scraper/lib/region-split.ts`, `scraper/lib/thread-npcs.ts` | Importan de `@grimorio/core` en vez de `src/content/` (T2.1) |
| `content/_templates/comando.md`, `content/_templates/creador.md`, `content/_templates/cronica.md`, `content/_templates/lore.md`, `content/_templates/npc.md`, `content/_templates/oficio.md`, `content/_templates/pj.md`, `content/_templates/sesion.md`, `content/_templates/zona.md` | Además de plantillas de `content/`, cuerpos por defecto del editor (T5.5) |
| `content/README.md` | Documenta `content/` como fuente de importación y cómo reimportar (T4.2) |
| `package.json`, `package-lock.json`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`, `.prettierrc`, `.prettierignore`, `.nvmrc` | Raíz de workspaces (T2.1) |
| `index.html`, `vite.config.ts` | A `apps/legacy/` tal cual; `apps/web/` tiene los suyos, sin plugin de contenido ni `__REPO_ROOT__` (T2.1) |
| `.gitignore` | Añade `data/raw/` y las salidas de `apps/*` (T2.1) |

### 9.3 Se descarta

| Ruta | Por qué |
|---|---|
| `src/content/load-from-glob.ts` | Importa `content/` en el bundle (contra P1) |
| `src/globals.d.ts` | Declara los módulos virtuales del plugin y `__REPO_ROOT__` |
| `src/features/entry-view/editor-link.ts` | Enlace `vscode://` al `.md`; lo sustituye el editor de la app |
| `src/features/image-viewer/.gitkeep` | Carpeta vacía: el visor de mapas v1 no llegó a hacerse |
| `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/fonts.css` | Restyling completo: los sustituyen los tokens de T1.1 |
| `sdd/legacy/design/maqueta-ficha.html`, `sdd/legacy/design/maqueta-palette.html`, `sdd/legacy/design/maqueta-pj.html` | Solo referencia histórica (P7) |
| `apps/legacy/` entera (tras T2.1) | Se borra en T5.4, cuando `apps/web` cubre lo mismo |

## 10. Decisiones (ADR-lite)

1. **ADR-01 · PocketBase, única fuente de verdad** (decidido). Contenido, reglas y datos de jugador viven en PocketBase; `content/`, `scraper/` y `data/reglas/` solo importan. Consecuencia: importaciones idempotentes que respetan lo editado en la app.
2. **ADR-02 · Acceso solo por reglas de colección** (decidido). Front sin datos; los cinco permisos de cada colección en migraciones; helpers `logueado`, `esDM`, `esAdmin`; `scripts/comprobar-acceso.ts` con un canario.
3. **ADR-03 · Una colección `entradas` con `datos` JSON por tipo.** Alternativa descartada: una colección por tipo. Así se reutilizan `schemas.ts` y el modelo de `content/` tal cual, hay una sola regla de visibilidad y los campos comunes son columnas filtrables. Coste: PocketBase no valida el interior de `datos`; lo validan Zod en el cliente, la importación y el job.
4. **ADR-04 · Derivados, enlaces e índices en un job Node dentro de la imagen de PocketBase.** Mismas funciones puras que el plugin de Vite. Descartado: calcularlos en el navegador de cada DM (16 MB de contenido), en el JS de `pb_hooks` (remark y MiniSearch no están pensados para ese motor) o en un tercer servicio de Coolify.
5. **ADR-05 · Búsqueda con índices precalculados por nivel**, servidos como ficheros protegidos, más un índice en el cliente para lo propio. Descartado: FTS5 de SQLite tras una ruta propia (no tolera erratas) y un buscador en servidor (otro servicio).
6. **ADR-06 · Reglas en capas.** `datos_juego` (base + Asgoria, con la prioridad del juego) + `ajuste_manual` del admin. Reimportar reemplaza `datos_juego`, respeta los ajustes y marca conflictos.
7. **ADR-07 · Motor en el cliente**, puro y compartido por ficha, subida de nivel y planificador. El servidor no revalida builds en el MVP. Riesgo aceptado: alguien podría guardar por la API una ficha inválida; el motor la marca al abrirla.
8. **ADR-08 · Niveles como lista JSON (`NivelElegido`)**, con la misma forma en `personajes` y `builds`: un motor, dos experiencias; adoptar y comparar con el plan es comparar dos listas.
9. **ADR-09 · Oficio como un registro** con `grupos` y `habilidades` en JSON, con la forma de hoy. Reutiliza `oficio.ts` y `oficio-craft.ts`; el diff del PDF trabaja sobre esa forma. Los inventarios guardan el componente por su clave normalizada, así que renombrar exige migrarlos (T10.4).
10. **ADR-10 · IA solo en el servidor y nunca sin revisión** (decidido, P3). Texto extraído en el cliente, llamada desde `pb_hooks` con la clave en una variable de entorno, salida validada con Zod, diff y una decisión por cambio.
11. **ADR-11 · Solo Discord** (decidido). Lista blanca y membresía en el hook de autenticación; roles a mano.
12. **ADR-12 · Monorepo con npm workspaces** y paquetes como TypeScript fuente, sin build de paquetes ni gestores de monorepo nuevos (Turbo, pnpm…).
13. **ADR-13 · `apps/legacy` durante la transición.** La app v1 sigue funcionando en local (con el contenido en el bundle, nunca desplegada) hasta que T5.4 cubre lo mismo desde la BBDD; entonces se borra. `apps/web` nace sin datos y se puede desplegar desde T2.3.
14. **ADR-14 · Fijados y recientes en `localStorage` por usuario**, como hoy; pendiente de confirmar (§12).

## 11. Riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Una regla de acceso mal escrita expone contenido `dm` o datos de otro jugador | Alto | Helpers comunes; `scripts/comprobar-acceso.ts` con canario, ampliado por cada tarea que toca colecciones; revisar el diff de las migraciones |
| `derivados` o un índice copian texto `dm` en algo `publico` | Alto | `derivados` solo con datos propios e ids; índices construidos por nivel; buscar el canario en el índice `publico` (T4.3) |
| Un cuerpo `publico` enlaza a una entrada `dm` y el slug del wikilink revela algo | Medio | Aviso y confirmación al publicar (T5.6); para el jugador se muestra como texto |
| PocketBase no valida el interior de los JSON | Medio | Zod en cliente, importación y job (el job informa de lo inválido); DMs y admin de confianza |
| Lanzar Node desde la imagen de PocketBase no encaja con `pb_hooks` | Medio | Spike en T4.3; plan B: tarea programada de Coolify en el mismo contenedor |
| El índice `dm` pesa demasiado para el móvil | Medio | Medirlo en T4.3; carga en segundo plano; versión sin texto de historiales para móvil |
| Comprobar la membresía del servidor de Discord pide un bot o un permiso extra | Medio | El MVP funciona con lista blanca; T3.3 elige y documenta |
| Panel de PocketBase expuesto a internet | Alto | MFA, contraseñas largas, dos superusuarios, restricción por IP si se puede |
| Pérdida del VPS o del volumen | Alto | Backups fuera del VPS desde T2.4, antes de datos reales; restauración probada |
| PocketBase aún no es 1.0 y cambia de API entre versiones | Medio | Versión fijada; actualizar en una tarea propia, con backup previo |
| Un push a `master` aplica una migración rota en producción | Medio | Probar la migración en local desde cero; backup manual antes de desplegar |
| Las fuentes de Asgoria (hak o NWSync) no están confirmadas o cambian a menudo | Medio | T6.1 documenta los dos caminos; extracción relanzable con diff visible en `data/reglas/` |
| Reextraer depende del mantenedor (Node + neverwinter.nim) | Medio | Guía paso a paso en `README.md`; propuesta futura: subir el hak desde el panel admin |
| Una regla programada a mano está mal | Alto | Fuente de cada regla en `REGLAS-MOTOR.md`; casos de referencia contra personajes reales del juego (T6.4, T6.5, T7.4) |
| Validación de builds solo en el cliente | Bajo | El motor marca lo inválido al abrir; los DMs lo ven |
| Enviar el texto de un PDF a un proveedor de IA saca datos del server fuera | Medio | Permiso de Nobody antes de T12.2 (P5); proveedor que no entrene con los datos; solo el texto del PDF |
| La IA inventa o malinterpreta | Medio | Zod + diff + aceptar uno a uno (P3) |
| PDF escaneado, sin texto | Bajo | Se detecta y se informa; sin OCR en el MVP |
| Renombrar un componente deja inventarios huérfanos | Medio | El editor de oficios los migra (T10.4) |
| Dos DMs editan la misma entrada | Bajo | Aviso por `updated` antes de sobrescribir (T5.5) |
| Enlaces o derivados desfasados tras renombrar | Bajo | El job recalcula también las entradas que enlazan; pasada completa diaria |
| Las recetas no dicen qué habilidad las desbloquea | Medio | Campo nuevo en T9.1; lo rellenan admin o DMs; sin él, el simulador avisa |
| Uso de ficheros del juego (licencia) | Medio | Datos privados (P5): nunca publicados, nunca en el bundle |

## 12. Preguntas abiertas

1. **Parte DM**: ¿qué más necesita? No está definido. Por preguntar a los DMs, sin decidir: notas de DM sobre un personaje, ver quién subió de nivel hace poco, preparar quests o sesiones, ¿se mantienen los tipos `comando` y `sesion` (hoy sin contenido)?
2. **Discord**: ids de Zai, Kmos y Nobody; id del servidor de Asgoria; quién crea y es dueño de la app de Discord; ¿se puede añadir un bot al servidor para comprobar la membresía?
3. **Infraestructura**: proveedor y tamaño del VPS, dominio, quién administra Coolify; proveedor del bucket de backups (la retención mínima la fija RNF-06); ¿hace falta un entorno de pruebas?
4. **Fuentes de Asgoria**: ¿hak y TLK del server facilitados por Nobody, o la caché de NWSync del cliente? ¿Orden de los hak? ¿Cada cuánto cambian?
5. **Reglas**: ¿Asgoria aplica la penalización de PX por multiclase? ¿Hay más reglas de la casa además de PG al máximo?
6. **Oficios**: ¿qué habilidad desbloquea cada receta? ¿Cómo se calcula el nivel del oficio (el "nivel de encantador" de las tiradas) y qué relación tiene con el AXP? ¿Se muestra la tirada del personaje contra la DC?
7. **PJ del foro**: ¿siguen siendo solo `dm`? ¿Se vinculan a un personaje de la app (`ficha_foro`) y, si es así, ve su dueño el historial del foro?
8. **Zonas**: ¿`dm` o `publico` por defecto? (Propuesta: `dm`.)
9. **Reglas ocultas**: ¿hay clases, dotes o reglas del server que los jugadores no deban ver? Hoy todas las reglas se leen con sesión.
10. **Compartir builds**: ¿también sin sesión? (MVP: con sesión.)
11. **Fijados y recientes**: ¿solo en el dispositivo o sincronizados por usuario?
12. **IA**: proveedor, modelo, coste y permiso de Nobody para enviar el texto de sus PDFs.
13. **Normas para jugadores**: ¿quién las escribe? En el repo solo existe "Ampliación de reglas para DMs".
14. **Edición de oficios**: ¿solo el admin o también los DMs? (Propuesta: solo el admin.)
