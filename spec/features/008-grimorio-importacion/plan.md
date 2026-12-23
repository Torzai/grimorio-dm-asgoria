# 008 · Grimorio: importación · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/`. Los helpers de las reglas de acceso están en `spec/constitution/tech-stack.md` (Reglas de acceso)._

## Modelo de datos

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

**`indices`**: `nivel` (select `publico` \| `dm`), `archivo` (file **protegido**), `rev` (int), `generado_en` (date). Reglas: list / view `(nivel = "publico" && logueado) || esDM` · create / update / delete `null` (los escribe el job). Un fichero protegido solo se descarga con token de fichero y cumpliendo la regla de view.

## Importación de entradas

El flujo está en `spec/constitution/tech-stack.md` (Importación de contenido). `scripts/importar-contenido.ts` ya existe desde 006/T1 para oficios (`spec/features/006-oficios/plan.md` (Importación de oficios)); T2 le añade las entradas.

## Job de derivados e índices

Sustituye a `compute()` de `src/content/vite-plugin-content.ts` (en `apps/legacy/` desde 002/T1).

- Corre en Node dentro de la imagen de PocketBase. Lo disparan un hook tras guardar (agrupando) y un cron de respaldo cada 15 min que solo trabaja si hay cambios. El mecanismo (lanzar Node desde `pb_hooks` o tarea programada de Coolify en el mismo contenedor) se decide en el spike de T3 y se anota aquí.
- Lee como superusuario y aplica las mismas funciones puras que hoy: historiales, situación, resolución de nombres de PJ, grafo de enlaces y documentos de búsqueda de oficios y Creador.
- Escribe `derivados` y `enlaces` de las entradas cambiadas y de las que las enlazan; una vez al día, una pasada completa.
- Genera dos índices, cada uno **solo con documentos de su nivel**:
  - `publico`: entradas `publico`, oficios `publico` y manuales (clases, dotes, conjuros, habilidades).
  - `dm`: todo lo anterior más entradas y oficios `dm`.
- Las opciones de búsqueda y el tamaño medido de los índices, en `spec/constitution/tech-stack.md` (Búsqueda).
