# 007 · Admin y Novedades · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 007`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [ ] | T1 | Admin: usuarios, lista blanca y acceso | 003/T3, 001/T2 | Sí |
| [ ] | T2 | Historial de cambios y Novedades | 004/T3, 006/T1 | Sí |
| [ ] | T3 | Editor de reglas y reglas de la casa | T2 | Sí |
| [ ] | T4 | Editor de oficios y recetas | T2, 006/T3 | Sí |

---

## T1 · Admin: usuarios, lista blanca y acceso

**Objetivo:** el admin gestiona usuarios, roles, lista blanca y el acceso abierto desde la app (HU-A01).

- HU-A01: usuarios con rol y estado (cambiar rol, bloquear), lista blanca e interruptor de acceso para miembros del servidor.

**Aceptación:** el admin cambia el rol de una cuenta de prueba y su navegación cambia al recargar; bloquear le corta el acceso; un dm no ve la sección (ni en la UI ni por la API); 390 px.

## T2 · Historial de cambios y Novedades

**Objetivo:** cada cambio en reglas y oficios queda registrado solo y los jugadores lo ven como Novedad (HU-A05, HU-J15).

- Migración de `cambios_reglas` y hooks en las colecciones de reglas, `reglas_casa` y `oficios` (`spec/features/007-admin-novedades/plan.md` (Modelo de datos)); resumen en lenguaje llano; `reglas_rev`.
- Novedades (HU-J15) con indicador de no leídas; el admin oculta un cambio.
- Amplía `comprobar-acceso.ts` (pedido).

**Aceptación:** cambiar la DC de una receta en el panel crea un cambio con antes, después y origen `panel`, y sale en Novedades para un jugador; una reimportación sin cambios no crea ninguno; un cambio en un oficio `dm` no sale; ocultar un cambio lo quita de Novedades.

## T3 · Editor de reglas y reglas de la casa

**Objetivo:** el admin ajusta reglas sobre las tablas del juego, resuelve conflictos y activa reglas de la casa (HU-A02, HU-A03).

- HU-A02: buscar una fila, ver `datos_juego` y su capa, editar `ajuste_manual` (formulario de los campos habituales + JSON avanzado validado) y resolver conflictos.
- HU-A03: activar y parametrizar reglas de la casa.

**Aceptación:** un ajuste manual en una dote cambia lo que calcula el motor en la ficha de un personaje y genera una Novedad; resolver un conflicto lo quita de la lista; desactivar `pg_maximo` cambia los PG; 390 px.

## T4 · Editor de oficios y recetas

**Objetivo:** el admin edita oficios y recetas desde la app con la validación actual (HU-A04).

- HU-A04: grupos, recetas, componentes, habilidades y cuerpo, con la validación actual; renombrar un componente migra los inventarios que lo tienen y dice cuántos.

**Aceptación:** una receta nueva sale en el oficio y en Novedades; una receta sin componentes no se guarda; renombrar un componente que está en un inventario lo actualiza y lo informa; 390 px.
