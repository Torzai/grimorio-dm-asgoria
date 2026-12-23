# 009 · Grimorio en la app · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/`. Las colecciones `entradas` e `indices` y el job están en `spec/features/008-grimorio-importacion/plan.md`; la lectura y la búsqueda, en `spec/constitution/tech-stack.md` (Lectura y Búsqueda); qué se adapta de la v1, en `spec/constitution/inventario-codigo.md`._

## Edición

```
editor ─▶ Zod (@grimorio/core) ─▶ ¿updated cambió desde que se abrió? → aviso
       ─▶ PATCH entradas ─▶ hook: editado_en, editado_por, origen = app
       ─▶ hook encola el job (con espera de unos segundos para agrupar guardados)
```

## Fijados y recientes

En `localStorage`, con la clave del usuario (`grimorio.<userId>.pins.v1`), como hoy (ADR-14). Qué guardan y qué pasa al cerrar sesión: `spec/constitution/tech-stack.md` (Lectura). Si se sincronizan por usuario: pregunta 11 de `spec/constitution/roadmap.md` (Preguntas abiertas).
