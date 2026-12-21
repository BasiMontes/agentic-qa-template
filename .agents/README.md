# Configuración Agéntica (.agents/)

Este directorio contiene la configuración y directrices agénticas del proyecto:
- **`project.yaml`**: Definición central de variables, entornos, stack y estrategias de Git del proyecto.
- **`instructions/`**: Reglas y procedimientos L1 cargados bajo demanda para guiar al agente en tareas específicas (Discovery, Shift-Left, Arquitectura KATA, Auditoría UX y Metodología QA).
- **`skills/`**: Habilidades personalizadas propias del proyecto (T1).

Convención de variables:
- `{{VAR}}`: Valores estáticos definidos en `project.yaml`.
- `<<VAR>>`: Variables dinámicas de sesión en tiempo de ejecución.
