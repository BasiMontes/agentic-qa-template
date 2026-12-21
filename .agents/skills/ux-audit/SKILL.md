---
name: ux-audit
description: Audita UI contra estándares de diseño, accesibilidad WCAG y design tokens.
triggers: [ux-audit, ux, diseño, contraste, accesibilidad, WCAG]
compatibility: [opencode, claude, codex]
---
# UX Audit
Audita UI.
Checklist: contraste WCAG AA (4.5:1/3:1), design tokens, feedback <100ms, animaciones 60fps+prefers-reduced-motion, responsive (360/768/1024/1440), accesibilidad (labels/ARIA/teclado/focus), estados (loading/error/empty/success).
Modos: full, contrast, accessibility, design-tokens.
Output: .context/reports/ux-audit-<fecha>.md priorizado P0-P3, con token violado, ratio actual/esperado, solución.
Reglas: citar token específico, solución concreta, P0 sobre P3.
