# 003 · Acceso con Discord · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/`. Los helpers `logueado`, `esDM` y `esAdmin` están en `spec/constitution/tech-stack.md` (Reglas de acceso)._

## Modelo de datos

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

**`ajustes`** (un solo registro): `registro_abierto` (bool, `false`), `discord_guild_id`, `reglas_rev` (int; lo sube el hook de historial de `spec/features/007-admin-novedades/plan.md` (Modelo de datos)). Reglas: view `logueado` · update `esAdmin` · list, create, delete `null`.

La migración de estas tres colecciones la hace 002/T2.

## Hook de acceso

En la autenticación OAuth2:

1. Usuario existente con `estado = bloqueado` → rechaza.
2. `discord_id` en `lista_blanca` → entra.
3. Si no, con `registro_abierto` y miembro del servidor de Discord (`discord_guild_id`) → entra. Cómo se comprueba la membresía (bot del servidor o permiso extra en OAuth2) se decide en T3 y se anota aquí.
4. Si no → rechaza sin crear usuario.

Un usuario nuevo entra como `jugador`.
