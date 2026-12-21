# QA Methodology (Metodología de Calidad Agéntica)

Principios fundamentales para asegurar la excelencia en el ciclo de desarrollo y pruebas:

## Principios Rectores
- **Shift-Left**: Involucrar la calidad y validación desde el diseño y refinamiento de historias.
- **Pirámide de Pruebas**: Mantener una base sólida de unitarias, integración moderada y E2E focalizados.
- **Determinismo**: Pruebas estables y repetibles sin falsos positivos por concurrencia o tiempos de espera.
- **Rapidez**: Ejecución ágil con ciclos de feedback rápidos (suites principales < 5 minutos).

## Fases del Ciclo
1. **Discovery**: Mapeo inicial de la aplicación y su dominio.
2. **Shift-Left**: Refinamiento y especificación de criterios de aceptación.
3. **Sprint**: Validación continua durante el desarrollo de iteraciones.
4. **Automation**: Construcción y mantenimiento de pruebas KATA.
5. **Regression**: Ejecución de baterías de control ante cambios mayores.
6. **Exploratory**: Auditoría y búsqueda libre de fallos de integración o UX.

## Priorización (P0 - P3)
- **P0**: Bloqueante / Caída del sistema o pérdida de datos.
- **P1**: Funcionalidad principal afectada sin alternativa.
- **P2**: Fallo menor / Comportamiento secundario inconsistente.
- **P3**: Detalle cosmético o mejora menor de UI.
