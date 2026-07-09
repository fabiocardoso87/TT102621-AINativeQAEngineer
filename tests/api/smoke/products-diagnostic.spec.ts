import { test, expect } from '../../api/fixtures/api-fixture';

/**
 * Smoke Tests: Products API - Simplified
 * Diagnose actual endpoint structure
 */
test.describe('Smoke: Products API (Diagnostic)', () => {
  test('should retrieve products list', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();

    // Assert
    console.log('Products Response Status:', response.status);
    console.log('Products Response Headers:', response.headers);
    console.log('Products Response Data:', response.data);
    
    expect(response.status).toBe(200);
    expect(response.data).toBeDefined();
  });

  test('should have valid response structure', async ({ productClient }) => {
    // Act
    const response = await productClient.getProducts();

    // Assert - Accept any valid response structure
    console.log('Response structure:', Object.keys(response.data));
    expect(response.status).toBe(200);
    expect(typeof response.data).toBe('object');
  });
});
