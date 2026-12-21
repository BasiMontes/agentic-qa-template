# Agentic QA Template

Template genérico de **QA Agéntico** con **KATA Architecture** y **Context Engineering**.
100% gratis: OpenCode + Groq (Llama 3.3 70B) o Gemini Flash-Lite. Multi-stack, multi-harness.

## Por qué este template

- **Agnóstico al stack**: React, Next, Vue, Flutter, Svelte... lo detecta `project.yaml`, no hardcodea.
- **Agnóstico al harness**: OpenCode (principal), preparado para Claude Code, Codex, Pi, Antigravity.
- **100% gratis**: sin Jira, Xray, Orca, Engram ni suscripciones.
- **KATA**: tests en capas (TestContext → Page/Api → ATC → Fixture → Spec), reutilizables.
- **Context Engineering**: `.context/` es la memoria que el agente lee en cada sesión.

## Quickstart

```bash
git clone https://github.com/BasiMontes/agentic-qa-template.git mi-app
cd mi-app
bun install
cp .env.example .env        # pon tu GROQ_API_KEY (o GOOGLE_API_KEY)
bun run setup:doctor        # debe dar 8/8
opencode
