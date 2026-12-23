# 007 · Admin y Novedades · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/`. Los helpers de las reglas de acceso están en `spec/constitution/tech-stack.md` (Reglas de acceso). Las colecciones que se editan aquí están en su feature: `users`, `lista_blanca` y `ajustes` en `spec/features/003-acceso-discord/plan.md` (Modelo de datos); reglas y `reglas_casa` en `spec/features/004-reglas-motor-manuales/plan.md` (Modelo de datos); `oficios` en `spec/features/006-oficios/plan.md` (Modelo de datos)._

## Modelo de datos

**`cambios_reglas`** (Novedades): `coleccion`, `registro`, `clave`, `accion` (`alta` \| `cambio` \| `baja`), `antes` (json), `despues` (json), `autor` (relation → `users`; vacío si viene del panel o de la importación), `origen` (`app` \| `panel` \| `importacion` \| `pdf`), `resumen` (texto llano), `visible` (bool).

- Lo escribe un hook tras cada alta, cambio o baja en las colecciones de reglas, `reglas_casa` y `oficios`; no registra cambios sin diferencias; `visible = false` si el registro no lo ven los jugadores; sube `ajustes.reglas_rev`.
- Reglas: list / view `esAdmin || (logueado && visible = true)` · update `esAdmin` (solo `visible`) · create / delete `null`.

## Renombrar un componente

Los inventarios guardan el componente por su clave normalizada (`spec/features/005-personajes/plan.md` (Modelo de datos)), así que el editor de oficios los migra al renombrar (ADR-09).
