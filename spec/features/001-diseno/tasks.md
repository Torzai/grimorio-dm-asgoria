# 001 · Diseño · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 001`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [x] | T1 | Diseño y design tokens (23/12/2026; dirección visual aprobada por el humano el 23/12/2026) | — | Sí |
| [ ] | T2 | Referencias visuales del resto de pantallas | T1 | Sí |

---

## T1 · Diseño y design tokens

**Objetivo:** la nueva identidad visual, mobile-first. Todo el entregable va en `/docs/design/`; no se toca código de la app.

- `docs/design/tokens.md`: colores (con los pares texto/fondo y su contraste medido), tipografías (familias, escala, interlineado y cómo se cargan), espaciado, radios, sombras, capas, breakpoints y tamaño táctil mínimo, con el nombre de cada custom property.
- `docs/design/tokens.css`: los tokens como custom properties, listos para copiar a `apps/web`.
- `docs/design/componentes.html`: botón, chip, pestañas, campo, select, lista, tarjeta, aviso y diálogo, con sus estados (foco, hover, deshabilitado, error).
- Maquetas HTML estáticas (referencia visual, no código de la app), a 390 px y en escritorio: shell por rol (navegación, selector de personaje, botón de búsqueda), "Entrar con Discord", palette `Ctrl+K`, lista y ficha del Grimorio y Mi personaje.
- No se usa `spec/legacy/design/` como referencia.

**Aceptación (Playwright):** cada maqueta abre sin errores de consola; capturas a 390 y 1280 px, sin scroll horizontal a 390; todos los pares de `tokens.md` llegan a 4.5:1; ninguna maqueta usa colores fuera de `tokens.css`; el humano aprueba la dirección visual.

## T2 · Referencias visuales del resto de pantallas

**Objetivo:** que cada pantalla con UI tenga su maqueta antes de construirla.

- Maquetas en `/docs/design/`: manuales (lista con buscador y filtros, y página de clase con progresión y de dote con prerrequisitos), a 390 px y en escritorio; subir de nivel; alta de un personaje existente (una pantalla, por secciones en móvil); planificador (lista de builds y editor por nivel con errores); minicreador de objetos e inventario con huecos; oficio con "¿Qué puedo fabricar?"; notas y evolución; editor de entradas (Editar / Vista previa en móvil, autocompletado de `[[`); admin (usuarios, lista blanca, reglas con capa y conflicto, reglas de la casa); Novedades; revisión de un PDF.
- Solo tokens de T1; los patrones nuevos se añaden a `componentes.html`.

**Aceptación (Playwright):** las mismas de T1.
