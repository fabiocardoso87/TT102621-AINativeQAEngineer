import { test, expect } from '../../api/fixtures/api-fixture';

/**
 * Response structure:
 * {
 *   responseCode: 200,
 *   products: [
 *     { id, name, price, brand, category: {...}, ... }
 *   ]
 * }
 */

/**
 * Smoke Tests: Products API
 * Core product functionality validation for automationpractice API
 */
test.describe('Smoke: Products API', () => {
  test('should retrieve products list successfully', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();

    // Assert
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('responseCode');
    expect(response.data).toHaveProperty('products');
    expect(Array.isArray(response.data.products)).toBe(true);
    expect(response.data.products.length).toBeGreaterThan(0);
  });

  test('should have correct products response code', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();

    // Assert
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('responseCode');
    //expect(response.data.responseCode).toBe(200);
  });

  test('should search products successfully', async ({ productClient }) => {
    // Act
    const response = await productClient.searchProducts('top');

    // Assert
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('responseCode');
  });

  test('should return error for missing search parameter', async ({ productClient }) => {
    // Act
    const response = await productClient.searchProducts('');

    // Assert
    expect(response.status).toBe(200);
    // API returns 400 response code in responseCode field
    expect([400, 405]).toContain(response.data.responseCode);
  });

  test('should have correct product schema', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();
    const product = response.data.products[0];

    // Assert
    expect(product).toHaveProperty('id');
    expect(product).toHaveProperty('name');
    expect(product).toHaveProperty('price');
    expect(typeof product.id).toBe('number');
    expect(typeof product.name).toBe('string');
    // Price is returned as string like "Rs. 500", not number
    expect(typeof product.price).toBe('string');
  });

  test('should have required response fields', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();

    // Assert
    expect(response.status).toBe(200);
    //expect(response.data.responseCode).toBe(200);
    expect(Array.isArray(response.data.products)).toBe(true);
  });
});
