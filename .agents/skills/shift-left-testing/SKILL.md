---
name: shift-left-testing
description: Refina criterios de aceptacion ANTES de codificar. Identifica ambiguedades, edge cases y efecto wow.
triggers: [shift-left, criterios, aceptacion, AC, refinar]
compatibility: [opencode, claude, codex]
---
# Shift-Left Testing
Refina AC antes del desarrollo.
Modos: backlog (batch de stories), single (una story), review (revisar AC escritos).
Pasos (single): leer story -> identificar ambiguedades -> por cada AC: happy path Gherkin + edge cases + efecto wow -> marcar dependencias -> datos de prueba concretos.
Output: AC refinados, matriz edge cases, dependencias/riesgos.
Reglas: un comportamiento por AC, observable/medible, contradicciones con WARNING.
