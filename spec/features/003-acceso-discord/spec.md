# 003 · Acceso con Discord

**Estado:** pendiente · 0 de 3 tareas
**Hito:** Demo para Nobody

## Objetivo

Se entra con Discord y solo si se está en la lista blanca (más adelante, siendo miembro del servidor de Discord de Asgoria). Cada rol ve solo sus secciones, y PocketBase no sirve nada de una sección ajena.

## Historias

**HU-C01 · Entrar con Discord**
- La pantalla de entrada tiene un solo botón: "Entrar con Discord".
- Una cuenta fuera de la lista blanca (o, con el acceso abierto, que no es miembro del servidor de Discord de Asgoria) no obtiene sesión, no crea usuario y ve "Tu cuenta aún no tiene acceso. Habla con un DM.".
- La sesión sobrevive a recargar. "Cerrar sesión" la cierra y borra las cachés de datos del dispositivo (los fijados y recientes, que solo guardan referencias, se conservan).
- Un usuario bloqueado pierde el acceso en su siguiente petición.

**HU-C03 · Navegación por rol**
- La navegación muestra solo las secciones del rol.
- Abrir la URL de una sección ajena muestra "No tienes acceso" y ningún dato: PocketBase no los sirve.
