# Grimorio (Asgoria)

Una sola app web con roles (jugador, dm, admin) para el servidor de rol Asgoria (Neverwinter Nights: Enhanced Edition, D&D 3.5): personajes validados por las reglas del server, manuales, oficios, el Grimorio de los DMs y la administración de reglas.
SPA React en `apps/web` y PocketBase en un VPS con Coolify; todo se usa y se edita desde el navegador, primero en el móvil.

Se trabaja por especificaciones: la constitución en `spec/constitution/` y una carpeta por feature en `spec/features/NNN-slug/` (`spec.md`, `plan.md`, `tasks.md`). La constitución manda: si una tarea choca con ella, se para y se consulta al humano.

## Qué leer antes de cada tarea

En este orden, y nada más:

1. Este fichero.
2. `spec/constitution/mission.md`: producto, roles, visibilidad y principios.
3. `spec/constitution/tech-stack.md` y `spec/constitution/roadmap.md`: arquitectura, decisiones comunes, orden y estado.
4. **Solo la carpeta de la feature** de la tarea: su `spec.md`, `plan.md` y `tasks.md`. De otra feature se lee únicamente lo que la tarea cita (`NNN/Tk` o una ruta con su sección).
5. `/docs/design/`, si la tarea tiene UI.
6. `spec/constitution/inventario-codigo.md`, solo si la tarea mueve o adapta código existente (sobre todo 002/T1 y la feature 009).

Nunca `/spec/legacy/design/`: es histórico. El resto de `/spec/legacy/` (la v1) solo cuando una tarea cita sus casos de aceptación.

Referencias: una tarea de otra feature se escribe `NNN/Tk` (p. ej. `005/T3`); dentro de la misma feature, `Tk`.

## Cómo se trabaja

### P9 · Calidad de código
- TypeScript `strict`. Prohibido `any`: `unknown` y narrowing.
- Código, identificadores y comentarios en **inglés**. UI, contenido y esquema de datos (colecciones, campos, frontmatter) en **español**.
- La lógica pura (esquemas, motor, derivados, búsqueda) va en `packages/*`, sin React ni PocketBase.
- ESLint + Prettier sin errores ni warnings.
- **No se escriben tests automáticos salvo que la tarea lo pida explícitamente.** Los únicos tests del proyecto son `scripts/comprobar-acceso.ts` y los casos de referencia del motor: los crea o amplía la tarea que lo dice (marcado «pedido»).

### P10 · Verificación
- Una tarea se cierra con `lint`, `typecheck` y `build` en verde y con la comprobación que pide su criterio de aceptación:
  - en el navegador, a 390 px y en escritorio, a mano o navegando con Playwright (sin escribir specs salvo que la tarea lo pida);
  - si toca colecciones, contra la API con cuentas jugador, dm y admin.
- **Playwright Sí**, en la tabla de un `tasks.md`, quiere decir que la comprobación en el navegador se hace navegando con Playwright, sin escribir specs.

### P11 · Flujo SDD
- Constitución → spec → plan → tasks de la feature. **Una tarea por sesión.**
- El agente **nunca hace commit ni push**: deja el diff y propone el mensaje. El humano revisa y commitea. Desplegar es un push del humano a `master`.
- El agente no amplía el alcance; lo que vea fuera lo anota como propuesta.
- Al cerrar una tarea se marcan sus casillas en el `tasks.md` de la feature y se pone al día el apartado Estado de su `spec.md` y, en `spec/constitution/roadmap.md`, la fila de la feature y el Estado.

## Recordatorios

- **P1 · La visibilidad la garantiza el servidor.** Nada restringido viaja en el bundle ni en ficheros públicos; todo lo sirve PocketBase tras el login y lo filtran las reglas de su colección, en migraciones. Un `if` en el cliente no es control de acceso.
- **P5 · Datos privados.** Lo extraído del juego y del server solo vive en este repo privado y en la BBDD; nada sale a un servicio externo sin permiso del admin del server. Ningún secreto en el repo. Las notas privadas de un jugador no las lee nadie más.
- **P6 · Sin inventar reglas.** Esquemas Zod en `packages/core` y `packages/reglas`; lo que calcula el motor sale de las tablas del juego o de `reglas_casa`; lo programado a mano, en `packages/reglas/REGLAS-MOTOR.md` con su fuente. Si falta un dato, se pregunta.

El texto completo de los principios, con cómo se verifica cada uno, está en `spec/constitution/mission.md`.

## Definición de hecho (cualquier tarea)

1. Cumple todos los criterios de aceptación de su tarea en el `tasks.md` de la feature.
2. `lint`, `typecheck` y `build` en verde; comprobación en el navegador (390 px y escritorio) si hay UI y contra la API con jugador, dm y admin si hay colecciones.
3. No se han escrito tests, salvo los que la tarea pide.
4. No hay cambios fuera de lo que la tarea justifica.
5. Casillas del `tasks.md`, Estado de la `spec.md` y `spec/constitution/roadmap.md` al día.
6. La respuesta final incluye: resumen, ficheros tocados (ruta completa desde la raíz), cómo verificarlo y mensaje de commit propuesto (Conventional Commits, ver "Commits").

## Commits

Conventional Commits, con la descripción en español y una línea `Spec: NNN` con el número de la feature (`Spec: 000` si solo toca la constitución o la organización de `spec/`):

```
feat(personajes): alta de un personaje existente

Spec: 005
```
