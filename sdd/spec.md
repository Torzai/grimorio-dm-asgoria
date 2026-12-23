# Spec — Grimorio (Asgoria)

> Versión 2 (23/12/2026). Sustituye a la spec de la app local (`sdd/legacy/spec.md`). Decisiones técnicas en `plan.md`; trabajo en `tasks.md`.

## 1. Producto

Una sola app web, desplegada en un VPS propio, para el servidor de rol Asgoria (NWN:EE, D&D 3.5). Se entra con Discord. Según el rol, cada usuario ve sus personajes, el Grimorio de los DMs o la administración de reglas. PocketBase guarda todo y decide quién ve qué. Todo se consulta y se edita desde el navegador, en el móvil primero.

## 2. Roles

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

## 3. Visibilidad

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

Un DM o el admin cambia una entrada de `dm` a `publico` (se irá abriendo poco a poco). PJs del foro y zonas no se citan en las decisiones de visibilidad: entran como `dm` (ver Preguntas abiertas en `plan.md`).

## 4. Historias de usuario

### Comunes

**HU-C01 · Entrar con Discord**
- La pantalla de entrada tiene un solo botón: "Entrar con Discord".
- Una cuenta fuera de la lista blanca (o, con el acceso abierto, que no es miembro del servidor de Discord de Asgoria) no obtiene sesión, no crea usuario y ve "Tu cuenta aún no tiene acceso. Habla con un DM.".
- La sesión sobrevive a recargar. "Cerrar sesión" la cierra y borra las cachés de datos del dispositivo (los fijados y recientes, que solo guardan referencias, se conservan).
- Un usuario bloqueado pierde el acceso en su siguiente petición.

**HU-C02 · Buscador global**
- `Ctrl+K` / `Cmd+K` lo abre desde cualquier pantalla; en móvil hay un botón de búsqueda siempre visible. `Esc` cierra y devuelve el foco.
- Busca en todo lo que el rol puede ver: entradas y sus partes (entradas de historial, bloques de situación, recetas, componentes, blueprints), manuales y lo propio (personajes, builds, notas).
- Tolera tildes, mayúsculas, apóstrofos, prefijos y erratas leves ("aguila" encuentra "Águila"; "draknar", "Drak'Nar"; "lobo terr", "Lobo Terrible").
- Resultados agrupados por tipo, `↑/↓` y `Enter`; vista previa en escritorio.
- Una entrada `dm` con una cadena canario nunca aparece para un jugador: ni en los resultados ni en el fichero de índice que descarga.
- Con el índice cargado, responde en menos de 50 ms.

**HU-C03 · Navegación por rol**
- La navegación muestra solo las secciones del rol.
- Abrir la URL de una sección ajena muestra "No tienes acceso" y ningún dato: PocketBase no los sirve.

### Jugador

**HU-J01 · Varios personajes**
- Crear, renombrar y archivar personajes. Selector siempre a mano (en la cabecera en móvil).
- Cada dispositivo recuerda el último personaje elegido.

**HU-J02 · Crear personaje y subir de nivel**
- Crear: nombre, raza, sexo, alineamiento, deidad, atributos base y nivel 1 (clase, dotes, habilidades y conjuros), validado por el motor.
- Subir de nivel: un asistente que solo ofrece opciones legales para el nivel siguiente (clase, dotes, puntos de habilidad, conjuros y mejora de atributo cuando toca) y guarda la fecha.
- Un nivel inválido no se guarda. Un personaje que queda inválido por un cambio de reglas no se toca: se marca con el motivo y el nivel.

**HU-J03 · Mi personaje**
- Estado actual calculado por el motor: atributos (base, raza, niveles y objetos), PG, ataque base, salvaciones, CA, habilidades (rangos y total), dotes, conjuros conocidos y por día, y PX hasta el siguiente nivel si se anotan.
- PG con la regla de la casa activa: dado máximo de cada nivel + mod. de CON actual × nivel + bonificadores como Dureza. Si cambia la CON, se recalculan todos los niveles.
- Cada clase, dote, conjuro y habilidad enlaza a su manual.
- Lo inválido se señala con el motivo y el nivel.

**HU-J04 · Evolución**
- Línea de tiempo por fecha que mezcla las subidas de nivel con las notas de PNJ y de quests del personaje, con filtro por tipo.

**HU-J05 · Siguiente nivel según el plan**
- Con un plan adoptado, "Siguiente nivel" muestra lo que el plan prevé para el nivel N+1.
- Cada nivel ya subido que difiere del plan (clase, dotes, habilidades, conjuros o atributo) se marca como desviación, con el detalle.
- Si una desviación hace inalcanzable el resto del plan, se avisa desde qué nivel.

**HU-J06 · Planificador "quiero hacerme…"**
- Builds de nivel 1 a 40 que no afectan a ningún personaje.
- Validación en vivo: prerrequisitos de dotes y de clases de prestigio, puntos y rangos máximos de habilidad, conjuros elegibles. Lo inválido se marca en el nivel donde falla, diciendo qué falta.
- Varias builds por cuenta; duplicar y borrar.
- Mismo motor que la ficha.

