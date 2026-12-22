import { test, expect } from '../components/TestContext';
import { ExamplePage } from '../components/ui/ExamplePage';
import { ExampleStep } from '../components/steps/ExampleStep';

test.describe('MP-000: Example feature', () => {
  test('MP-001: should show error when submitting empty form', async ({ page }) => {
    const examplePage = new ExamplePage(page);
    const exampleStep = new ExampleStep(examplePage);

    await exampleStep.submitEmptyFormShowsError();
  });
});
