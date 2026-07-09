import { test as base } from '@playwright/test';
import { AuthClient } from '../clients/auth-client';
import { ProductClient } from '../clients/product-client';

/**
 * API Fixture
 * Provides common API clients for all API tests
 */
export const test = base.extend<{
  authClient: AuthClient;
  productClient: ProductClient;
}>({
  authClient: async ({}, use) => {
    const authClient = new AuthClient();
    await use(authClient);
  },
  productClient: async ({}, use) => {
    const productClient = new ProductClient();
    await use(productClient);
  }
});

export { expect } from '@playwright/test';
