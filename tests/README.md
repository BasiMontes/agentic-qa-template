# KATA Tests Structure

- `components/`: TestContext L1, ui/ L3, api/ L3, steps/ L3.
- `e2e/`: End-to-end test suites.
- `integration/`: Integration tests.
- `data/fixtures/`: Test data fixtures.
- `utils/`: Test utilities.

## Conventions
- One behavior per ATC.
- Decorator `@atc('KEY')`.
- Data loaded from fixtures.
- URLs loaded from config.
