# 012 · Importar PDF · Plan

_Cómo se hace lo descrito en `spec.md`. Respeta `spec/constitution/` (P3, P5, ADR-10). Los helpers de las reglas de acceso están en `spec/constitution/tech-stack.md` (Reglas de acceso); `oficios`, en `spec/features/006-oficios/plan.md` (Modelo de datos); `cambios_reglas`, en `spec/features/007-admin-novedades/plan.md` (Modelo de datos)._

## Modelo de datos

**`importaciones_pdf`**: `archivo` (file protegido), `oficio` (relation), `texto`, `propuesta` (json), `cambios` (json: `[{ ruta, tipo: alta|cambio|baja, antes, despues, decision: pendiente|aceptado|rechazado }]`), `estado` (`texto_extraido` \| `propuesta` \| `en_revision` \| `aplicada` \| `descartada`), `error`, `autor`, `aplicada_en`. Reglas: las cinco `esAdmin`.

## Flujo del PDF con IA

```
admin sube el PDF ─▶ pdfjs extrae el texto en el cliente ─▶ importaciones_pdf (texto_extraido)
  ─▶ POST /api/grimorio/pdf/{id}/propuesta  (pb_hooks, esAdmin; clave de API en variable de entorno)
       └▶ modelo de IA con el texto y el JSON Schema del oficio (generado desde Zod) ─▶ propuesta
  ─▶ cliente: Zod + diff contra oficios (@grimorio/reglas) ─▶ cambios (pendientes)
  ─▶ revisión uno a uno ─▶ "Aplicar aceptados": oficio actual + cambios aceptados ─▶ PATCH oficios
       └▶ hook ─▶ cambios_reglas (origen pdf)
```

Las contradicciones con datos del juego siguen `spec/features/004-reglas-motor-manuales/plan.md` (Motor de reglas › Reglas que aplica, "Contraste con PDFs"). Proveedor, modelo, coste y permiso de Nobody: pregunta 12 de `spec/constitution/roadmap.md` (Preguntas abiertas).
