import { LoginPage } from '../ui/LoginPage';

export class LoginStep {
  private page: LoginPage;

  constructor(page: LoginPage) {
    this.page = page;
  }

  async loginSuccessIncrementsStreak(
    email: string,
    password: string,
    expectedStreak: number
  ) {
    await this.page.goto();
    await this.page.login(email, password);
    await this.page.expectStreak(expectedStreak);
  }

  async loginEmptyEmailShowsError() {
    await this.page.goto();
    await this.page.login('', 'password123');
    await this.page.expectError('El email es obligatorio');
  }
}
