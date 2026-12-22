import { test } from '../components/TestContext';
import { LoginPage } from '../components/ui/LoginPage';
import { LoginStep } from '../components/steps/LoginStep';

test.describe('Login Flow', () => {
  test('login success increments streak', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const loginStep = new LoginStep(loginPage);
    await loginStep.loginSuccessIncrementsStreak('test@example.com', 'correct-password', 5);
  });

  test('login empty email shows error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const loginStep = new LoginStep(loginPage);
    await loginStep.loginEmptyEmailShowsError();
  });
});
