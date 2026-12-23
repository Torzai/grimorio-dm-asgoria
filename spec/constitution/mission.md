# Misión · Grimorio (Asgoria)

> Documento rector, junto con `tech-stack.md` y `roadmap.md`. Las features lo respetan; si una tarea choca con él, se para y se consulta al humano.
> Versión 2 (23/12/2026), repartida por features el mismo día. La versión 1 (app local de solo lectura para DMs) está en `spec/legacy/` (`constitution.md`, `spec.md`) y ya no rige.

## Propósito

Una sola app web con roles (**jugador**, **dm**, **admin**), desplegada en un VPS propio, para el servidor de rol Asgoria (Neverwinter Nights: Enhanced Edition, D&D 3.5):

- Los **jugadores** llevan sus personajes validados por las reglas del server, planifican builds, crean objetos, gestionan inventario y oficios y consultan los manuales.
- Los **DMs** tienen el Grimorio (lore, NPCs, casas, situación por regiones, PJs del foro, normas DM, Creador), lo editan y ven los personajes de todos.
- El **admin** (Nobody, dueño del server) mantiene usuarios, reglas, clases, oficios y recetas.

Se entra con Discord. Según el rol, cada usuario ve sus personajes, el Grimorio de los DMs o la administración de reglas. PocketBase guarda todo y decide quién ve qué. Todo se usa y se edita desde el navegador, primero en el móvil. Fuera del mantenedor técnico, nadie necesita Node ni git.

## Roles

| Rol | Quién | Qué hace |
|---|---|---|
| `jugador` | Cualquier usuario admitido (rol por defecto) | Sus personajes, builds, objetos, inventario, oficios y notas; lee manuales, reglas, Novedades, normas y lo marcado `publico` |
| `dm` | Narradores | Lo del jugador con sus propios personajes; el Grimorio completo (leer y editar); lee personajes, evolución, inventarios y notas visibles de todos |
| `admin` | Nobody, dueño del server, que reprograma clases y oficios a menudo | Lo del DM; usuarios, roles y lista blanca; reglas, clases, oficios, recetas y reglas de la casa; importar PDFs |

Fuera de la app:
- **Superusuario de PocketBase** (Nobody y el mantenedor): cambios masivos desde el panel.
- **Mantenedor** (perfil técnico): relanza importaciones y la extracción de reglas, despliega y vigila los backups.

Acceso:
- Login con Discord OAuth2, limitado a miembros del servidor de Discord de Asgoria.
- Al empezar, solo entra la **lista blanca** (Zai, Kmos, Nobody). El acceso no se abre a jugadores hasta que Nobody lo apruebe; entonces el admin activa "Abrir a miembros del servidor de Discord".
- Los roles se asignan a mano. Previsto al empezar: Nobody `admin`, Zai y Kmos `dm`.

## Visibilidad

`publico` significa "cualquier usuario con sesión activa", no anónimo: sin login no se ve nada.

| Dato | Lee | Escribe |
|---|---|---|
| Entradas del Grimorio con visibilidad `dm` (valor por defecto): lore, NPCs, casas, situación por regiones, normas DM, Creador, PJs del foro, zonas | dm, admin | dm, admin |
| Entradas con visibilidad `publico` | Todos con sesión | dm, admin |
| Reglas (clases, dotes, habilidades, razas, conjuros, objetos base, propiedades de objeto), reglas de la casa, oficios `publico` | Todos con sesión | admin |
| Novedades (cambios visibles) | Todos con sesión | Automático; el admin oculta |
| Personajes, inventario, progreso de oficio, builds | Su dueño; dm y admin leen | Su dueño |
| Build compartida | Cualquiera con sesión que tenga el enlace | Su dueño |
| Nota privada | Su dueño | Su dueño |
| Nota visible para DMs | Su dueño, dm, admin | Su dueño |
| Usuarios | Cada uno el suyo; dm y admin ven nombre y rol | admin (rol y estado) |
| Ajustes (acceso abierto o no, servidor de Discord, versión de las reglas) | Todos con sesión | admin |
| Lista blanca, importaciones de PDF | admin | admin |

Un DM o el admin cambia una entrada de `dm` a `publico` (se irá abriendo poco a poco). PJs del foro y zonas no se citan en las decisiones de visibilidad: entran como `dm` (preguntas 7 y 8 de `spec/constitution/roadmap.md` (Preguntas abiertas)).

