# Shift-Left (Refinamiento de Criterios de Aceptación)

Pasos para refinar historias de usuario y criterios de aceptación antes de la implementación:

1. **Lectura de la Historia**: Analizar el requerimiento original y su contexto de negocio.
2. **Detección de Ambigüedades**: Identificar vacíos de información, casos de borde no contemplados y marcar con ⚠️.
3. **Generación por Criterio de Aceptación (AC)**: Por cada AC definido, estructurar:
   - **Happy Path**: Camino feliz con validación observable.
   - **Edge Cases**: Entradas inválidas, límites (0, máximos, off-by-one), condiciones de red (offline, latencia, timeout) e idempotencia (doble clic/tap).
   - **Efecto Wow**: Criterios de usabilidad y detalle que superan el estándar básico.
4. **Mapeo de Dependencias**: Registrar prerrequisitos técnicos y funcionales.
5. **Datos Concretos**: Definir datos de prueba explícitos mediante fixtures.

## Reglas
- **Un comportamiento por AC**: Cada criterio debe evaluar una única regla de negocio.
- **Observable y Medible**: Todo resultado debe ser verificable programáticamente o mediante UI.
- **Contradicciones**: Exponer cualquier conflicto normativo o técnico explícitamente con ⚠️.
