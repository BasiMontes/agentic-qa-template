---
name: project-discovery
description: Mapea arquitectura y dominio de cualquier app. Genera domain-glossary, architecture y context maps.
triggers: [discovery, mapear, entender la app, project-discovery]
compatibility: [opencode, claude, codex]
---
# Project Discovery
Analiza el repo y genera memoria inicial en .context/.
Modos: full (dominio+infra+riesgos), domain (solo glosario), infra (solo arquitectura).
Pasos (full): leer stack de project.yaml -> analizar carpetas -> identificar entidades y componentes -> generar domain-glossary.md, architecture.md, project-dev-guide.md.
Reglas: no inventar, ambiguedades con WARNING, nombres reales del codigo.
