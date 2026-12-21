# KATA Architecture (Automatización de Pruebas)

Estructura estricta de capas para la automatización de pruebas end-to-end:

```
TestContext → UiBase / ApiBase → Page / Api → TestFixture → Specs
```

## Pasos de Implementación
1. **Lectura de Configuración**: Leer `stack.test_runner` desde `.agents/project.yaml` y la configuración de variables en `config/variables.ts`.
2. **Page Objects**: Crear componentes visuales y páginas en `tests/components/ui/`.
3. **ATC Chains**: Construir cadenas de acciones reutilizables en `tests/components/steps/`.
4. **Specs (E2E)**: Implementar las pruebas en `tests/e2e/` utilizando decoradores o marcas `@atc('KEY')`.
5. **Fixtures**: Abastecer los datos de prueba exclusivamente desde fixtures dedicados.

## Reglas
- **Un comportamiento por ATC**: Cada caso de prueba automatizado valida una única responsabilidad.
- **Sin Hardcoding**: Prohibido hardcodear URLs, credenciales o tokens; utilizar las variables del entorno activo (`{{WEB_URL}}`, `{{API_URL}}`).
