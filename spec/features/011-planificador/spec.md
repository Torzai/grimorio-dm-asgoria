# 011 · Planificador

**Estado:** pendiente · 0 de 2 tareas
**Hito:** no (va después de la demo para Nobody)

## Objetivo

Builds de nivel 1 a 40, validadas en vivo por el mismo motor que la ficha, que se comparten por enlace y se adoptan como plan de un personaje para ver el siguiente nivel y las desviaciones.

## Historias

**HU-J05 · Siguiente nivel según el plan**
- Con un plan adoptado, "Siguiente nivel" muestra lo que el plan prevé para el nivel N+1.
- Cada nivel ya subido que difiere del plan (clase, dotes, habilidades, conjuros o atributo) se marca como desviación, con el detalle.
- Los niveles de un alta (HU-J02b) solo se comparan por clase y por el estado final.
- Si una desviación hace inalcanzable el resto del plan, se avisa desde qué nivel.

**HU-J06 · Planificador "quiero hacerme…"**
- Builds de nivel 1 a 40 que no afectan a ningún personaje.
- Validación en vivo: prerrequisitos de dotes y de clases de prestigio, puntos y rangos máximos de habilidad, conjuros elegibles. Lo inválido se marca en el nivel donde falla, diciendo qué falta.
- Varias builds por cuenta; duplicar y borrar.
- Mismo motor que la ficha.

**HU-J07 · Compartir y adoptar**
- "Compartir" da un enlace. Quien lo abre con sesión ve la build en solo lectura y puede copiarla a las suyas. Sin el enlace no se encuentra: no se lista.
- "Adoptar" asigna una build como plan de un personaje propio (si es ajena, primero se copia). Un personaje tiene como mucho un plan.
