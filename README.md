# Comprehensive Test Automation Framework

A production-grade test automation framework built with Playwright and TypeScript for testing both UI (SauceDemo) and API (automationexercise) applications.

## 🎯 Framework Coverage

- **UI Tests:** SauceDemo (https://www.saucedemo.com/) with Playwright
- **API Tests:** automationexercise (https://automationexercise.com/api) with Axios

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Run Tests
```bash
# Run all tests (UI + API)
npm test

# Run UI tests only
npm run test:ui
npm run test:ui:smoke
npm run test:ui:functional
npm run test:ui:negative

# Run API tests only
npm run test:api
npm run test:api:smoke
npm run test:api:functional
npm run test:api:negative

# Run in headed mode (see browser)
npm run test:headed

# Debug mode
npm run test:debug

# View HTML report
npm run report
```

## 📁 Project Structure

```
tests/
├── e2e/                       # UI End-to-end tests (SauceDemo)
│   ├── smoke/
│   │   └── login.spec.ts      # 7 login test cases
│   ├── functional/
│   └── negative/
├── api/                       # API tests (automationexercise)
│   ├── smoke/
│   │   ├── auth.spec.ts       # 7 authentication test cases
│   │   └── products.spec.ts   # 7 products test cases
│   ├── functional/
│   ├── negative/
│   ├── clients/
│   │   ├── base-client.ts
│   │   ├── auth-client.ts
│   │   └── product-client.ts
│   └── fixtures/
│       └── api-fixture.ts
├── pages/                     # UI Page Objects
│   ├── base.page.ts
│   └── login.page.ts
├── fixtures/                  # UI Fixtures
│   └── base.fixture.ts
├── utils/                     # Test data & utilities
│   ├── test-data.ts           # UI test data
│   └── api-test-data.ts       # API test data
└── playwright.config.ts       # Playwright configuration
```


## 🧪 First Test Example: login.spec.ts

Located in `tests/e2e/smoke/login.spec.ts`, this test file includes:

1. **Valid Login** - Tests successful authentication
2. **Locked User** - Tests error handling for locked accounts
3. **Invalid Credentials** - Tests password mismatch errors
4. **Empty Username** - Tests required field validation
5. **Empty Password** - Tests required field validation
6. **Failed Login Persistence** - Tests page state after errors
7. **Error Display** - Tests error message visibility

### Example Test Structure
```typescript
test('should login successfully with valid credentials', async ({ loginPage }) => {
  // Arrange & Act
  await loginPage.login('standard_user', 'secret_sauce');

  // Assert
  await loginPage.verifyLoginSuccess();
});
```

## 🎭 Page Object Model

### BasePage (base.page.ts)
Common methods for all pages:
- `goto(path)` - Navigate to URL
- `waitForPageLoad()` - Wait for network idle
- `takeScreenshot(name)` - Capture screenshots
- `verifyPageLoaded()` - Assert page is loaded

### LoginPage (login.page.ts)
Login-specific methods:
- `navigateToLogin()` - Open login page
- `login(username, password)` - Enter credentials and submit
- `verifyLoginSuccess()` - Assert successful login
- `verifyErrorMessage(text)` - Assert error appears

## 👥 Test Data

### Valid Users
```typescript
TestUsers.STANDARD_USER           // standard_user / secret_sauce
TestUsers.LOCKED_USER              // locked_out_user / secret_sauce
TestUsers.PROBLEM_USER             // problem_user / secret_sauce
TestUsers.PERFORMANCE_GLITCH_USER  // performance_glitch_user / secret_sauce
```

### Error Cases
```typescript
InvalidCredentials.EMPTY_USERNAME
InvalidCredentials.EMPTY_PASSWORD
InvalidCredentials.INVALID_USERNAME
InvalidCredentials.INVALID_PASSWORD
```

## 🔧 Configuration

**playwright.config.ts** includes:
- ✅ Multi-browser testing (Chrome, Firefox, Safari)
- ✅ Parallel execution
- ✅ Automatic retry on CI
- ✅ Screenshot on failure
- ✅ Video on failure
- ✅ HTML reports
- ✅ JSON reports

## 📊 Reporting

Tests generate multiple report formats:
- **HTML Report** - `test-results/html/index.html`
- **JSON Report** - `test-results/results.json`
- **Console Output** - Real-time test results

View reports:
```bash
npm run report
```

## ✨ Key Features

- **Accessibility-First Selectors** - Using `getByRole()` and `getByTestId()`
- **Type-Safe** - Full TypeScript support
- **Maintainable** - Page Object Model pattern
- **Reliable** - Auto-wait and explicit assertions
- **Observable** - Screenshots, videos, traces
- **CI/CD Ready** - Configured for pipelines

## 📚 Skill Documentation

Comprehensive documentation available in:
`.github/skills/saucedemo-testing/SKILL.md`

Includes:
- Full test strategy
- Writing new tests
- Debugging tips
- Best practices
- Common issues & solutions

## 🎯 Test Coverage

### ✅ Implemented
- Smoke: Login (7 test cases)

### 📋 Planned
- Functional: Products, Cart, Checkout
- Negative: Edge cases, error scenarios
- Visual Regression: UI consistency
- Performance: Load times
- Accessibility: WCAG compliance

## 🐛 Debugging

### Debug Mode
```bash
npm run test:debug
```
Opens Playwright Inspector for step-by-step debugging.

### Headed Mode
```bash
npm run test:headed
```
Runs tests with visible browser for observation.

### Generate Traces
Enable in `playwright.config.ts` for advanced debugging.

## 📖 Documentation

- [Playwright Docs](https://playwright.dev)
- [SauceDemo](https://www.saucedemo.com)
- [Page Object Model Guide](https://playwright.dev/docs/pom)
- [Best Practices](https://playwright.dev/docs/best-practices)

---

**Agent:** UI Automation Expert  
**Framework:** Playwright + TypeScript  
**Target:** SauceDemo (https://www.saucedemo.com/)
