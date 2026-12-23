# 007 · Admin y Novedades

**Estado:** pendiente · 0 de 4 tareas
**Hito:** Demo para Nobody (al cerrar esta feature se enseña la demo)

## Objetivo

El admin gestiona usuarios y acceso, ajusta reglas, reglas de la casa, oficios y recetas desde la app, y cada cambio queda registrado solo y llega a los jugadores como Novedad en lenguaje llano.

## Historias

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

**HU-J15 · Novedades**
- Lista por fecha de los cambios en reglas, reglas de la casa, oficios y recetas, en lenguaje llano ("Encantamiento · <receta>: DC antes → después"), con enlace a lo que cambió.
- Indicador de novedades no leídas (por dispositivo).
