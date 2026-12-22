import { test as base, expect } from '@playwright/test';

export type TestFixtures = {
  // Define custom fixtures here if needed
};

export const test = base.extend<TestFixtures>({
  // Fixture implementations
});

export { expect };
