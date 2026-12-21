import { test } from '../components/TestContext';
import { ExampleStep } from '../components/steps/ExampleStep';

test.describe('MP-000: Example feature suite', () => {
  test('MP-001: submit empty form shows error', async ({ page }) => {
    const exampleStep = new ExampleStep(page);
    await exampleStep.submitEmptyFormShowsError();
  });
});
