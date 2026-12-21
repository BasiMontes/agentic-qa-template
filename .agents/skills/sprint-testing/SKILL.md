---
name: sprint-testing
description: QA manual asistido por IA para una feature. Plan, ejecucion y reporte.
triggers: [sprint-testing, QA manual, test manual, validar feature]
compatibility: [opencode, claude, codex]
---
# Sprint Testing
QA manual asistido durante el sprint.
Modos: plan (generar plan), execute (ejecutar y reportar), report (consolidar).
Pasos (plan): leer feature -> aplicar matriz de cobertura obligatoria (happy path, entrada invalida, limites, red, idempotencia, persistencia, regresion) -> priorizar P0-P3 -> datos concretos.
Reglas: usar entorno activo WEB_URL, creds desde .env, hallazgos con pasos reproducibles.
