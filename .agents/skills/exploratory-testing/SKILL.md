---
name: exploratory-testing
description: Exploracion libre de flujos para descubrir bugs no contemplados en tests formales.
triggers: [exploratory, exploracion, exploracion libre, bug hunting]
compatibility: [opencode, claude, codex]
---
# Exploratory Testing
Exploracion libre para bugs no contemplados.
Modos: flow (flujo especifico), module (modulo), full (toda la app).
Tecnica Session-Based: charter (objetivo) -> timebox 25-45min -> exploracion libre (estados inesperados, errores confusos, inconsistencias, bugs visuales) -> debrief con pasos reproducibles.
Output: .context/reports/exploratory-fecha.md con charter, hallazgos P0-P3, pasos, capturas.
Reglas: no seguir script, documentar cada hallazgo, priorizar experiencia principal.
