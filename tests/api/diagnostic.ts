import axios from 'axios';

/**
 * Diagnostic: Explore actual automationexercise API structure
 */
async function diagnoseAPI() {
  const baseURL = 'https://automationexercise.com/api';
  
  console.log('\n=== AUTOMATIONEXERCISE API DIAGNOSTIC ===\n');
  
  // Test different endpoint possibilities
  const endpoints = [
    '/productsList',
    '/products',
    '/product/1',
    '/accounts/login',
    '/auth/login',
    '/login',
    '/'
  ];

  for (const endpoint of endpoints) {
    try {
      console.log(`\n[GET] ${baseURL}${endpoint}`);
      const response = await axios.get(`${baseURL}${endpoint}`, {
        timeout: 5000,
        validateStatus: () => true // Don't throw on any status
      });
      console.log(`Status: ${response.status}`);
      console.log(`Content-Type: ${response.headers['content-type']}`);
      console.log(`Data Preview:`, JSON.stringify(response.data).substring(0, 200));
    } catch (error: any) {
      console.log(`Error: ${error.message}`);
    }
  }
}

// Run diagnostic
diagnoseAPI();
