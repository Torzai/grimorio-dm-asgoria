# 005 · Personajes

**Estado:** pendiente · 0 de 5 tareas
**Hito:** Demo para Nobody
**Cambios del 23/12/2026:** nueva HU-J02b y nueva T3, alta de un personaje que ya existe en el server.

## Objetivo

Cada jugador lleva sus personajes en la app: los crea y sube de nivel con opciones legales, o da de alta los que ya tiene en el server, y ve su ficha calculada por el motor, con objetos, equipo e inventario.

## Historias

**HU-J01 · Varios personajes**
- Crear, renombrar y archivar personajes. Selector siempre a mano (en la cabecera en móvil).
- Cada dispositivo recuerda el último personaje elegido.

**HU-J02 · Crear personaje y subir de nivel**
- Crear: nombre, raza, sexo, alineamiento, deidad, atributos base y nivel 1 (clase, dotes, habilidades y conjuros), validado por el motor.
- Subir de nivel: un asistente que solo ofrece opciones legales para el nivel siguiente (clase, dotes, puntos de habilidad, conjuros y mejora de atributo cuando toca) y guarda la fecha.
- Un nivel inválido no se guarda. Un personaje que queda inválido por un cambio de reglas no se toca: se marca con el motivo y el nivel.

**HU-J02b · Dar de alta un personaje que ya existe**
- Sin el asistente nivel a nivel, se meten de una vez: raza, atributos base, las clases de cada nivel en orden (por tramos: "Guerrero 1–4, Pícaro 5–6, Guerrero 7–12"), en qué niveles subió cada atributo, y las dotes, rangos y conjuros actuales. Nombre, sexo, alineamiento y deidad, como al crear (HU-J02).
- El motor calcula la ficha y valida el conjunto en su estado final. Lo que no cuadra es un aviso con el motivo, pero **no impide guardar**: el personaje existe en el server.
- Esos niveles quedan como "alta", sin fecha ni detalle, y desde ahí se sube de nivel normal.
- Un PJ de nivel 20 o más se da de alta en menos de 10 minutos desde el móvil.

**HU-J03 · Mi personaje**
- Estado actual calculado por el motor: atributos (base, raza, niveles y objetos), PG, ataque base, salvaciones, CA, habilidades (rangos y total), dotes, conjuros conocidos y por día, y PX hasta el siguiente nivel si se anotan.
- PG con la regla de la casa activa: dado máximo de cada nivel + mod. de CON actual × nivel + bonificadores como Dureza. Si cambia la CON, se recalculan todos los niveles.
- Cada clase, dote, conjuro y habilidad enlaza a su manual.
- Lo inválido se señala con el motivo y el nivel.

**HU-J08 · Minicreador de objetos**
- Se elige un tipo base del juego (`baseitems.2da`) y propiedades del juego (`itempropdef.2da` e `iprp_*`) con su subtipo y valor; p. ej. armadura +3, reducción de daño perforante 1/-, +4 a Sigilo.
- Solo se ofrecen las propiedades que el juego admite para ese tipo base.
- Los objetos propios del módulo no se cargan (Fuera del MVP, en `spec/constitution/mission.md`).

**HU-J09 · Equipar y efectos en la ficha**
- Huecos del juego; un objeto solo entra en los huecos que admite su tipo base.
- Lo equipado suma en la ficha: CA, atributos, habilidades, salvaciones, ataque y daño, con el apilamiento del juego (del mismo tipo de bonificador cuenta el mayor).
- Reducciones, inmunidades y efectos raros se listan en la ficha sin calcularse.

**HU-J10 · Inventario**
- Un inventario por personaje con objetos y componentes de oficio, con cantidad, buscador y filtro por tipo.
