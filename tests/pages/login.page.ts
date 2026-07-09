import { BasePage } from './base.page';
import { Page, expect } from '@playwright/test';

/**
 * Login Page Object for SauceDemo
 * Encapsulates all login-related interactions and assertions
 */
export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Locators
  private readonly usernameInput = () => this.page.getByRole('textbox', { name: /username/i });
  private readonly passwordInput = () => this.page.getByRole('textbox', { name: /password/i });
  private readonly loginButton = () => this.page.getByRole('button', { name: /login/i });
  private readonly errorMessage = () => this.page.locator('[data-test="error"]');
  private readonly loginContainer = () => this.page.locator('[data-test="login-container"]');

  /**
   * Navigate to login page
   */
  async navigateToLogin() {
    await this.goto('/');
    await this.verifyPageLoaded();
    await expect(this.loginContainer()).toBeVisible();
  }

  /**
   * Perform login with credentials
   */
  async login(username: string, password: string) {
    await this.usernameInput().fill(username);
    await this.passwordInput().fill(password);
    await this.loginButton().click();
  }

  /**
   * Verify successful login
   */
  async verifyLoginSuccess() {
    await this.page.waitForURL('**/inventory.html');
    await expect(this.page).toHaveURL(/inventory/);
  }

  /**
   * Verify login page elements are visible
   */
  async verifyLoginPageElements() {
    await expect(this.usernameInput()).toBeVisible();
    await expect(this.passwordInput()).toBeVisible();
    await expect(this.loginButton()).toBeVisible();
  }

  /**
   * Verify error message appears
   */
  async verifyErrorMessage(errorText: string) {
    await expect(this.errorMessage()).toContainText(errorText);
    await expect(this.errorMessage()).toBeVisible();
  }

  /**
   * Clear all input fields
   */
  async clearAllFields() {
    await this.usernameInput().clear();
    await this.passwordInput().clear();
  }

  /**
   * Verify error message is not visible
   */
  async verifyNoErrorMessage() {
    await expect(this.errorMessage()).not.toBeVisible();
  }
}
