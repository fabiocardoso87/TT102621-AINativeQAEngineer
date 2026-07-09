const axios = require('axios');

async function diagnoseAPI() {
  const baseURL = 'https://automationexercise.com/api';
  
  console.log('\n=== AUTOMATIONEXERCISE API DIAGNOSTIC ===\n');
  
  // More comprehensive endpoint list
  const endpoints = [
    { method: 'GET', path: '/productsList' },
    { method: 'GET', path: '/productList' },
    { method: 'GET', path: '/product/1' },
    { method: 'GET', path: '/productDetails/1' },
    { method: 'GET', path: '/userAccount/login' },
    { method: 'POST', path: '/userAccount/login' },
    { method: 'POST', path: '/accounts/login' },
    { method: 'POST', path: '/auth/login' },
    { method: 'GET', path: '/allCategories' },
    { method: 'GET', path: '/categoriesList' },
    { method: 'GET', path: '/brands' },
    { method: 'GET', path: '/brandsList' },
    { method: 'POST', path: '/userAccount/register' },
    { method: 'POST', path: '/register' },
    { method: 'POST', path: '/searchProduct' },
    { method: 'GET', path: '/searchProduct' }
  ];

  console.log('Testing endpoints...\n');

  for (const { method, path } of endpoints) {
    try {
      console.log(`[${method}] ${baseURL}${path}`);
      let response;
      if (method === 'GET') {
        response = await axios.get(`${baseURL}${path}`, {
          timeout: 5000,
          validateStatus: () => true
        });
      } else {
        response = await axios.post(`${baseURL}${path}`, {}, {
          timeout: 5000,
          validateStatus: () => true
        });
      }
      
      if (response.status === 200 || response.status === 400 || response.status === 401) {
        console.log(`  ✓ Status: ${response.status}`);
        if (typeof response.data === 'object') {
          console.log(`  Data: ${JSON.stringify(response.data).substring(0, 150)}`);
        }
      }
    } catch (error) {
      console.log(`  ✗ Error: ${error.message}`);
    }
  }
  
  console.log('\n=== END DIAGNOSTIC ===\n');
}

diagnoseAPI();
