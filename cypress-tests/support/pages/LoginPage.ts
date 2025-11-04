/**
 * LoginPage - Cypress Page Object for Login
 * Encapsulates all login page interactions
 */
export class LoginPage {
  // Selectors
  private selectors = {
    usernameInput: '[data-testid="username"], #username, [name="username"]',
    passwordInput: '[data-testid="password"], #password, [name="password"]',
    loginButton: 'button[type="submit"], [data-testid="login-button"]',
    errorMessage: '.error-message, [data-testid="error-message"]',
    forgotPasswordLink: 'a:contains("Forgot Password")',
    rememberMeCheckbox: '#remember-me, [name="remember"]',
    signUpLink: 'a:contains("Sign Up")',
    logoutButton: '[data-testid="logout-button"], button:contains("Logout")',
  };

  /**
   * Visit login page
   */
  visit(): void {
    cy.visit('/login');
    cy.url().should('include', '/login');
  }

  /**
   * Enter username
   */
  enterUsername(username: string): void {
    cy.get(this.selectors.usernameInput).clear().type(username);
  }

  /**
   * Enter password
   */
  enterPassword(password: string): void {
    cy.get(this.selectors.passwordInput).clear().type(password);
  }

  /**
   * Click login button
   */
  clickLogin(): void {
    cy.get(this.selectors.loginButton).click();
  }

  /**
   * Perform complete login
   */
  login(username: string, password: string): void {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }

  /**
   * Login with remember me
   */
  loginWithRememberMe(username: string, password: string): void {
    this.enterUsername(username);
    this.enterPassword(password);
    cy.get(this.selectors.rememberMeCheckbox).check();
    this.clickLogin();
  }

  /**
   * Verify login success
   */
  verifyLoginSuccess(): void {
    cy.url().should('not.include', '/login');
    cy.url().should('match', /dashboard|home/);
  }

  /**
   * Verify error message is displayed
   */
  verifyErrorMessage(): void {
    cy.get(this.selectors.errorMessage).should('be.visible');
  }

  /**
   * Get error message text
   */
  getErrorMessage(): Cypress.Chainable<string> {
    return cy.get(this.selectors.errorMessage).invoke('text');
  }

  /**
   * Click forgot password link
   */
  clickForgotPassword(): void {
    cy.get(this.selectors.forgotPasswordLink).click();
  }

  /**
   * Click sign up link
   */
  clickSignUp(): void {
    cy.get(this.selectors.signUpLink).click();
  }

  /**
   * Logout
   */
  logout(): void {
    cy.get(this.selectors.logoutButton).click();
  }

  /**
   * Verify user is logged out
   */
  verifyLogout(): void {
    cy.url().should('include', '/login');
  }

  /**
   * Clear login form
   */
  clearForm(): void {
    cy.get(this.selectors.usernameInput).clear();
    cy.get(this.selectors.passwordInput).clear();
  }
}
