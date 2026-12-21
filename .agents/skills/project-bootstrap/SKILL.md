---
name: project-bootstrap
description: Setup inicial del repo: detecta stack, configura variables, instala dependencias.
triggers: [project-bootstrap, bootstrap, setup inicial, inicializar]
compatibility: [opencode, claude, codex]
---
# Project Bootstrap
Setup inicial para proyecto existente.
Pasos: detectar stack (package.json, lockfile, tsconfig, CI, hosting) → proponer stack: en project.yaml → configurar entornos → instalar deps de testing → validar con setup:doctor.
Output: project.yaml actualizado, config/variables.ts con URLs, deps instaladas.
Reglas: no adivinar (detectar de archivos reales), si no se puede preguntar, validar al final.
