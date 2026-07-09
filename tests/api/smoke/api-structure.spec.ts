import { test, expect } from '../../api/fixtures/api-fixture';

/**
 * Smoke Tests: API Structure
 * Basic API structure validation for automationexercise
 */
test.describe('Smoke: API Structure', () => {
  test('should have products endpoint working', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();

    // Assert
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('responseCode');
    expect(response.data).toHaveProperty('products');
  });

  test('should retrieve valid products list', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();

    // Assert
    expect(response.status).toBe(200);
    expect(response.data.responseCode).toBe(200);
    expect(Array.isArray(response.data.products)).toBe(true);
    expect(response.data.products.length).toBeGreaterThan(0);
  });

  test('should have products with required fields', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();
    const product = response.data.products[0];

    // Assert
    expect(product).toHaveProperty('id');
    expect(product).toHaveProperty('name');
    expect(product).toHaveProperty('price');
    expect(typeof product.id).toBe('number');
    expect(typeof product.name).toBe('string');
    // Price is string like "Rs. 500"
    expect(typeof product.price).toBe('string');
  });

  test('should support search functionality', async ({ productClient }) => {
    // Act
    const response = await productClient.searchProducts('Blue');

    // Assert
    expect(response.status).toBe(200);
    expect(response.data).toBeDefined();
  });

  test('should handle empty search query', async ({ productClient }) => {
    // Act
    const response = await productClient.searchProducts('');

    // Assert
    expect(response.status).toBe(200);
    expect([400, 405]).toContain(response.data.responseCode);
  });

  test('should return JSON response', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();

    // Assert
    expect(typeof response.data).toBe('object');
    expect(response.data).not.toBeNull();
  });

  test('should have consistent response structure', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();

    // Assert
    expect(response.data).toHaveProperty('responseCode');
    expect(response.data).toHaveProperty('products');
    expect(typeof response.data.responseCode).toBe('number');
    expect(Array.isArray(response.data.products)).toBe(true);
  });
});