## Principios no negociables

Cada principio dice cómo se verifica. P9 (calidad de código), P10 (verificación) y P11 (flujo SDD) son reglas de trabajo del agente y están en `/CLAUDE.md`.

### P1 · La visibilidad la garantiza el servidor
- Ningún dato restringido (visibilidad `dm`, datos de otro jugador, datos extraídos del juego o del server) viaja en el bundle, en chunks estáticos ni en ficheros públicos. El front desplegado no contiene datos.
- Todo dato se sirve desde PocketBase tras el login y lo filtran las reglas de acceso de su colección. Ocultar algo con un `if` en el cliente no es control de acceso.
- Lo derivado (índices de búsqueda, resúmenes, enlaces) se genera por nivel de visibilidad y nunca copia texto de una entrada más restringida que aquella donde se guarda.
- Las colecciones y sus reglas de acceso viven en migraciones versionadas (`apps/pocketbase/pb_migrations/`). En producción, el panel de PocketBase se usa para datos, no para cambiar esquema ni reglas.
- **Se verifica:** el build del front no contiene cadenas de `content/` ni el canario `dm`; `scripts/comprobar-acceso.ts` pasa con cuentas jugador, dm y admin; toda colección nueva declara sus cinco reglas (list, view, create, update, delete).

### P2 · Una sola fuente de verdad
- PocketBase es la única fuente de verdad de contenido, reglas y datos de jugador.
- `content/`, `scraper/` y `data/reglas/` son fuentes de **importación**. Importar es relanzable y nunca pisa en silencio lo editado en la app: lo salta y lo informa, salvo orden explícita (`--forzar`).
- Lo derivado se puede borrar y regenerar sin perder nada.
- **Se verifica:** relanzar una importación sin cambios en la fuente no modifica ningún registro; una entrada editada en la app sobrevive a una reimportación.

### P3 · La IA propone, un humano decide
- Ninguna salida de un modelo de IA se escribe en la BBDD sin que un admin acepte cada cambio, uno a uno, en una pantalla de revisión.
- La salida se valida con el esquema Zod antes de mostrarse; lo que no valida se descarta y se explica.
- Las claves de API solo existen en el servidor.
- **Se verifica:** el flujo de importación de PDF no tiene ningún camino que escriba en la BBDD sin decisiones registradas; la clave no aparece en el bundle.

### P4 · Mobile-first
- Cada pantalla se diseña y se comprueba primero a **390 px** y después en escritorio (1280–1920 px).
- Sin scroll horizontal a 390 px; objetivos táctiles de 44 × 44 px como mínimo; todo lo que tiene atajo de teclado tiene también un control visible.
- **Se verifica:** la comprobación de toda tarea de UI incluye 390 px.

### P5 · Datos privados
- Los datos extraídos del juego y del server (2DA, TLK, hak, manuales, PDFs de Nobody) solo viven en este repo privado y en la BBDD. No se publican, no se redistribuyen y no se sirven sin login. Enviarlos a un servicio externo (p. ej. un modelo de IA) requiere el permiso previo del admin del server.
- De cada usuario se guarda lo mínimo para el login: id de Discord, nombre visible y avatar. El email, si PocketBase lo pide, nunca se muestra. Ni mensajes privados ni datos de terceros.
- Las notas privadas de un jugador no las lee nadie más desde la app, tampoco DMs ni admin.
- Repo privado. Ningún secreto en el repo: `.env*`, `scraper/auth.json`, `scraper/raw/` y `data/raw/` van en `.gitignore`; los secretos de producción viven en Coolify o en los ajustes de PocketBase.
- **Se verifica:** `git status` sin secretos ni datos en bruto; reglas de `notas` comprobadas con `scripts/comprobar-acceso.ts`.

### P6 · Validado con un único código, sin inventar reglas
- Los esquemas Zod viven en `packages/core` (contenido) y `packages/reglas` (reglas, niveles, objetos, oficios) y los usan el cliente, la importación y los jobs.
- Lo que el motor calcula sale de las tablas extraídas del juego (con los cambios de Asgoria) o de reglas de la casa configuradas en la BBDD. Lo que se programa a mano (reglas del juego que no están en tablas) se documenta en `packages/reglas/REGLAS-MOTOR.md` con su fuente.
- No se inventan reglas, clases, dotes ni oficios. Si falta un dato, se pregunta.
- **Se verifica:** cada regla programada a mano tiene su entrada en `REGLAS-MOTOR.md`.

