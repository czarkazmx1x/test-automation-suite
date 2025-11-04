import { LoginPage } from '../support/pages/LoginPage';

/**
 * Login Test Suite - Cypress
 * Tests authentication functionality
 */

describe('Login Functionality', () => {
  const loginPage = new LoginPage();

  const testUsers = {
    valid: {
      username: 'testuser@example.com',
      password: 'SecurePass123!',
    },
    invalid: {
      username: 'invalid@example.com',
      password: 'WrongPassword',
    },
  };

  beforeEach(() => {
    loginPage.visit();
  });

  it('should login successfully with valid credentials', () => {
    loginPage.login(testUsers.valid.username, testUsers.valid.password);
    loginPage.verifyLoginSuccess();
  });

  it('should display error message with invalid credentials', () => {
    loginPage.login(testUsers.invalid.username, testUsers.invalid.password);
    loginPage.verifyErrorMessage();
    loginPage.getErrorMessage().should('contain', 'Invalid');
  });

  it('should display error when username is empty', () => {
    loginPage.enterPassword(testUsers.valid.password);
    loginPage.clickLogin();
    loginPage.verifyErrorMessage();
  });

  it('should display error when password is empty', () => {
    loginPage.enterUsername(testUsers.valid.username);
    loginPage.clickLogin();
    loginPage.verifyErrorMessage();
  });

  it('should login with remember me option', () => {
    loginPage.loginWithRememberMe(testUsers.valid.username, testUsers.valid.password);
    loginPage.verifyLoginSuccess();

    // Verify remember me cookie
    cy.getCookie('remember_token').should('exist');
  });

  it('should logout successfully', () => {
    // First login
    loginPage.login(testUsers.valid.username, testUsers.valid.password);
    loginPage.verifyLoginSuccess();

    // Then logout
    loginPage.logout();
    loginPage.verifyLogout();
  });

  it('should navigate to forgot password page', () => {
    loginPage.clickForgotPassword();
    cy.url().should('match', /forgot-password|reset-password/);
  });

  it('should navigate to sign up page', () => {
    loginPage.clickSignUp();
    cy.url().should('match', /signup|register/);
  });

  it('should clear form inputs', () => {
    loginPage.login(testUsers.valid.username, testUsers.valid.password);
    loginPage.clearForm();

    // Verify form is cleared
    cy.get('[data-testid="username"], #username').should('have.value', '');
    cy.get('[data-testid="password"], #password').should('have.value', '');
  });

  it('should maintain session after page refresh', () => {
    loginPage.login(testUsers.valid.username, testUsers.valid.password);
    loginPage.verifyLoginSuccess();

    // Refresh page
    cy.reload();

    // Verify session is maintained
    cy.url().should('not.include', '/login');
  });
});

/**
 * Login with Custom Commands
 */
describe('Login using Custom Commands', () => {
  const testUser = {
    username: 'testuser@example.com',
    password: 'SecurePass123!',
  };

  it('should login using custom command', () => {
    cy.login(testUser.username, testUser.password);
    cy.verifyUrlContains('/dashboard');
  });

  it('should login via API', () => {
    cy.loginViaAPI(testUser.username, testUser.password);
    cy.visit('/dashboard');
    cy.verifyUrlContains('/dashboard');
  });

  it('should logout using custom command', () => {
    cy.login(testUser.username, testUser.password);
    cy.logout();
    cy.verifyUrlContains('/login');
  });
});

/**
 * Login Performance Tests
 */
describe('Login Performance', () => {
  it('should complete login within acceptable time', () => {
    const loginPage = new LoginPage();
    loginPage.visit();

    const startTime = Date.now();
    loginPage.login('testuser@example.com', 'SecurePass123!');
    loginPage.verifyLoginSuccess();
    const endTime = Date.now();

    const loginDuration = endTime - startTime;
    expect(loginDuration).to.be.lessThan(5000); // Should complete within 5 seconds
  });
});

/**
 * Login Security Tests
 */
describe('Login Security', () => {
  const loginPage = new LoginPage();

  beforeEach(() => {
    loginPage.visit();
  });

  it('should use HTTPS for login requests', () => {
    cy.intercept('POST', '**/login').as('loginRequest');
    loginPage.login('testuser@example.com', 'SecurePass123!');

    cy.wait('@loginRequest').then((interception) => {
      const url = interception.request.url;
      if (!url.includes('localhost')) {
        expect(url).to.match(/^https:/);
      }
    });
  });

  it('should not expose password in network requests', () => {
    cy.intercept('POST', '**/login').as('loginRequest');
    loginPage.login('testuser@example.com', 'SecurePass123!');

    cy.wait('@loginRequest').then((interception) => {
      // Verify password is not in URL
      expect(interception.request.url).to.not.include('SecurePass123!');
    });
  });

  it('should implement rate limiting after multiple failed attempts', () => {
    const maxAttempts = 5;

    for (let i = 0; i < maxAttempts; i++) {
      loginPage.login('invalid@example.com', 'WrongPassword');
      cy.wait(500);
    }

    // Verify rate limiting error
    loginPage.verifyErrorMessage();
    loginPage.getErrorMessage().should('match', /rate limit|too many|locked|wait/i);
  });
});

/**
 * Login API Integration Tests
 */
describe('Login API Integration', () => {
  it('should make correct API call on login', () => {
    cy.intercept('POST', '**/api/auth/login').as('loginAPI');

    const loginPage = new LoginPage();
    loginPage.visit();
    loginPage.login('testuser@example.com', 'SecurePass123!');

    cy.wait('@loginAPI').then((interception) => {
      expect(interception.request.body).to.have.property('username');
      expect(interception.request.body).to.have.property('password');
      expect(interception.response?.statusCode).to.eq(200);
      expect(interception.response?.body).to.have.property('token');
    });
  });

  it('should handle API errors gracefully', () => {
    cy.intercept('POST', '**/api/auth/login', {
      statusCode: 500,
      body: { error: 'Internal server error' },
    }).as('loginAPI');

    const loginPage = new LoginPage();
    loginPage.visit();
    loginPage.login('testuser@example.com', 'SecurePass123!');

    loginPage.verifyErrorMessage();
  });

  it('should mock successful login response', () => {
    cy.mockAPI('POST', '**/api/auth/login', {
      statusCode: 200,
      body: {
        token: 'mock-jwt-token',
        user: {
          id: '123',
          username: 'testuser@example.com',
          name: 'Test User',
        },
      },
    });

    const loginPage = new LoginPage();
    loginPage.visit();
    loginPage.login('testuser@example.com', 'SecurePass123!');
    loginPage.verifyLoginSuccess();
  });
});