**HU-J07 · Compartir y adoptar**
- "Compartir" da un enlace. Quien lo abre con sesión ve la build en solo lectura y puede copiarla a las suyas. Sin el enlace no se encuentra: no se lista.
- "Adoptar" asigna una build como plan de un personaje propio (si es ajena, primero se copia). Un personaje tiene como mucho un plan.

**HU-J08 · Minicreador de objetos**
- Se elige un tipo base del juego (`baseitems.2da`) y propiedades del juego (`itempropdef.2da` e `iprp_*`) con su subtipo y valor; p. ej. armadura +3, reducción de daño perforante 1/-, +4 a Sigilo.
- Solo se ofrecen las propiedades que el juego admite para ese tipo base.
- Los objetos propios del módulo no se cargan (fuera del MVP, §7).

**HU-J09 · Equipar y efectos en la ficha**
- Huecos del juego; un objeto solo entra en los huecos que admite su tipo base.
- Lo equipado suma en la ficha: CA, atributos, habilidades, salvaciones, ataque y daño, con el apilamiento del juego (del mismo tipo de bonificador cuenta el mayor).
- Reducciones, inmunidades y efectos raros se listan en la ficha sin calcularse.

**HU-J10 · Inventario**
- Un inventario por personaje con objetos y componentes de oficio, con cantidad, buscador y filtro por tipo.

**HU-J11 · Oficios**
- Progreso por personaje y oficio: habilidades aprendidas (respetando lo que cada una requiere) y AXP.
- Consulta del oficio como en el Grimorio actual: recetas, componentes, habilidades y tiradas.
- "¿Qué puedo fabricar?" con las habilidades del personaje y los componentes de su inventario: "Puedes hacer ya", "Encadenando" y "Te falta poco", con la lógica actual de Encantamiento.
- Una receta que pide una habilidad no aprendida no sale en los dos primeros bloques. Hoy las recetas no dicen qué habilidad las desbloquea (Preguntas abiertas): mientras falte el dato, el simulador lo avisa.

**HU-J12 · Manuales**
- Clases, dotes, conjuros y habilidades con su descripción del juego y los cambios de Asgoria; buscables, filtrables y con URL propia enlazable desde la ficha.
- Una clase muestra su progresión (ataque base, salvaciones, dotes por nivel) y, si es de prestigio, sus requisitos. Una dote muestra sus prerrequisitos.

**HU-J13 · Notas de PNJ y quests**
- Notas por personaje, de tipo PNJ o quest, con título, texto en markdown y fecha.
- Cada nota es privada (solo su dueño) o visible para los DMs. Por defecto, privada.
- Una nota de PNJ puede enlazar a una entrada del Grimorio que el jugador pueda ver.

**HU-J14 · Trasfondo y normas**
- Trasfondo en markdown dentro del personaje; sustituye a la ficha del foro y lo leen los DMs.
- Sección "Normas" con las entradas de normas marcadas `publico`.

**HU-J15 · Novedades**
- Lista por fecha de los cambios en reglas, reglas de la casa, oficios y recetas, en lenguaje llano ("Encantamiento · <receta>: DC antes → después"), con enlace a lo que cambió.
- Indicador de novedades no leídas (por dispositivo).

**HU-J16 · Grimorio público**
- Las entradas `publico` se leen con las mismas vistas del Grimorio, sin edición.
- Un enlace a una entrada que el jugador no puede ver se muestra como texto, sin enlace ni pistas de su destino.

### DM

**HU-D01 · Grimorio servido desde la BBDD**
- Todo lo que hace hoy el Grimorio local funciona sobre PocketBase: listas y filtros en la URL, fichas por tipo, wikilinks y backlinks, PJ con historial navegable, situación por regiones con anexos, lore importado de un hilo, PNJ con secretos, oficios, Creador, palette, fijados y recientes.
- El comportamiento detallado es el de `sdd/legacy/spec.md` (HU-01 a HU-05, HU-10 a HU-14 y §3), salvo lo que cambia esta spec: los datos vienen de PocketBase, se edita en la app y cada entrada tiene visibilidad. El diseño es el nuevo (`/sdd/design/`), no el legacy.
- Se acepta reproduciendo los casos de aceptación de T06d, T15, T15b, T15c, T16, T17b y T18 de `sdd/legacy/tasks.md` con los datos importados, solo en lo funcional: donde un caso compara con una maqueta legacy, manda `/sdd/design/`.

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

**HU-D04 · Personajes de los jugadores**
- Lista de todos los personajes con dueño, nivel, clases y fecha de la última subida.
- Ficha, evolución, inventario y notas visibles para DMs de cada uno, en solo lectura. Las notas privadas no aparecen.

**HU-D05 · Pendiente de definir**
- El resto de la parte DM no está definido (Preguntas abiertas en `plan.md`).

### Admin

**HU-A01 · Usuarios y acceso**
- Lista de usuarios con rol y estado; cambiar el rol (jugador, dm, admin) y bloquear.
- Gestionar la lista blanca (id de Discord y nombre).
- Interruptor "Abrir a miembros del servidor de Discord", apagado al empezar.
- Nadie cambia su propio rol por la API.

