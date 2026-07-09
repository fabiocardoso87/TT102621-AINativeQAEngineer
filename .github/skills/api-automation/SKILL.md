---
name: api-automation
description: API Automation testing framework for automationexercise using Playwright, Axios, TypeScript, and end-to-end API testing best practices.
---

# API Automation Testing Skill

A comprehensive skill for automating API tests for automationexercise (https://automationexercise.com/) using Playwright, Axios, and TypeScript.

## Project Structure

```
test-interview/
├── .github/
│   ├── agents/
│   │   ├── ui-automation.agent.md
│   │   └── api-automation.agent.md
│   └── skills/
│       ├── saucedemo-testing/
│       │   └── SKILL.md
│       └── api-automation/
│           └── SKILL.md (this file)
├── tests/
│   ├── api/
│   │   ├── smoke/
│   │   │   ├── auth.spec.ts
│   │   │   └── products.spec.ts
│   │   ├── functional/
│   │   ├── negative/
│   │   ├── clients/
│   │   │   ├── base-client.ts
│   │   │   ├── auth-client.ts
│   │   │   └── product-client.ts
│   │   └── fixtures/
│   │       └── api-fixture.ts
│   ├── e2e/
│   │   ├── smoke/
│   │   ├── functional/
│   │   └── negative/
│   ├── pages/
│   ├── fixtures/
│   ├── utils/
│   │   ├── test-data.ts
│   │   └── api-test-data.ts
│   └── playwright.config.ts
├── package.json
├── tsconfig.json
└── playwright.config.ts
```

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Tests

```bash
# Run all tests (UI + API)
npm test

# Run only UI tests
npm run test:ui

# Run only API tests
npm run test:api

# Run API smoke tests
npm run test:api:smoke

# Run with debug mode
npm run test:debug

# View test report
npm run report
```

## API Clients

### BaseAPIClient (`tests/api/clients/base-client.ts`)
Common HTTP functionality:
- `get()` - GET requests
- `post()` - POST requests
- `put()` - PUT requests
- `delete()` - DELETE requests
- `setAuthHeader()` - Set bearer token
- `clearAuthHeader()` - Remove authorization

### AuthClient (`tests/api/clients/auth-client.ts`)
Authentication operations:
- `register(userData)` - Register new user
- `login(credentials)` - Login user
- `logout()` - Logout user
- `getProfile()` - Get current user profile
- `verifyToken(token)` - Verify token validity

### ProductClient (`tests/api/clients/product-client.ts`)
Product operations:
- `getProducts(page, limit)` - Get products list
- `getProductById(productId)` - Get single product
- `searchProducts(query)` - Search products
- `getProductsByCategory(category)` - Get products by category

## Fixtures

### API Fixture (`tests/api/fixtures/api-fixture.ts`)
Pre-configured API clients for each test:

```typescript
test('example test', async ({ authClient, productClient }) => {
  const response = await authClient.login(credentials);
  expect(response.status).toBe(200);
});
```

## Test Data

### Valid Credentials
```typescript
ValidUsers.STANDARD_USER
ValidUsers.ADMIN_USER
```

### Invalid Credentials
```typescript
InvalidCredentials.INVALID_EMAIL
InvalidCredentials.INVALID_PASSWORD
InvalidCredentials.MISSING_EMAIL
InvalidCredentials.MISSING_PASSWORD
InvalidCredentials.MALFORMED_EMAIL
```

## Test Strategy

### Smoke Tests (Happy Path)
Located in `tests/api/smoke/`

**Authentication (auth.spec.ts)** - 7 test cases:
1. Successful login with valid credentials
2. Failed login with invalid credentials (401)
3. Missing email validation (400)
4. Missing password validation (400)
5. Malformed email format (400)
6. Correct response headers validation
7. No sensitive data exposure in response

**Products (products.spec.ts)** - 7 test cases:
1. Retrieve products list successfully
2. Retrieve products with pagination
3. Retrieve product by ID
4. Handle non-existent product (404)
5. Search products successfully
6. Validate product schema
7. Verify response headers

### Functional Tests
Located in `tests/api/functional/`
- Full registration workflow
- Complete login flow
- Product filtering and sorting
- Cart operations
- Order creation and processing
- User profile management

### Negative Tests
Located in `tests/api/negative/`
- Invalid input validation
- Missing required fields
- Invalid data formats
- Expired/invalid tokens
- Rate limiting
- Concurrent request handling

## Key Features

### Type-Safe API Calls
```typescript
interface LoginRequest {
  email: string;
  password: string;
}

interface AuthResponse {
  id?: number;
  email: string;
  token?: string;
}

const response = await authClient.login(credentials); // Type-safe
```

### Comprehensive Assertions
Every API call includes validation:
- HTTP status codes
- Response structure
- Data types
- Required fields
- Headers

### Error Handling
Proper error catching and validation:
```typescript
try {
  await authClient.login(invalidCredentials);
} catch (error: any) {
  expect(error.response?.status).toBe(401);
}
```

### Request/Response Logging
Detailed logging for debugging:
- Request details
- Response status
- Error messages
- Timing information

## Writing a New API Test

### 1. Create API Client (if needed)

```typescript
// tests/api/clients/cart-client.ts
import { BaseAPIClient } from './base-client';

export class CartClient extends BaseAPIClient {
  async getCart(): Promise<AxiosResponse<Cart>> {
    return this.get<Cart>('/cart');
  }

  async addToCart(productId: number, quantity: number) {
    return this.post('/cart/add', { productId, quantity });
  }
}
```

### 2. Add to Fixture

```typescript
// tests/api/fixtures/api-fixture.ts
export const test = base.extend<{
  authClient: AuthClient;
  productClient: ProductClient;
  cartClient: CartClient;
}>({
  cartClient: async ({}, use) => {
    const cartClient = new CartClient();
    await use(cartClient);
  }
});
```

### 3. Create Test

```typescript
// tests/api/functional/cart.spec.ts
import { test, expect } from '../fixtures/api-fixture';

test.describe('Functional: Cart API', () => {
  test('should add product to cart', async ({ authClient, cartClient }) => {
    // Login first
    const loginResponse = await authClient.login(credentials);
    cartClient.setAuthHeader(loginResponse.data.token);

    // Add to cart
    const response = await cartClient.addToCart(123, 1);

    // Assert
    expect(response.status).toBe(200);
  });
});
```

## Response Validation Pattern

```typescript
// Assert status
expect(response.status).toBe(200);

// Assert schema
expect(response.data).toHaveProperty('email');
expect(response.data).toHaveProperty('token');

// Assert data types
expect(typeof response.data.id).toBe('number');
expect(typeof response.data.email).toBe('string');

// Assert values
expect(response.data.email).toBe(expectedEmail);
```

## Error Handling Pattern

```typescript
try {
  await apiClient.someCall();
  throw new Error('Expected call to fail');
} catch (error: any) {
  expect(error.response?.status).toBe(expectedStatus);
  expect(error.response?.data).toHaveProperty('error');
}
```

## Configuration

**playwright.config.ts** includes:
- ✅ Multi-browser support (not required for API tests)
- ✅ Test directory configuration
- ✅ Timeout settings
- ✅ Parallel execution
- ✅ Automatic retry on CI
- ✅ HTML and JSON reporting

## Running Tests

### All Tests
```bash
npm test
```

### UI Tests Only
```bash
npm run test:ui
npm run test:ui:smoke
npm run test:ui:functional
npm run test:ui:negative
```

### API Tests Only
```bash
npm run test:api
npm run test:api:smoke
npm run test:api:functional
npm run test:api:negative
```

### Specific Test File
```bash
npx playwright test tests/api/smoke/auth.spec.ts
```

### Debug Mode
```bash
npm run test:debug
```

### Headed Mode (UI Tests)
```bash
npm run test:headed
```

## Debugging

### View Test Report
```bash
npm run report
```

### Check Response Data
```typescript
console.log('Response:', response.data);
console.log('Status:', response.status);
console.log('Headers:', response.headers);
```

### Common Issues

#### Connection Timeout
- Check internet connection to automationpractice.com
- Verify API endpoint is accessible
- Increase timeout in BaseAPIClient (default: 10000ms)

#### 401 Unauthorized
- Verify credentials are correct
- Check token is properly set with `setAuthHeader()`
- Verify token hasn't expired

#### 400 Bad Request
- Check request body format
- Verify required fields are present
- Validate data types match API requirements

#### Type Errors
- Ensure request/response interfaces match API spec
- Check import paths
- Verify client is initialized properly

## Best Practices

✅ **Type Safety** - All requests and responses typed
✅ **Separation of Concerns** - Clients, fixtures, test data separate
✅ **Reusability** - Shared clients across tests
✅ **Error Handling** - Proper try-catch and validation
✅ **Clear Assertions** - Every response validated
✅ **Test Isolation** - Each test independent
✅ **Readable Names** - Descriptive test descriptions
✅ **DRY** - No code duplication
✅ **Documentation** - Well-commented code
✅ **CI/CD Ready** - Works in pipelines

## Next Steps

1. ✅ **Smoke Tests Implemented** - 14 test cases across Auth and Products
2. **Functional Tests** - Full workflows (register → login → shop → checkout)
3. **Negative Tests** - Error scenarios and edge cases
4. **Integration Tests** - Multi-step workflows
5. **Performance Tests** - Response time validation
6. **Security Tests** - Authentication and authorization
7. **Contract Tests** - API schema validation

## Resources

- [Playwright Docs](https://playwright.dev)
- [Axios Documentation](https://axios-http.com/)
- [automationexercise.com](https://automationexercise.com/)
- [automationexercise API List](https://automationexercise.com/api_list)
- [Testing Best Practices](https://playwright.dev/docs/best-practices)

---

**Agent:** API Automation Engineer  
**Framework:** Playwright + Axios + TypeScript  
**Target:** automationexercise (https://automationexercise.com/api)
