import { test as base, expect } from '@playwright/test';

export type TestFixtures = {
  // Add custom fixtures here
};

export const test = base.extend<TestFixtures>({
  // Extend fixtures
});

export { expect };
