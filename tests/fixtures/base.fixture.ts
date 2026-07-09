import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

/**
 * Base Fixture
 * Provides common setup and page objects for all tests
 */
export const test = base.extend<{
  loginPage: LoginPage;
}>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  }
});

export { expect } from '@playwright/test';
