# UX Audit (Auditoría de Experiencia de Usuario)

Checklist obligatorio para la revisión y certificación de interfaces de usuario:

1. **Contraste WCAG AA**: Verificación estricta de ratios de contraste (mínimo 4.5:1 para texto normal, 3:1 para texto grande y elementos UI).
2. **Design Tokens**: Uso consistente de variables de diseño, tipografía, espaciados y colores del sistema.
3. **Feedback Inmediato**: Respuestas visuales a interacciones en menos de 100ms.
4. **Rendimiento de Animaciones**: Animaciones fluidas a 60fps con soporte obligatorio para la regla `prefers-reduced-motion`.
5. **Diseño Responsivo**: Comprobación en breakpoints clave (360px, 768px, 1024px, 1440px).
6. **Accesibilidad (a11y)**: Etiquetas ARIA correctas, navegación completa por teclado y gestión visible del foco.
7. **Gestión de Estados**: Cobertura obligatoria para estados de carga (loading), error, vacío (empty) y éxito (success).

## Output
Todo informe debe generarse en `.context/reports/ux-audit-<fecha>.md` priorizando los hallazgos de P0 (crítico) a P3 (menor).
