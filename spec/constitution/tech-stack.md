# Tech stack y arquitectura · Grimorio (Asgoria)

> Versión 2 (23/12/2026), repartida por features el mismo día. Sustituye a `spec/legacy/plan.md`. Cumple `mission.md`.
> Aquí está lo común a todas las features. Cada colección, con sus campos y reglas, está en el `plan.md` de su feature (tabla "Colección → feature", abajo).

## Arquitectura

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

## Estructura del repo

```
/
├─ CLAUDE.md                reglas de trabajo del agente
├─ apps/
│  ├─ web/                  SPA nueva: React + Vite; nace sin datos
│  │  └─ src/ app/ data/ features/ ui/ hooks/ styles/
│  ├─ legacy/               app v1 durante la transición (solo local, nunca se despliega; se borra en 009/T4)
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
├─ spec/
│  ├─ constitution/         mission, tech-stack, roadmap e inventario-codigo
│  ├─ features/NNN-slug/    spec, plan y tasks de cada feature
│  └─ legacy/               documentos v1 y sus maquetas (histórico)
├─ docs/
│  └─ design/               referencia visual: tokens, componentes y maquetas (la crea 001/T1)
└─ README.md                guía del mantenedor (P12)
```

Validación de la estructura propuesta (`apps/web`, `apps/pocketbase`, `packages/core`, `packages/reglas`, `content`, `scraper`, `scripts`): se mantiene, con estos cambios:

| Cambio | Por qué |
|---|---|
| `apps/legacy/` temporal | La app v1 mete `content/` en el bundle (contra P1). Se conserva para uso local hasta que `apps/web` hace lo mismo desde la BBDD (009/T4); así `apps/web` nunca importa contenido y se puede desplegar desde 002/T3. |
| `apps/pocketbase/jobs/` | El trabajo del plugin de Vite (derivados, enlaces, índice) necesita Node y leer todo el contenido; corre en la imagen de PocketBase, sin añadir un servicio a Coolify (ADR-04). |
| `data/` (`raw/` ignorado, `reglas/` versionado) | Separa los datos del juego del código y de `content/`. El JSON versionado deja ver en el diff qué cambió Nobody entre versiones del hak. Solo en el repo privado (P5). |
| `scripts/lib/` con el lector de `content/` | `loader.ts` y `build-content.ts` validan oficios con `oficio.ts`, que pasa a `packages/reglas`: dejarlos en `core` crearía un ciclo `core ↔ reglas`. Además, solo los usa la importación. |
| Esquema Zod del oficio en `core`, lógica en `reglas` | El esquema valida el frontmatter de `content/oficio/` como el del resto de tipos. Dependencias en un solo sentido: `reglas → core`. |
| `README.md` en la raíz | No existe; lo pide P12. |
| `CLAUDE.md`, `spec/` y `docs/design/` | La documentación, repartida por features (23/12/2026): cada sesión del agente lee la constitución y solo su feature. La referencia visual vive en `docs/design/`. |

Los workspaces (npm, un solo `package-lock.json`) se describen en `spec/features/002-infraestructura/plan.md` (Workspaces).

Qué se reaprovecha, qué se adapta y qué se descarta del código actual, ruta a ruta: `spec/constitution/inventario-codigo.md`.

## Stack

| Pieza | Elección | Estado |
|---|---|---|
| Front | Vite + React + TypeScript strict + React Router + CSS Modules | Se mantiene |
| Validación | Zod (v4) | Se mantiene |
| Markdown | `react-markdown` + `remark-gfm` + plugin propio de wikilinks | Se mantiene |
| Búsqueda | MiniSearch | Se mantiene; el índice lo genera el job (ver "Búsqueda") |
| Backend | PocketBase, versión fijada en `apps/pocketbase/Dockerfile` | Nuevo (decidido) |
| SDK | `pocketbase` (SDK JS oficial) en web, scripts y jobs | Dependencia nueva, se aprueba en 002/T2 |
| Lógica de servidor | Hooks JS de PocketBase (`pb_hooks`) | Nuevo |
| Jobs | Node LTS dentro de la imagen de PocketBase; bundle con Vite en modo SSR (sin dependencias nuevas) | Nuevo |
| Caché local | IndexedDB con un envoltorio propio | Nuevo, sin dependencia |
| PDF | `pdfjs-dist`, en un chunk que solo carga el admin | Dependencia nueva, se aprueba en 012/T1 |
| IA | API de un modelo, llamada desde `pb_hooks` | Proveedor por decidir (pregunta 12 de `spec/constitution/roadmap.md` (Preguntas abiertas)) |
| Extracción de reglas | Utilidades CLI de neverwinter.nim, invocadas desde `scripts/reglas/` | Externo, solo en la máquina del mantenedor |
| Importador del foro | Playwright (lib) + turndown, en `scraper/` | Se mantiene |
| Despliegue | Coolify en VPS propio; HTTPS con su proxy | Nuevo (decidido) |
| Backups | Backups programados de PocketBase a almacenamiento compatible con S3 | Nuevo (decidido) |
| Tipografías | Las que fije 001/T1 (hoy `@fontsource/*`) | Se decide en 001/T1 |

