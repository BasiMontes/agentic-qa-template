import { Page } from '@playwright/test';
import { ExamplePage } from '../ui/ExamplePage';

function atc(key: string) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    // Metadata decorator placeholder for ATC mapping
  };
}

export class ExampleStep {
  readonly examplePage: ExamplePage;

  constructor(page: Page) {
    this.examplePage = new ExamplePage(page);
  }

  @atc('MP-001')
  async submitEmptyFormShowsError() {
    await this.examplePage.goto();
    await this.examplePage.submitForm();
    await this.examplePage.expectError('This field is required');
  }
}
