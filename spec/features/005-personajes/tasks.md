# 005 · Personajes · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 005`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [ ] | T1 | Personajes: selector y creación | 004/T5, 004/T6, 001/T2 | Sí |
| [ ] | T2 | Mi personaje y subir de nivel | T1 | Sí |
| [ ] | T3 | Alta de un personaje existente | T2 | Sí |
| [ ] | T4 | Objetos e inventario | T2, 006/T1 | Sí |
| [ ] | T5 | Efectos de lo equipado | T4 | Sí |

T4 necesita `oficios` (006/T1): esa tarea se hace antes que T4.

---

## T1 · Personajes: selector y creación

**Objetivo:** un jugador crea sus personajes con un nivel 1 legal y cambia de uno a otro (HU-J01, HU-J02).

- Migración de `personajes` (`spec/features/005-personajes/plan.md` (Modelo de datos)).
- Selector (HU-J01); crear personaje con un asistente de nivel 1 validado (HU-J02); renombrar y archivar.
- Amplía `comprobar-acceso.ts` (pedido): otro jugador no ve ni edita; un dm lee y no edita.

**Aceptación:** un jugador crea dos personajes y cambia de uno a otro; el asistente no deja guardar un nivel 1 inválido; el script pasa; 390 px.

## T2 · Mi personaje y subir de nivel

**Objetivo:** la ficha calculada por el motor y la subida de nivel con solo opciones legales (HU-J02, HU-J03).

- Ficha (HU-J03) con el estado del motor y enlaces a los manuales; lo inválido, con motivo y nivel.
- Asistente de subida de nivel (opciones legales y fecha) y deshacer el último nivel.

**Aceptación:** subir del 1 al 3 solo ofrece opciones legales; cambiar la CON recalcula los PG de todos los niveles; desactivar `pg_maximo` en el panel cambia los PG como dice `REGLAS-MOTOR.md`; un cambio de reglas que invalida un nivel lo marca sin borrarlo; 390 px.

## T3 · Alta de un personaje existente

**Objetivo:** dar de alta, desde el móvil y de una vez, un personaje que ya existe en el server, y seguir subiéndolo de nivel desde ahí (HU-J02b).

- Formulario de una pantalla (por secciones en móvil) con buscadores sobre los manuales (004/T6): raza, atributos base, clases por tramos de niveles, mejoras de atributo por nivel, y dotes, rangos y conjuros actuales.
- Guarda en `personajes.alta` (`spec/features/005-personajes/plan.md` (Alta de un personaje existente)); los avisos de `validarAlta`, sin bloquear.
- Editar el alta mientras no haya niveles posteriores.

**Aceptación:** un PJ real de nivel ≥ 20 se da de alta en < 10 min a 390 px, con atributos, PG, ataque base, salvaciones y habilidades iguales a su hoja del juego; un alta que no cuadra se guarda con el aviso; después se sube un nivel con el asistente.

## T4 · Objetos e inventario

**Objetivo:** crear objetos con propiedades del juego, guardarlos con los componentes en un único inventario y equiparlos en huecos válidos (HU-J08, HU-J09, HU-J10).

- Migración de `inventario` (`spec/features/005-personajes/plan.md` (Modelo de datos)).
- Minicreador (HU-J08): tipo base y solo las propiedades que admite, con subtipo y valor.
- Inventario único (HU-J10) y equipar en huecos válidos (HU-J09).
- Amplía `comprobar-acceso.ts` (pedido).

**Aceptación:** se crean una armadura +3, un objeto con reducción de daño perforante 1/- y otro con +4 a Sigilo; un objeto no entra en un hueco que su tipo base no admite; objetos y componentes salen en la misma lista con buscador; otro jugador no los ve; 390 px.

## T5 · Efectos de lo equipado

**Objetivo:** lo equipado suma en la ficha con el apilamiento del juego (HU-J09).

- Motor: propiedades → CA, atributos, habilidades, salvaciones, ataque y daño, con el apilamiento del juego; el resto se lista (HU-J09); documentado en `REGLAS-MOTOR.md`.
- Amplía los casos de referencia (pedido) con equipo.

**Aceptación:** con dos bonificadores del mismo tipo cuenta el mayor; de tipos distintos, suman; la reducción de daño sale listada sin cálculo; un personaje real con equipo coincide con su hoja del juego.
