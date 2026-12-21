---
name: test-documentation
description: Documenta tests existentes y calcula ROI de automatización (Candidate/Manual/Deferred).
triggers: [test-documentation, documentar tests, ROI, cobertura]
compatibility: [opencode, claude, codex]
---
# Test Documentation
Documenta tests y calcula ROI.
Criterios ROI: Candidate (alto: frecuente+crítico+estable → automatizar), Manual (bajo: inestable/una vez → manual), Deferred (incierto → revisar).
Modos: inventory, roi, gap.
Output: .context/reports/test-documentation-<fecha>.md con inventario, matriz ROI, gaps, recomendaciones.
Reglas: no documentar obsoletos (marcar deprecated), priorizar P0/P1, actualizar tras cada sprint.
