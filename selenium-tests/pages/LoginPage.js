const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

/**
 * LoginPage - Selenium Page Object for Login
 * Handles all login-related interactions
 */
class LoginPage extends BasePage {
  constructor(driver) {
    super(driver);

    // Locators
    this.locators = {
      usernameInput: By.css('[data-testid="username"], #username, [name="username"]'),
      passwordInput: By.css('[data-testid="password"], #password, [name="password"]'),
      loginButton: By.css('button[type="submit"], [data-testid="login-button"]'),
      errorMessage: By.css('.error-message, [data-testid="error-message"]'),
      forgotPasswordLink: By.linkText('Forgot Password'),
      rememberMeCheckbox: By.css('#remember-me, [name="remember"]'),
      signUpLink: By.linkText('Sign Up'),
      logoutButton: By.css('[data-testid="logout-button"], button:has-text("Logout")'),
    };
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage() {
    await this.goto('/login');
    await this.waitForUrlContains('/login');
  }

  /**
   * Enter username
   */
  async enterUsername(username) {
    await this.type(this.locators.usernameInput, username);
  }

  /**
   * Enter password
   */
  async enterPassword(password) {
    await this.type(this.locators.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLogin() {
    await this.click(this.locators.loginButton);
  }

  /**
   * Perform complete login
   */
  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Login with remember me
   */
  async loginWithRememberMe(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.click(this.locators.rememberMeCheckbox);
    await this.clickLogin();
  }

  /**
   * Get error message
   */
  async getErrorMessage() {
    return await this.getText(this.locators.errorMessage);
  }

  /**
   * Check if error message is visible
   */
  async isErrorMessageVisible() {
    return await this.isVisible(this.locators.errorMessage);
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    await this.click(this.locators.forgotPasswordLink);
  }

  /**
   * Click sign up link
   */
  async clickSignUp() {
    await this.click(this.locators.signUpLink);
  }

  /**
   * Logout
   */
  async logout() {
    await this.click(this.locators.logoutButton);
  }

  /**
   * Check if user is logged in
   */
  async isLoggedIn() {
    return await this.isVisible(this.locators.logoutButton);
  }

  /**
   * Clear login form
   */
  async clearLoginForm() {
    await this.clear(this.locators.usernameInput);
    await this.clear(this.locators.passwordInput);
  }

  /**
   * Verify login success
   */
  async verifyLoginSuccess() {
    const currentUrl = await this.getCurrentUrl();
    return currentUrl.includes('dashboard') || currentUrl.includes('home');
  }

  /**
   * Verify logout
   */
  async verifyLogout() {
    await this.waitForUrlContains('/login');
  }
}

module.exports = LoginPage;
