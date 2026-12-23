# 012 · Importar PDF

**Estado:** pendiente · 0 de 3 tareas
**Hito:** no (va después de la demo para Nobody)

## Objetivo

El admin sube un PDF de un oficio (al principio, Encantamiento), un modelo de IA lo convierte al esquema del oficio y el admin revisa el diff y acepta o rechaza cada cambio, uno a uno. Nada se aplica solo (P3).

## Historias

**HU-A06 · Importar un PDF con revisión**
- Subir un PDF (al principio, solo del oficio Encantamiento) → texto extraído → conversión al esquema del oficio con un modelo de IA → diff contra la BBDD.
- Pantalla de revisión: cada cambio (receta, componente o habilidad nueva, cambiada o eliminada, campo a campo) con Aceptar o Rechazar. "Aplicar aceptados" escribe solo lo aceptado; "Descartar" no toca la BBDD.
- Nada se aplica solo.
- Lo que el modelo devuelva y no valide se explica y no se ofrece como cambio.
- Si el PDF contradice un dato que viene de las tablas del juego, se muestra como contradicción y no se puede aplicar desde aquí.
- Sin clave de API configurada, la función aparece desactivada con el motivo.
