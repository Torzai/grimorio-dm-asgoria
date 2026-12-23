# 004 · Reglas, motor y manuales

**Estado:** pendiente · 0 de 6 tareas
**Hito:** Demo para Nobody
**Cambios del 23/12/2026:** los manuales tienen su propio buscador y ya no esperan al buscador global (ADR-15); el motor acepta el alta de un personaje existente (HU-J02b, en 005).

## Objetivo

Las reglas del juego base y de Asgoria, extraídas de los 2DA y TLK a JSON versionado y a colecciones de PocketBase con su capa y los ajustes del admin; un motor puro que calcula y valida personajes, altas y builds; y los manuales para consultarlas.

## Historias

**HU-J12 · Manuales**
- Clases, dotes, conjuros y habilidades con su descripción del juego y los cambios de Asgoria; buscables, filtrables y con URL propia enlazable desde la ficha.
- Una clase muestra su progresión (ataque base, salvaciones, dotes por nivel) y, si es de prestigio, sus requisitos. Una dote muestra sus prerrequisitos.

El motor de esta feature sirve además a HU-J02, HU-J02b, HU-J03 y HU-J09 (`spec/features/005-personajes/spec.md`) y a HU-J05 y HU-J06 (`spec/features/011-planificador/spec.md`).
