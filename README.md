# Agentic QA Template

Template genérico de **QA Agéntico** con **KATA Architecture** y **Context Engineering**.
100% gratis: OpenCode + Groq/Gemini. Multi-stack, multi-harness.

## Por qué este template

- **Agnóstico al stack**: React, Next, Vue, Flutter, Svelte... lo detecta `project.yaml`, no hardcodea.
- **Agnóstico al harness**: OpenCode (principal), Claude Code, Codex, Pi, Antigravity.
- **100% gratis**: sin Jira, Xray, Orca, Engram ni suscripciones.
- **KATA**: tests en capas (TestContext → Page/Api → ATC → Fixture → Spec), reutilizables.
- **Context Engineering**: `.context/` es la memoria que el agente lee en cada sesión.

## Quickstart

```bash
git clone https://github.com/BasiMontes/agentic-qa-template.git mi-app
cd mi-app
bun install
cp .env.example .env
# Edita .env con tu API key (GOOGLE_API_KEY, ANTHROPIC_API_KEY, o OPENAI_API_KEY)
# Edita opencode.jsonc con tu provider (google, anthropic, openai, ollama)
bun run setup:doctor  # debe dar 8/8
opencode              # o 'claude' si usas Claude Code nativo
```

## Proveedores (OpenCode)

El template es **agnóstico**: cambia `provider` + `model` en `opencode.jsonc` y el resto (skills, KATA, `.context/`) no se entera. Las herramientas de leer/escribir archivos las ejecuta **OpenCode en TU máquina**, no el modelo.

Lo que cambia entre proveedores es el **límite de tokens de entrada por minuto (ITPM)**. OpenCode arrastra todo el contexto de la sesión en cada petición (~19k de base), así que el proveedor debe tener un techo mayor que eso:

| Proveedor | Modelo | ITPM free | ¿Agentic con OpenCode? |
|---|---|---|---|
| **Google** | `gemini-3.5-flash-lite` | 250k | ✅ Sí, con `/new` antes de cada bloque |
| **Anthropic** | `claude-*` (Claude Code / API) | holgado | ✅ El más cómodo (pago) |
| **OpenAI** | `gpt-5-*` (ChatGPT / API) | holgado | ✅ Pago |
| **Groq** | `qwen3.8-27b`, `llama-3.3-70b` | ~8–12k | ❌ Petá en la 1ª petición (19k > techo) |
| **Local** | Ollama (`qwen2.5-coder`) | sin límite | ✅ Cero fricción, lento en portátil |

### Ruta gratis (recomendada para empezar)
Gemini 3.5 Flash-Lite + disciplina:
- `/new` antes de cada tarea mediana/grande (no acumules contexto).
- Pide 1–2 archivos por petición, no 5 de golpe.
- Si ves *"reintento N se repetirá..."* → `Ctrl+C` y espera 60 s; no dejes el bucle.

### Ruta sin fricción (si pagas)
Claude Pro o ChatGPT Plus → sesiones largas sin tener que hacer `/new`.

> ⚠️ **No uses Groq free como principal**: su techo de ITPM (~8–12k) es menor que el contexto base de OpenCode (~19k), así que falla en la primera petición.

## Skills (12, todas en `.agents/skills/`)

### QA core

| Skill | Qué hace |
|---|---|
| `project-discovery` | Mapea arquitectura/dominio → `.context/` |
| `shift-left-testing` | Refina AC antes de codificar |
| `sprint-testing` | QA manual asistido (plan/execute/report) |
| `exploratory-testing` | Exploración libre (session-based) |
| `test-automation` | Genera tests E2E KATA |
| `regression-testing` | GO / CAUTION / NO-GO por release |
| `ux-audit` | Contraste WCAG AA, tokens, accesibilidad |
| `test-documentation` | Inventario + ROI (Candidate/Manual/Deferred) |

### Dev / foundation

| Skill | Qué hace |
|---|---|
| `project-foundation` | Visión → PRD → SRS → Discovery |
| `project-bootstrap` | Detecta stack y configura el repo |
| `business-data-map` | Mapas de datos / features / API |
| `design-system` | `DESIGN.md` + tokens |

## Estructura

```
AGENTS.md              # Router L0 (siempre cargado)
CONTEXT.md             # Referencia de Context Engineering
opencode.jsonc         # Provider + permisos
.agents/
├── project.yaml       # Stack, entornos, git strategy, testing identity
├── instructions/      # Reglas L1 (discovery, shift-left, KATA, UX, metodología)
└── skills/            # 12 skills T1 (project-owned)
.context/
├── business/          # Modelo, mercado, glosario, dev-guide
├── PRD/               # Requisitos de producto
├── SRS/               # Requisitos de software
├── ADR/               # Decisiones de arquitectura (append-only)
└── reports/           # Reportes generados por skills
tests/                 # KATA: components/, e2e/, data/fixtures/
config/                # variables.ts (URLs de entornos)
scripts/               # doctor, lint-vars, skills-check
```

## Licencia

MIT
