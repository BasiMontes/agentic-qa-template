---
name: project-foundation
description: Define visión, arquitectura, roadmap y foundation del proyecto.
triggers: [project-foundation, fundación, visión, arquitectura, roadmap]
compatibility: [opencode, claude, codex]
---
# Project Foundation
Define la fundación.
Fases: 1 Constitución (modelo negocio, valor, usuarios) → 2 PRD (personas, journeys, MVP) → 3 SRS (funcionales, no funcionales, arquitectura) → 4 Discovery (glossary, dev-guide, maps).
Output: business-model.md, market-context.md, PRD/*, SRS/*, domain-glossary.md, project-dev-guide.md.
Reglas: constitución→PRD→SRS en orden, cada fase depende de la anterior, si ya existe salta a Discovery.
