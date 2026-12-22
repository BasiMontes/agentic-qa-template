import { ExamplePage } from '../ui/ExamplePage';

export class ExampleStep {
  private page: ExamplePage;

  constructor(page: ExamplePage) {
    this.page = page;
  }

  async submitEmptyFormShowsError() {
    await this.page.goto();
    await this.page.submitForm();
    await this.page.expectError('Este campo es obligatorio');
  }
}
