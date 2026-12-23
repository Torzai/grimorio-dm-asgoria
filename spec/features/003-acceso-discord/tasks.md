# 003 · Acceso con Discord · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 003`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [ ] | T1 | Entrar con Discord y lista blanca | 002/T4, 001/T1 | Sí |
| [ ] | T2 | Roles y navegación por rol | T1 | Sí |
| [ ] | T3 | Acceso para miembros del servidor de Discord | T2 | No |

---

## T1 · Entrar con Discord y lista blanca

**Objetivo:** las cuentas de la lista blanca entran con Discord en producción y nadie más (HU-C01).

- App OAuth2 de Discord configurada en PocketBase; hook de acceso (`spec/features/003-acceso-discord/plan.md` (Hook de acceso), pasos 1, 2 y 4); lista blanca inicial: Zai, Kmos y Nobody.
- `apps/web`: tokens de 001/T1 en `apps/web/src/styles/`; pantalla "Entrar con Discord" (HU-C01); sesión con el SDK; "Cerrar sesión" borra las cachés; sin sesión solo se ve la entrada.

**Aceptación (producción, Playwright):** las tres cuentas entran; una cuenta fuera de la lista ve el mensaje y no se crea usuario; recargar conserva la sesión; cerrar sesión vuelve a la entrada; bloquear a un usuario en el panel le corta el acceso en la siguiente petición; 390 px.

## T2 · Roles y navegación por rol

**Objetivo:** cada rol ve solo sus secciones y la API lo garantiza (HU-C03); nace el script de comprobación de acceso.

- Rol y estado solo los cambia el admin (reglas de `spec/features/003-acceso-discord/plan.md` (Modelo de datos)).
- Shell de `apps/web` por rol según `/docs/design/`, con secciones vacías: jugador (Personajes, Manuales, Oficios, Novedades, Normas), dm (+ Grimorio y Personajes de todos), admin (+ Admin). "No tienes acceso" y 404 con el nuevo diseño (adapta `NotFoundPage.tsx` y `Page.tsx`).
- **Esta tarea pide explícitamente** `scripts/comprobar-acceso.ts`: con tokens de cuentas de prueba jugador, dm y admin (impersonación de superusuario o login real), comprueba las reglas de `users`, `lista_blanca` y `ajustes`. Las tareas que añaden colecciones lo amplían.

**Aceptación:** el script pasa; un jugador no puede cambiar su rol por la API; la navegación cambia por rol a 390 y 1280 px; una URL de admin con una cuenta jugador muestra "No tienes acceso".

## T3 · Acceso para miembros del servidor de Discord

**Objetivo:** dejar listo, y apagado, el acceso para cualquier miembro del servidor de Discord.

- `ajustes.registro_abierto` y `discord_guild_id`; el hook comprueba la membresía (`spec/features/003-acceso-discord/plan.md` (Hook de acceso), paso 3). Se elige entre un bot en el servidor o un permiso extra de OAuth2 y se anota en ese mismo apartado.
- En producción queda apagado hasta que Nobody lo apruebe.

**Aceptación:** en local, apagado solo entra la lista blanca; encendido entra un miembro del servidor y no alguien que no lo es; `comprobar-acceso.ts` ampliado (pedido): un dm no puede editar `ajustes`.