## Reglas de acceso

Reglas en pseudocódigo. `null` = solo superusuario. Hooks y jobs escriben con privilegios de la app. Toda colección tiene `id`, `created` y `updated`.

```
logueado := auth.id != "" && auth.estado = "activo"
esDM     := logueado && auth.rol in ("dm", "admin")
esAdmin  := logueado && auth.rol = "admin"
dueñoPJ  := personaje.owner = auth.id          // colecciones que cuelgan de un personaje
```

Toda colección nueva declara sus cinco reglas (list, view, create, update, delete) en una migración y amplía `scripts/comprobar-acceso.ts` (P1, ADR-02).

### Colección → feature

| Colección (o dato) | Feature | Dónde |
|---|---|---|
| `users`, `lista_blanca`, `ajustes` | 003 | `spec/features/003-acceso-discord/plan.md` (Modelo de datos) |
| `clases`, `dotes`, `habilidades`, `razas`, `conjuros`, `objetos_base`, `propiedades_objeto`, `tablas`, `reglas_casa` | 004 | `spec/features/004-reglas-motor-manuales/plan.md` (Modelo de datos) |
| `NivelElegido`, `AltaPersonaje` (esquemas Zod, no colecciones) | 004 | `spec/features/004-reglas-motor-manuales/plan.md` (Niveles y alta) |
| `personajes`, `inventario` | 005 | `spec/features/005-personajes/plan.md` (Modelo de datos) |
| `oficios`, `progreso_oficio` | 006 | `spec/features/006-oficios/plan.md` (Modelo de datos) |
| `cambios_reglas` | 007 | `spec/features/007-admin-novedades/plan.md` (Modelo de datos) |
| `entradas`, `indices` | 008 | `spec/features/008-grimorio-importacion/plan.md` (Modelo de datos) |
| Fijados y recientes (`localStorage`, no es colección) | 009 | `spec/features/009-grimorio-app/plan.md` (Fijados y recientes) |
| `notas` | 010 | `spec/features/010-notas-trasfondo/plan.md` (Modelo de datos) |
| `builds` | 011 | `spec/features/011-planificador/plan.md` (Modelo de datos) |
| `importaciones_pdf` | 012 | `spec/features/012-importar-pdf/plan.md` (Modelo de datos) |

## Importación de contenido (relanzable)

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
             job de derivados e índices (spec/features/008-grimorio-importacion/plan.md (Job de derivados e índices))
```

El script nace en 006/T1 solo para oficios y 008/T2 lo amplía a las entradas (ADR-15).

## Lectura

```
"Entrar con Discord" ─▶ token ─▶ SDK pocketbase
  listas   entradas (sin cuerpo: fields=id,tipo,slug,titulo,aliases,tags,resumen,zona,datos,visibilidad,derivados)
  ficha    entradas/{id} con cuerpo ─▶ @grimorio/core en el cliente (historial, situación, creador)
  oficio   oficios/{id} ─▶ @grimorio/reglas (catálogo, totales, fabricar)
  reglas   colecciones de reglas sin descripcion ─▶ IndexedDB por ajustes.reglas_rev; descripción al abrir el manual
  índice   indices (nivel del rol, fichero protegido) ─▶ MiniSearch.loadJSON + documentos propios del usuario
