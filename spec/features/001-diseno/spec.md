# 001 · Diseño

**Estado:** en curso · 1 de 2 tareas · siguiente: T2. T1 hecha el 23/12/2026: dirección «Grimorio moderno» aprobada por el humano el mismo día, con sus retoques (tokens, componentes y maquetas en `/docs/design/`; todas sus decisiones, cerradas al final de `docs/design/tokens.md`). Cambio del 23/12/2026: T2 incluye las maquetas de los manuales (lista, clase y dote).
**Hito:** Demo para Nobody

## Objetivo

La nueva identidad visual, mobile-first, como referencia en `/docs/design/`: tokens, componentes y maquetas de todas las pantallas. Hasta que T1 esté hecha, ninguna tarea de UI fija estilo; las que tienen pantallas de T2 esperan a T2.

## Requisitos

No tiene historias de usuario. Aplican (texto completo en `spec/constitution/mission.md`):

- **P4 · Mobile-first:** cada maqueta se diseña primero a 390 px y después en escritorio (1280–1920 px); objetivos táctiles de 44 × 44 px; todo atajo de teclado tiene un control visible.
- **P7 · Diseño por tokens, accesible:** colores, tipografías, espaciados y radios en tokens CSS, sin hex sueltos; contraste AA, foco visible, `<button>` y `<a>` reales; sin librerías de componentes pesadas. `/spec/legacy/design/` no se usa.
- **P8 · Dependencias cerradas:** una tipografía o dependencia nueva se justifica y la aprueba el humano.
- **RNF-01:** usable a 390 px sin scroll horizontal y de 1280 a 1920 px.
- **RNF-07:** contraste AA y navegación principal completa con teclado.
