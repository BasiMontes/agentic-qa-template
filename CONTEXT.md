# CONTEXT.md — Mapa de Memoria del Proyecto

| Directorio / Archivo | Propósito Principal |
|----------------------|---------------------|
| `project.yaml` | Configuración central del stack y entornos del proyecto |
| `instructions/` | Guías operativas detalladas de QA y L1 Router |
| `skills/` | Habilidades agénticas especializadas |
| `business/` | Documentación de negocio y requerimientos |
| `PRD/` | Product Requirements Documents |
| `SRS/` | Software Requirements Specifications |
| `ADR/` | Architecture Decision Records |
| `AGENTS.md` | Router L0 e identidad del agente QA Lead |

## Principios Fundamentales
1. **Contexto > Prompts**: El estado y la estructura del proyecto guían la ejecución por encima de las instrucciones sueltas.
2. **Regenerable > Editado a mano**: Los artefactos derivados se pueden reconstruir automáticamente desde las fuentes de verdad.
3. **Una fuente de verdad**: Cada dato crítico vive en un único lugar designado (ej. configuración en `project.yaml`).
4. **Append-only para decisiones**: Las decisiones históricas (como ADRs) no se reescriben, se registran de forma incremental.
