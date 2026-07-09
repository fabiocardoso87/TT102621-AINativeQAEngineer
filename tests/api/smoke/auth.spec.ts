import { test, expect } from '../../api/fixtures/api-fixture';
import { ValidUsers } from '../../utils/api-test-data';

/**
 * Smoke Tests: Authentication API
 * Core authentication functionality validation for automationpractice API
 */
test.describe('Smoke: Authentication API', () => {
  test('should successfully login with valid credentials', async ({ authClient }) => {
    // Arrange
    const loginRequest = {
      email: ValidUsers.STANDARD_USER.email,
      password: ValidUsers.STANDARD_USER.password
    };

    // Act
    const response = await authClient.login(loginRequest);

    // Assert
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('responseCode', 200);
    expect(response.data).toHaveProperty('message', 'User exists!');
  });

  test('should retrieve brands list', async ({ productClient }) => {
    // Act  
    const response = await productClient.getProducts();

    // Assert
    expect(response.status).toBe(200);
    expect(response.data.products.length).toBeGreaterThan(0);
  });

  test('should validate response structure', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();
    const product = response.data.products[0];

    // Assert
    expect(product).toHaveProperty('id');
    expect(product).toHaveProperty('name');
    expect(product).toHaveProperty('price');
  });

  test('should return successful search response', async ({ productClient }) => {
    // Act
    const response = await productClient.searchProducts('Blue');

    // Assert
    expect(response.status).toBe(200);
  });
});
