# Discovery (Mapeo de la Aplicación)

Pasos sistemáticos para mapear una aplicación desde cero y estructurar su contexto técnico:

1. **Lectura del Stack**: Inspeccionar `.agents/project.yaml` y el repositorio para identificar tecnologías, gestor de paquetes y estructura base.
2. **Análisis de Directorios**: Recorrer las carpetas del proyecto para reconocer la arquitectura y organización de código.
3. **Identificación de Entidades y Componentes**: Mapear modelos de datos, servicios, APIs y componentes de interfaz principales.
4. **Generación de Artefactos de Contexto**:
   - `domain-glossary.md`: Glosario de términos del dominio de negocio.
   - `architecture.md`: Estructura de capas, dependencias y flujos de datos.
   - `project-dev-guide.md`: Guía de desarrollo y convenciones locales.

## Reglas
- **Cero alucinaciones**: No inventar información técnica ni supuestos no verificados.
- **Señalización de Ambigüedades**: Marcar cualquier duda o contradicción con el prefijo ⚠️.
- **Nombres Reales**: Utilizar siempre rutas, identificadores y nombres exactos encontrados en el código.
