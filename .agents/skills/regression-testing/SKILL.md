---
name: regression-testing
description: Ejecuta regression y decide GO/CAUTION/NO-GO antes de cada release.
triggers: [regression, GO/NO-GO, release, regression-testing]
compatibility: [opencode, claude, codex]
---
# Regression Testing
GO/CAUTION/NO-GO por release.
Criterios: GO (P0/P1 pasan, sin regresiones críticas), CAUTION (P2/P3 fallan, P0/P1 pasan), NO-GO (P0/P1 fallan).
Modos: plan, run, report.
Pasos (run): leer plan → ejecutar bun run test:e2e → analizar (pasan/fallan, nuevos vs conocidos, regresiones visuales) → generar reporte.
Output: .context/reports/regression-<version>.md con resumen, fallos reproducibles, riesgos, recomendación.
Reglas: no deployar con fallos P0/P1 sin mitigación, documentar riesgos aunque sea GO.
