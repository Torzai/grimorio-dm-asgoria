# 012 · Importar PDF · Tareas

_Una tarea por sesión; cada una cumple la definición de hecho de `/CLAUDE.md`. Se marca `[x]` al cerrarla, con la fecha. Commits con `Spec: 012`._

| Estado | # | Tarea | Depende de | Playwright |
|---|---|---|---|---|
| [ ] | T1 | PDF: subida y extracción de texto | 007/T4 | Sí |
| [ ] | T2 | PDF: conversión con IA | T1 | No |
| [ ] | T3 | PDF: diff y revisión | T2, 001/T2 | Sí |

---

## T1 · PDF: subida y extracción de texto

**Objetivo:** el admin sube un PDF y ve su texto extraído en el cliente (HU-A06).

- Migración de `importaciones_pdf` (`spec/features/012-importar-pdf/plan.md` (Modelo de datos)); aprobar `pdfjs-dist` (en un chunk solo para el admin); subir, extraer y mostrar el texto; detectar PDFs sin texto.

**Aceptación:** subir un PDF de Encantamiento muestra su texto; un PDF escaneado da un aviso; un no admin no accede (ni en la UI ni por la API); el chunk de pdfjs no se descarga con una cuenta jugador.

## T2 · PDF: conversión con IA

**Objetivo:** el texto se convierte en una propuesta que valida con el esquema del oficio, desde el servidor y con la clave fuera del bundle (HU-A06).

- Requisito previo: permiso de Nobody para enviar el texto y proveedor elegido (pregunta 12 de `spec/constitution/roadmap.md` (Preguntas abiertas), P5).
- Ruta en `pb_hooks` (`esAdmin`): texto + JSON Schema del oficio (generado desde Zod) → modelo → `propuesta`; los errores se guardan; la clave, en una variable de entorno.

**Aceptación:** con clave, un PDF de Encantamiento da una propuesta que valida con Zod; sin clave, la función sale desactivada con el motivo; la clave no aparece en el bundle; un no admin recibe 403.

## T3 · PDF: diff y revisión

**Objetivo:** el admin revisa cada cambio y solo se aplica lo aceptado (HU-A06, P3).

- Diff en `packages/reglas` (receta, componente y habilidad, campo a campo; contradicciones con datos del juego); pantalla de revisión con Aceptar y Rechazar uno a uno; "Aplicar aceptados" y "Descartar" (HU-A06).

**Aceptación:** un PDF de prueba que cambia dos valores da exactamente dos cambios; aceptar uno y rechazar el otro cambia solo el aceptado, que sale en Novedades con origen `pdf`; descartar deja la BBDD igual; 390 px.
