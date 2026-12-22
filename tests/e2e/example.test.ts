import { test } from '../components/TestContext';
import { ExampleStep } from '../components/steps/ExampleStep';

test.describe('MP-000', () => {
  test('MP-001', async ({ page }) => {
    const step = new ExampleStep(page);
    await step.submitEmptyFormShowsError();
  });
});
