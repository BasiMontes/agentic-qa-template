import { Page } from '@playwright/test';
import { ExamplePage } from '../ui/ExamplePage';

// Decorator stub or metadata helper for ATC tracking
function atc(key: string) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    // Metadata or test case annotation binding
    return descriptor;
  };
}

export class ExampleStep {
  readonly page: Page;
  readonly examplePage: ExamplePage;

  constructor(page: Page) {
    this.page = page;
    this.examplePage = new ExamplePage(page);
  }

  @atc('MP-001')
  async submitEmptyFormShowsError() {
    await this.examplePage.goto();
    await this.examplePage.submitForm();
    await this.examplePage.expectError();
  }
}
