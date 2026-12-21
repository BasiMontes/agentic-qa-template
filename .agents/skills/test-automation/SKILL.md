---
name: test-automation
description: Genera tests E2E siguiendo arquitectura KATA.
triggers: [test-automation, automatizar, playwright, KATA, test E2E]
compatibility: [opencode, claude, codex]
---
# Test Automation (KATA)
Genera tests E2E con KATA.
Arquitectura: TestContext(L1) -> UiBase/ApiBase(L2) -> Page/Api(L3) -> TestFixture(L4) -> Specs.
Modos: plan, code, review.
Pasos (code): leer stack.test_runner -> leer config/variables.ts -> identificar feature -> generar Page Object (tests/components/ui/), ATC chains (tests/components/steps/), spec (tests/e2e/), decorar con atc('KEY'), datos en tests/data/fixtures/.
Reglas: un comportamiento por ATC, sin hardcode URLs/creds, ATCs reutilizables.