**HU-A02 · Reglas y clases**
- Ver y editar clases, dotes, habilidades, razas, conjuros, objetos base y propiedades. Cada fila muestra de qué capa viene (juego base o Asgoria) y admite un ajuste manual encima.
- Reimportar las tablas no borra los ajustes manuales. Si la tabla cambió algo que tiene ajuste, la fila se marca "en conflicto" para revisarla.
- Para cambios masivos, el panel de PocketBase; esos cambios también quedan en el historial (HU-A05).

**HU-A03 · Reglas de la casa**
- Lista de las reglas de la casa que el motor sabe aplicar, cada una con activar/desactivar y sus parámetros.
- La primera, activa desde el principio: PG siempre al máximo (HU-J03).
- Una regla de la casa que el motor no conoce se pide como tarea; desde la app no se escribe lógica.

**HU-A04 · Oficios y recetas**
- Editar un oficio: grupos; recetas con componentes, cantidad, produce, nivel, DC, disponible, requisitos y efecto; habilidades con número, nivel, requiere y AXP; y el cuerpo (tiradas y notas). Con la validación actual: componentes, cantidades, ciclos y requisitos.
- Renombrar un componente avisa de cuántos inventarios lo tienen y los actualiza.

**HU-A05 · Historial de cambios y Novedades**
- Cada alta, cambio o baja en reglas, reglas de la casa, oficios y recetas, venga de la app, del panel o de una importación, queda registrada sola con antes, después, autor, origen y fecha.
- Un cambio que no altera ningún valor no se registra.
- El admin puede ocultar un cambio de Novedades (p. ej. una errata). Los cambios en datos que los jugadores no ven no salen en Novedades.

**HU-A06 · Importar un PDF con revisión**
- Subir un PDF (al principio, solo del oficio Encantamiento) → texto extraído → conversión al esquema del oficio con un modelo de IA → diff contra la BBDD.
- Pantalla de revisión: cada cambio (receta, componente o habilidad nueva, cambiada o eliminada, campo a campo) con Aceptar o Rechazar. "Aplicar aceptados" escribe solo lo aceptado; "Descartar" no toca la BBDD.
- Nada se aplica solo.
- Lo que el modelo devuelva y no valide se explica y no se ofrece como cambio.
- Si el PDF contradice un dato que viene de las tablas del juego, se muestra como contradicción y no se puede aplicar desde aquí.
- Sin clave de API configurada, la función aparece desactivada con el motivo.

## 5. Conceptos

| Concepto | Qué es |
|---|---|
| Entrada | Ficha del Grimorio. Tipos actuales: `npc`, `pj` (PJ del foro), `zona`, `lore`, `cronica` (situación por regiones), `creador`, `comando`, `sesion`. Mismos campos que el frontmatter de hoy (`sdd/legacy/spec.md` §3) y cuerpo en markdown. |
| PJ del foro | Entrada `pj` importada del foro, con su historial de quests. Es material de DM; no es un personaje de la app. |
| Personaje | De un jugador. Raza, atributos y niveles con fecha. |
| Build | Plan de niveles 1–40 sin fechas; misma forma que los niveles de un personaje. |
| Objeto, inventario | Objeto del minicreador (tipo base + propiedades) o componente de oficio, con cantidad, en el inventario de un personaje. |
| Oficio | Recetas en grupos, habilidades y tiradas (hoy, Encantamiento). |
| Regla | Fila de una tabla del juego con su capa (base o Asgoria) y un ajuste manual opcional. |
| Regla de la casa | Comportamiento del motor que el admin activa y parametriza. |
| Cambio (Novedad) | Registro automático de una alta, cambio o baja en reglas u oficios. |

## 6. Requisitos no funcionales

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

## 7. Fuera del MVP

- **Fuera del MVP** — Simulación de combate o de daño.
- **Fuera del MVP** — Sincronizar con el `.bic` o con el estado real del server: la ficha se lleva a mano.
- **Fuera del MVP** — Eventos y peticiones a DMs.
- **Fuera del MVP** — Sincronizar roles de Discord: los roles se asignan a mano en la app.
- **Fuera del MVP** — Catálogo de objetos del módulo: solo el minicreador con tipos base y propiedades del juego.

## 8. Estado

Al 23/12/2026.

- **Hecho:** T0.1 · Re-especificación del producto: constitución, spec, plan y tasks v2; los documentos v1 y sus maquetas, en `sdd/legacy/`.
- **Siguiente:** T1.1 · Diseño y design tokens.
- **Pendiente:** fases 1 a 12 (roadmap en `tasks.md`).
- **Código existente:** la app local v1 (Grimorio de solo lectura con el contenido en el bundle), sin cambios. El Creador (T18 v1) está en el árbol de trabajo sin commit.
- **Contenido listo para importar:** 741 PJ del foro, 7 situaciones por región, 3 entradas de lore (cosmología, casas nobles e instituciones, normas DM), 27 NPC, 7 zonas, 1 oficio (Encantamiento) y 1 paleta del Creador (Criaturas).
