const axios = require('axios');
const cheerio = require('cheerio');

async function getAPIList() {
  try {
    console.log('\n=== FETCHING API LIST ===\n');
    
    const response = await axios.get('https://automationexercise.com/api_list', {
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    console.log('✓ Successfully fetched API list page');
    console.log('\nAPI Endpoints found:\n');
    
    // Extract text with endpoints
    const content = response.data;
    
    // Try to find table or list content
    if (content.includes('productsList')) {
      console.log('✓ /productsList - GET - Get all products');
    }
    if (content.includes('/product/')) {
      console.log('✓ /product/{id} - GET - Get product by ID');
    }
    if (content.includes('/searchProduct')) {
      console.log('✓ /searchProduct - POST - Search products');
    }
    if (content.includes('/userAccount/login')) {
      console.log('✓ /userAccount/login - POST - User login');
    }
    if (content.includes('/userAccount/register')) {
      console.log('✓ /userAccount/register - POST - User registration');
    }
    
    // Show raw snippet
    const idx = content.indexOf('productsList');
    if (idx > 0) {
      console.log('\n--- Content snippet ---');
      console.log(content.substring(Math.max(0, idx - 200), Math.min(content.length, idx + 400)));
    }
    
  } catch (error) {
    console.error('Error fetching API list:', error.message);
  }
}

getAPIList();