### P7 · Diseño por tokens, accesible
- La referencia visual es `/docs/design/`, que entrega la tarea 001/T1. `/spec/legacy/design/` es histórico: ninguna tarea lo usa. Hasta que 001/T1 esté hecha, las tareas de UI no fijan estilo.
- Colores, tipografías, espaciados y radios salen de tokens CSS. Prohibidos los hex sueltos en componentes.
- Contraste AA (4.5:1 en texto normal), foco visible, `<button>` y `<a>` reales, `aria-label` en botones de solo icono, navegación principal usable con teclado.
- Sin librerías de componentes pesadas (MUI, Ant, Chakra…).

### P8 · Simplicidad y dependencias cerradas
- El stack lo fija `spec/constitution/tech-stack.md`. Añadir una dependencia de runtime se justifica en la tarea y lo aprueba el humano.
- Código propio pequeño y legible antes que una librería para algo trivial.

### P12 · Operación heredable
- `README.md` en la raíz, para el mantenedor: arrancar en local, desplegar, importar contenido, extraer reglas, backups y restauración.
- Backups automáticos fuera del VPS desde antes de meter datos reales, con una restauración probada.
- Narradores y jugadores no instalan nada.

## Conceptos

| Concepto | Qué es |
|---|---|
| Entrada | Ficha del Grimorio. Tipos actuales: `npc`, `pj` (PJ del foro), `zona`, `lore`, `cronica` (situación por regiones), `creador`, `comando`, `sesion`. Mismos campos que el frontmatter de hoy (`spec/legacy/spec.md` (Modelo de contenido)) y cuerpo en markdown. |
| PJ del foro | Entrada `pj` importada del foro, con su historial de quests. Es material de DM; no es un personaje de la app. |
| Personaje | De un jugador. Raza, atributos y niveles con fecha. Si ya existía en el server, empieza con un alta. |
| Alta | Estado de un personaje que ya existe en el server, hasta un nivel N, metido de una vez sin el detalle de cada nivel ni fechas (HU-J02b). Desde ahí se sube de nivel normal. |
| Build | Plan de niveles 1–40 sin fechas; misma forma que los niveles de un personaje. |
| Objeto, inventario | Objeto del minicreador (tipo base + propiedades) o componente de oficio, con cantidad, en el inventario de un personaje. |
| Oficio | Recetas en grupos, habilidades y tiradas (hoy, Encantamiento). |
| Regla | Fila de una tabla del juego con su capa (base o Asgoria) y un ajuste manual opcional. |
| Regla de la casa | Comportamiento del motor que el admin activa y parametriza. |
| Cambio (Novedad) | Registro automático de una alta, cambio o baja en reglas u oficios. |

## Requisitos no funcionales

| ID | Requisito |
|---|---|
| RNF-01 | Usable a 390 px sin scroll horizontal y en escritorio de 1280 a 1920 px; objetivos táctiles ≥ 44 px |
| RNF-02 | Búsqueda < 50 ms con el índice cargado y 2.000 documentos |
| RNF-03 | Tras el login, primera pantalla útil en < 3 s en un móvil con 4G (throttling "Fast 4G" de DevTools) |
| RNF-04 | Recalcular una ficha o validar una build de nivel 40: < 100 ms en un móvil medio |
| RNF-05 | Solo HTTPS; PocketBase acepta peticiones solo desde el dominio del front (CORS) |
| RNF-06 | Backup diario de PocketBase fuera del VPS, retención ≥ 30 días, restauración probada (pérdida máxima: 24 h) |
| RNF-07 | Contraste AA y navegación principal completa con teclado |
| RNF-08 | Últimas dos versiones de Chrome, Firefox, Safari en iOS y Chrome en Android |
| RNF-09 | El front desplegado no contiene datos: ni contenido ni tablas del juego |

## Fuera del MVP

- **Fuera del MVP** · Simulación de combate o de daño.
- **Fuera del MVP** · Sincronizar con el `.bic` o con el estado real del server: la ficha se lleva a mano.
- **Fuera del MVP** · Eventos y peticiones a DMs.
- **Fuera del MVP** · Sincronizar roles de Discord: los roles se asignan a mano en la app.
- **Fuera del MVP** · Catálogo de objetos del módulo: solo el minicreador con tipos base y propiedades del juego.
