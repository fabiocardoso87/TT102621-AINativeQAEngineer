import { test, expect } from '../../fixtures/base.fixture';
import { TestUsers, InvalidCredentials, ErrorMessages } from '../../utils/test-data';

/**
 * Smoke Tests: Login
 * Core login functionality validation for SauceDemo
 */
test.describe('Smoke: Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateToLogin();
    await loginPage.verifyLoginPageElements();
  });

  test('should login successfully with valid credentials', async ({
    loginPage
  }) => {
    // Arrange & Act
    await loginPage.login(TestUsers.STANDARD_USER.username, TestUsers.STANDARD_USER.password);

    // Assert
    await loginPage.verifyLoginSuccess();
  });

  test('should display login page with all elements on initial load', async ({
    loginPage
  }) => {
    // Assert
    await expect(loginPage).toBeDefined();
    // Login page elements are already verified in beforeEach
  });

  test('should display error for locked out user', async ({ loginPage }) => {
    // Arrange & Act
    await loginPage.login(TestUsers.LOCKED_USER.username, TestUsers.LOCKED_USER.password);

    // Assert
    await loginPage.verifyErrorMessage(ErrorMessages.LOCKED_OUT);
  });

  test('should display error for invalid credentials', async ({ loginPage }) => {
    // Arrange & Act
    await loginPage.login(InvalidCredentials.INVALID_USERNAME.username, InvalidCredentials.INVALID_USERNAME.password);

    // Assert
    await loginPage.verifyErrorMessage(ErrorMessages.INVALID_CREDENTIALS);
  });

  test('should display error when username is empty', async ({ loginPage }) => {
    // Arrange & Act
    await loginPage.login(InvalidCredentials.EMPTY_USERNAME.username, InvalidCredentials.EMPTY_USERNAME.password);

    // Assert
    await loginPage.verifyErrorMessage(ErrorMessages.REQUIRED_USERNAME);
  });

  test('should display error when password is empty', async ({ loginPage }) => {
    // Arrange & Act
    await loginPage.login(InvalidCredentials.EMPTY_PASSWORD.username, InvalidCredentials.EMPTY_PASSWORD.password);

    // Assert
    await loginPage.verifyErrorMessage(ErrorMessages.REQUIRED_PASSWORD);
  });

  test('should maintain login page after failed login attempt', async ({ loginPage }) => {
    // Arrange & Act
    await loginPage.login(InvalidCredentials.INVALID_PASSWORD.username, InvalidCredentials.INVALID_PASSWORD.password);

    // Assert
    await loginPage.verifyErrorMessage(ErrorMessages.INVALID_CREDENTIALS);
    await loginPage.verifyLoginPageElements();
  });
});
