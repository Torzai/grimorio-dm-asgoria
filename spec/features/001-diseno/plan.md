# 001 · Diseño · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/`._

## Enfoque

- Todo el entregable va en `/docs/design/`, que esta feature crea. No se toca código de la app.
- Las maquetas son HTML estático: referencia visual, no código de la app. Usan solo los tokens de `docs/design/tokens.css`.
- `/spec/legacy/design/` (las maquetas v1) es histórico y no se usa como referencia (P7).

## Qué queda en `/docs/design/`

```
docs/design/
├─ tokens.md          tokens documentados, con el contraste medido de cada par texto/fondo
├─ tokens.css         los tokens como custom properties, listos para copiar a apps/web
├─ componentes.html   componentes y sus estados; T2 añade los patrones nuevos
└─ maquetas HTML      T1: shell, entrada, palette, Grimorio y Mi personaje; T2: el resto
```

## Decisiones que se toman aquí

- **Tipografías** (familias, escala, interlineado y cómo se cargan): hoy `@fontsource/*` (`spec/constitution/tech-stack.md` (Stack)).

## Quién lo usa

- 003/T1 copia los tokens a `apps/web/src/styles/`. Sustituyen a `src/styles/tokens.css`, `src/styles/global.css` y `src/styles/fonts.css` de la v1 (`spec/constitution/inventario-codigo.md` (Se descarta)).
- Toda tarea de UI sigue `/docs/design/` (P7).