```

Cerrar sesión borra IndexedDB (cachés de datos). Los fijados y recientes de `localStorage` solo guardan tipo y slug, van por usuario y se conservan.

## Búsqueda

- MiniSearch con las opciones de hoy: `title` 4, `aliases` 3, `tags` 2, `resumen` 1,5, `body` 1; `prefix`, `fuzzy: 0.2`, `combineWith: 'AND'`; normalización (minúsculas, sin tildes ni apóstrofos) al indexar y al consultar.
- Documentos del job (`spec/features/008-grimorio-importacion/plan.md` (Job de derivados e índices)): entradas y sus partes (entradas de historial, bloques de situación, recetas, componentes y habilidades de oficio, blueprints) y manuales.
- Documentos propios (personajes, builds y notas que el usuario puede leer): índice en el cliente, que la palette une al descargado.
- Hasta que 008/T3 los mete en el índice, los manuales tienen su propio buscador sobre las tablas en caché (004/T6, ADR-15).
- Hoy `content/` ocupa 16 MB, casi todo historiales de PJ: el índice `dm` será grande. 008/T3 mide los dos índices comprimidos y anota aquí el tamaño; si el `dm` no es razonable en móvil, el de móvil deja fuera el texto de las entradas de historial.

## Decisiones (ADR-lite)

1. **ADR-01 · PocketBase, única fuente de verdad** (decidido). Contenido, reglas y datos de jugador viven en PocketBase; `content/`, `scraper/` y `data/reglas/` solo importan. Consecuencia: importaciones idempotentes que respetan lo editado en la app.
2. **ADR-02 · Acceso solo por reglas de colección** (decidido). Front sin datos; los cinco permisos de cada colección en migraciones; helpers `logueado`, `esDM`, `esAdmin`; `scripts/comprobar-acceso.ts` con un canario.
3. **ADR-03 · Una colección `entradas` con `datos` JSON por tipo.** Alternativa descartada: una colección por tipo. Así se reutilizan `schemas.ts` y el modelo de `content/` tal cual, hay una sola regla de visibilidad y los campos comunes son columnas filtrables. Coste: PocketBase no valida el interior de `datos`; lo validan Zod en el cliente, la importación y el job.
4. **ADR-04 · Derivados, enlaces e índices en un job Node dentro de la imagen de PocketBase.** Mismas funciones puras que el plugin de Vite. Descartado: calcularlos en el navegador de cada DM (16 MB de contenido), en el JS de `pb_hooks` (remark y MiniSearch no están pensados para ese motor) o en un tercer servicio de Coolify.
5. **ADR-05 · Búsqueda con índices precalculados por nivel**, servidos como ficheros protegidos, más un índice en el cliente para lo propio. Descartado: FTS5 de SQLite tras una ruta propia (no tolera erratas) y un buscador en servidor (otro servicio).
6. **ADR-06 · Reglas en capas.** `datos_juego` (base + Asgoria, con la prioridad del juego) + `ajuste_manual` del admin. Reimportar reemplaza `datos_juego`, respeta los ajustes y marca conflictos.
7. **ADR-07 · Motor en el cliente**, puro y compartido por ficha, subida de nivel y planificador. El servidor no revalida builds en el MVP. Riesgo aceptado: alguien podría guardar por la API una ficha inválida; el motor la marca al abrirla.
8. **ADR-08 · Niveles como lista JSON (`NivelElegido`)**, con la misma forma en `personajes` y `builds`: un motor, dos experiencias; adoptar y comparar con el plan es comparar dos listas. Un personaje que ya existe en el server empieza con un `AltaPersonaje` (su estado hasta el nivel N, de una vez, sin detalle por nivel ni fechas) y `niveles` sigue desde N + 1; el motor calcula con el alta y la valida en su estado final, solo con avisos (HU-J02b).
9. **ADR-09 · Oficio como un registro** con `grupos` y `habilidades` en JSON, con la forma de hoy. Reutiliza `oficio.ts` y `oficio-craft.ts`; el diff del PDF trabaja sobre esa forma. Los inventarios guardan el componente por su clave normalizada, así que renombrar exige migrarlos (007/T4).
10. **ADR-10 · IA solo en el servidor y nunca sin revisión** (decidido, P3). Texto extraído en el cliente, llamada desde `pb_hooks` con la clave en una variable de entorno, salida validada con Zod, diff y una decisión por cambio.
11. **ADR-11 · Solo Discord** (decidido). Lista blanca y membresía en el hook de autenticación; roles a mano.
12. **ADR-12 · Monorepo con npm workspaces** y paquetes como TypeScript fuente, sin build de paquetes ni gestores de monorepo nuevos (Turbo, pnpm…).
13. **ADR-13 · `apps/legacy` durante la transición.** La app v1 sigue funcionando en local (con el contenido en el bundle, nunca desplegada) hasta que 009/T4 cubre lo mismo desde la BBDD; entonces se borra. `apps/web` nace sin datos y se puede desplegar desde 002/T3.
14. **ADR-14 · Fijados y recientes en `localStorage` por usuario**, como hoy; pendiente de confirmar (pregunta 11 de `spec/constitution/roadmap.md` (Preguntas abiertas)).
15. **ADR-15 · La demo para Nobody va antes que el Grimorio** (decidido, 23/12/2026). Reglas, manuales, personajes, oficios, admin y Novedades (features 001 a 007) son lo que convence al dueño del server; los DMs ya tienen el Grimorio v1 en local (`apps/legacy`). Consecuencias: la colección `oficios`, su importación y la vista de oficio salen del Grimorio a 006/T1, y 008/T2 amplía la importación a las entradas; los manuales tienen su propio buscador (004/T6) hasta que 008/T3 los mete, con los oficios `publico`, en el índice, y 009/T4 los encuentra con `Ctrl+K`; `apps/legacy` sigue en local hasta 009/T4.

## Riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Una regla de acceso mal escrita expone contenido `dm` o datos de otro jugador | Alto | Helpers comunes; `scripts/comprobar-acceso.ts` con canario, ampliado por cada tarea que toca colecciones; revisar el diff de las migraciones |
| `derivados` o un índice copian texto `dm` en algo `publico` | Alto | `derivados` solo con datos propios e ids; índices construidos por nivel; buscar el canario en el índice `publico` (008/T3) |
| Un cuerpo `publico` enlaza a una entrada `dm` y el slug del wikilink revela algo | Medio | Aviso y confirmación al publicar (009/T6); para el jugador se muestra como texto |
| PocketBase no valida el interior de los JSON | Medio | Zod en cliente, importación y job (el job informa de lo inválido); DMs y admin de confianza |
| Lanzar Node desde la imagen de PocketBase no encaja con `pb_hooks` | Medio | Spike en 008/T3; plan B: tarea programada de Coolify en el mismo contenedor |
| El índice `dm` pesa demasiado para el móvil | Medio | Medirlo en 008/T3; carga en segundo plano; versión sin texto de historiales para móvil |
| Comprobar la membresía del servidor de Discord pide un bot o un permiso extra | Medio | El MVP funciona con lista blanca; 003/T3 elige y documenta |
| Panel de PocketBase expuesto a internet | Alto | MFA, contraseñas largas, dos superusuarios, restricción por IP si se puede |
| Pérdida del VPS o del volumen | Alto | Backups fuera del VPS desde 002/T4, antes de datos reales; restauración probada |
| PocketBase aún no es 1.0 y cambia de API entre versiones | Medio | Versión fijada; actualizar en una tarea propia, con backup previo |
| Un push a `master` aplica una migración rota en producción | Medio | Probar la migración en local desde cero; backup manual antes de desplegar |
| Las fuentes de Asgoria (hak o NWSync) no están confirmadas o cambian a menudo | Medio | 004/T1 documenta los dos caminos; extracción relanzable con diff visible en `data/reglas/` |
| Reextraer depende del mantenedor (Node + neverwinter.nim) | Medio | Guía paso a paso en `README.md`; propuesta futura: subir el hak desde el panel admin |
| Una regla programada a mano está mal | Alto | Fuente de cada regla en `REGLAS-MOTOR.md`; casos de referencia contra personajes reales del juego (004/T4, 004/T5, 005/T5) |
| Validación de builds solo en el cliente | Bajo | El motor marca lo inválido al abrir; los DMs lo ven |
| Enviar el texto de un PDF a un proveedor de IA saca datos del server fuera | Medio | Permiso de Nobody antes de 012/T2 (P5); proveedor que no entrene con los datos; solo el texto del PDF |
| La IA inventa o malinterpreta | Medio | Zod + diff + aceptar uno a uno (P3) |
| PDF escaneado, sin texto | Bajo | Se detecta y se informa; sin OCR en el MVP |
| Renombrar un componente deja inventarios huérfanos | Medio | El editor de oficios los migra (007/T4) |
| Dos DMs editan la misma entrada | Bajo | Aviso por `updated` antes de sobrescribir (009/T5) |
| Enlaces o derivados desfasados tras renombrar | Bajo | El job recalcula también las entradas que enlazan; pasada completa diaria |
| Las recetas no dicen qué habilidad las desbloquea | Medio | Campo nuevo en 006/T2; lo rellenan admin o DMs; sin él, el simulador avisa |
| Uso de ficheros del juego (licencia) | Medio | Datos privados (P5): nunca publicados, nunca en el bundle |
