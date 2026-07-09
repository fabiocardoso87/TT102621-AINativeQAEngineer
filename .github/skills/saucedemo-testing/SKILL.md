---
name: saucedemo-testing
description: UI Automation testing framework for SauceDemo using Playwright, TypeScript, Page Object Model, and end-to-end testing best practices.
---

# SauceDemo UI Automation Testing Skill

A comprehensive skill for automating UI tests for SauceDemo (https://www.saucedemo.com/) using Playwright and TypeScript.

## Project Structure

```
test-interview/
├── .github/
│   ├── agents/
│   │   └── ui-automation.agent.md
│   └── skills/
│       └── saucedemo-testing/
│           └── SKILL.md (this file)
├── tests/
│   ├── e2e/
│   │   ├── smoke/
│   │   │   └── login.spec.ts
│   │   ├── functional/
│   │   └── negative/
│   ├── pages/
│   │   ├── base.page.ts
│   │   └── login.page.ts
│   ├── fixtures/
│   │   └── base.fixture.ts
│   ├── utils/
│   │   └── test-data.ts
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
# Run all tests
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run smoke tests only
npm run test:smoke

# Run with debug mode
npm run test:debug

# View test report
npm run report
```

## Test Users

### Valid Users (SauceDemo)

- **standard_user** / **secret_sauce** - Standard user with normal functionality
- **problem_user** / **secret_sauce** - User with UI/visual issues
- **performance_glitch_user** / **secret_sauce** - User with performance issues
- **locked_out_user** / **secret_sauce** - Locked out user (should fail login)

### Test Data

Test data is centralized in `tests/utils/test-data.ts`:

- `TestUsers` - Valid test users
- `InvalidCredentials` - Invalid credential combinations for negative testing
- `ErrorMessages` - Expected error messages

## Test Strategy

### Smoke Tests (Happy Path)
Located in `tests/e2e/smoke/`
- Login with valid credentials
- Logout
- Product listing
- Cart operations
- Checkout flow

**Current Implementation:**
- `login.spec.ts` - 7 test cases covering valid login, error cases, and edge cases

### Functional Tests
Located in `tests/e2e/functional/`
- Authentication flow
- Navigation
- Product sorting and filtering
- Add/remove from cart
- Checkout process
- Form validation
- Cancel actions

### Negative Tests
Located in `tests/e2e/negative/`
- Empty form submission
- Invalid credentials
- Session timeout
- Browser back/forward navigation
- Unexpected actions

## Page Object Model (POM)

### BasePage (`tests/pages/base.page.ts`)
Common functionality for all pages:
- Navigation (`goto()`)
- Page loading (`waitForPageLoad()`)
- Screenshots (`takeScreenshot()`)
- URL/title verification

### LoginPage (`tests/pages/login.page.ts`)
Login-specific interactions:
- `navigateToLogin()` - Navigate to login page
- `login(username, password)` - Perform login
- `verifyLoginSuccess()` - Assert successful login
- `verifyErrorMessage(text)` - Assert error messages
- `verifyLoginPageElements()` - Assert UI elements

## Fixtures

### Base Fixture (`tests/fixtures/base.fixture.ts`)
Extends Playwright's test with:
- `loginPage` - Pre-configured LoginPage instance for each test

```typescript
test('example test', async ({ loginPage }) => {
  await loginPage.navigateToLogin();
});
```

## Key Features

### Accessibility-First Selectors
Uses `getByRole()`, `getByLabel()`, and `getByTestId()` to avoid brittle XPath/CSS selectors:
```typescript
this.page.getByRole('button', { name: /login/i })
this.page.getByRole('textbox', { name: /username/i })
```

### Comprehensive Assertions
Every interaction includes meaningful validations:
- Element visibility
- URL changes
- Text content
- Error messages

### Evidence Capture
Tests automatically capture:
- Screenshots on failure
- Video recordings on failure
- Trace files (for debugging)
- HTML reports

### Configuration

**playwright.config.ts** includes:
- Browser support: Chromium, Firefox, WebKit
- Parallel execution
- Automatic retry on CI
- HTML and JSON reporting
- Screenshot and video capture on failure

## Writing a New Test

### 1. Create Page Object (if needed)

```typescript
// tests/pages/products.page.ts
import { BasePage } from './base.page';

export class ProductsPage extends BasePage {
  private readonly addToCartBtn = () => this.page.getByRole('button', { name: /add to cart/i });
  
  async addProductToCart() {
    await this.addToCartBtn().click();
  }
}
```

### 2. Add to Fixture

```typescript
// tests/fixtures/base.fixture.ts
export const test = base.extend<{
  loginPage: LoginPage;
  productsPage: ProductsPage;
}>({
  productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page);
    await use(productsPage);
  }
});
```

### 3. Create Test

```typescript
// tests/e2e/functional/products.spec.ts
import { test } from '../../fixtures/base.fixture';

test.describe('Functional: Products', () => {
  test('should add product to cart', async ({ loginPage, productsPage }) => {
    // Login
    await loginPage.navigateToLogin();
    await loginPage.login('standard_user', 'secret_sauce');
    
    // Add to cart
    await productsPage.addProductToCart();
    
    // Assert
    await expect(cartIcon).toContainText('1');
  });
});
```

## Debugging

### View Test Report
```bash
npm run report
```

### Debug Mode
```bash
npm run test:debug
```

### Headed Mode (See Browser)
```bash
npm run test:headed
```

## Best Practices Implemented

✅ **Page Object Model** - Reusable, maintainable page interactions
✅ **Type Safety** - Full TypeScript support
✅ **Accessibility-First Selectors** - Resistant to UI changes
✅ **Test Isolation** - Each test is independent
✅ **Clear Naming** - Readable test descriptions
✅ **Comprehensive Assertions** - Every step is validated
✅ **Evidence Capture** - Screenshots, videos, traces
✅ **Centralized Test Data** - Easy to maintain and update
✅ **Error Handling** - Proper error messages and diagnostics
✅ **CI/CD Ready** - Configured for continuous integration

## Common Issues & Solutions

### Tests Timing Out
- Increase timeout in `playwright.config.ts`: `timeout: 30000`
- Check internet connection to saucedemo.com

### Selector Not Found
- Verify element exists in browser DevTools
- Use `getByRole()` for better accessibility
- Check test data for correct values

### Flaky Tests
- Use explicit waits instead of fixed timeouts
- Ensure proper test isolation in `beforeEach`/`afterEach`
- Review retry logic in config

## Next Steps

1. ✅ **Smoke Tests Implemented** - Basic login coverage
2. **Functional Tests** - Product listing, cart, checkout
3. **Negative Tests** - Error scenarios, edge cases
4. **Visual Regression** - UI consistency checks
5. **Performance Tests** - Load time validation
6. **Accessibility Tests** - WCAG compliance
7. **API Integration** - Backend validation

## Resources

- [Playwright Documentation](https://playwright.dev)
- [SauceDemo](https://www.saucedemo.com/)
- [Page Object Model](https://playwright.dev/docs/pom)
- [Best Practices](https://playwright.dev/docs/best-practices)
