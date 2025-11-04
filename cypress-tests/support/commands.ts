/// <reference types="cypress" />

/**
 * Custom Cypress Commands
 * Reusable commands that can be used across all test suites
 */

/**
 * Login command - Logs in a user with credentials
 * @example cy.login('user@example.com', 'password123')
 */
Cypress.Commands.add('login', (username: string, password: string) => {
  cy.visit('/login');
  cy.get('[data-testid="username"], #username, [name="username"]').clear().type(username);
  cy.get('[data-testid="password"], #password, [name="password"]').clear().type(password);
  cy.get('button[type="submit"], [data-testid="login-button"]').click();
  cy.url().should('not.include', '/login');
});

/**
 * Login via API - Faster login using API call
 * @example cy.loginViaAPI('user@example.com', 'password123')
 */
Cypress.Commands.add('loginViaAPI', (username: string, password: string) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/api/auth/login`,
    body: {
      username,
      password,
    },
  }).then((response) => {
    expect(response.status).to.eq(200);
    window.localStorage.setItem('authToken', response.body.token);
    window.localStorage.setItem('user', JSON.stringify(response.body.user));
  });
});

/**
 * Logout command
 * @example cy.logout()
 */
Cypress.Commands.add('logout', () => {
  cy.get('[data-testid="logout-button"], button:contains("Logout")').click();
  cy.url().should('include', '/login');
});

/**
 * Add product to cart
 * @example cy.addToCart(0) // Adds first product
 */
Cypress.Commands.add('addToCart', (productIndex: number = 0) => {
  cy.get('[data-testid="add-to-cart"], button:contains("Add to Cart")').eq(productIndex).click();
  cy.wait(500); // Wait for animation
});

/**
 * Navigate to page
 * @example cy.navigateTo('/products')
 */
Cypress.Commands.add('navigateTo', (path: string) => {
  cy.visit(path);
  cy.url().should('include', path);
});

/**
 * Fill form - Fills form fields based on data object
 * @example cy.fillForm({ username: 'test', password: 'pass' })
 */
Cypress.Commands.add('fillForm', (formData: Record<string, string>) => {
  Object.keys(formData).forEach((key) => {
    cy.get(`[name="${key}"], #${key}, [data-testid="${key}"]`)
      .clear()
      .type(formData[key]);
  });
});

/**
 * Select dropdown option
 * @example cy.selectOption('[data-testid="country"]', 'USA')
 */
Cypress.Commands.add('selectOption', (selector: string, value: string) => {
  cy.get(selector).select(value);
});

/**
 * Wait for API call to complete
 * @example cy.waitForAPI('@getProducts')
 */
Cypress.Commands.add('waitForAPI', (alias: string) => {
  cy.wait(alias).its('response.statusCode').should('eq', 200);
});

/**
 * Check element visibility with retry
 * @example cy.shouldBeVisible('[data-testid="success-message"]')
 */
Cypress.Commands.add('shouldBeVisible', (selector: string) => {
  cy.get(selector).should('be.visible');
});

/**
 * Check element contains text
 * @example cy.shouldContainText('[data-testid="title"]', 'Welcome')
 */
Cypress.Commands.add('shouldContainText', (selector: string, text: string) => {
  cy.get(selector).should('contain.text', text);
});

/**
 * Intercept and mock API response
 * @example cy.mockAPI('GET', '/api/products', { fixture: 'products.json' })
 */
Cypress.Commands.add('mockAPI', (method: string, url: string, response: any) => {
  cy.intercept(method, url, response).as('mockedAPI');
});

/**
 * Clear local storage and cookies
 * @example cy.clearSession()
 */
Cypress.Commands.add('clearSession', () => {
  cy.clearLocalStorage();
  cy.clearCookies();
});

/**
 * Take screenshot with custom name
 * @example cy.takeScreenshot('login-page')
 */
Cypress.Commands.add('takeScreenshot', (name: string) => {
  cy.screenshot(name, { capture: 'fullPage' });
});

/**
 * Scroll to element
 * @example cy.scrollToElement('[data-testid="footer"]')
 */
Cypress.Commands.add('scrollToElement', (selector: string) => {
  cy.get(selector).scrollIntoView();
});

/**
 * Check if element exists
 * @example cy.elementExists('[data-testid="banner"]')
 */
Cypress.Commands.add('elementExists', (selector: string) => {
  cy.get('body').then(($body) => {
    return $body.find(selector).length > 0;
  });
});

/**
 * Wait for element to disappear
 * @example cy.waitForElementToDisappear('[data-testid="loading"]')
 */
Cypress.Commands.add('waitForElementToDisappear', (selector: string) => {
  cy.get(selector).should('not.exist');
});

/**
 * Type slowly (for testing loading states)
 * @example cy.typeSlowly('[data-testid="search"]', 'laptop')
 */
Cypress.Commands.add('typeSlowly', (selector: string, text: string) => {
  cy.get(selector).type(text, { delay: 100 });
});

/**
 * Verify API response
 * @example cy.verifyAPIResponse('@getProducts', 200, 'items')
 */
Cypress.Commands.add('verifyAPIResponse', (alias: string, statusCode: number, property?: string) => {
  cy.wait(alias).then((interception) => {
    expect(interception.response?.statusCode).to.eq(statusCode);
    if (property) {
      expect(interception.response?.body).to.have.property(property);
    }
  });
});

/**
 * Seed database with test data (requires backend support)
 * @example cy.seedDatabase('users')
 */
Cypress.Commands.add('seedDatabase', (dataType: string) => {
  cy.request('POST', `${Cypress.env('apiUrl')}/api/test/seed`, { type: dataType });
});

/**
 * Reset database (requires backend support)
 * @example cy.resetDatabase()
 */
Cypress.Commands.add('resetDatabase', () => {
  cy.request('POST', `${Cypress.env('apiUrl')}/api/test/reset`);
});

/**
 * Upload file
 * @example cy.uploadFile('[data-testid="file-input"]', 'test-image.jpg')
 */
Cypress.Commands.add('uploadFile', (selector: string, fileName: string) => {
  cy.get(selector).selectFile(`cypress-tests/fixtures/${fileName}`);
});

/**
 * Drag and drop
 * @example cy.dragAndDrop('[data-testid="item"]', '[data-testid="dropzone"]')
 */
Cypress.Commands.add('dragAndDrop', (sourceSelector: string, targetSelector: string) => {
  cy.get(sourceSelector).drag(targetSelector);
});

/**
 * Check accessibility (requires cypress-axe plugin)
 * @example cy.checkA11y()
 */
Cypress.Commands.add('checkA11y', () => {
  // Placeholder for accessibility testing
  // Requires @axe-core/cypress plugin
  cy.log('Accessibility check would run here');
});

/**
 * Get by data-testid
 * @example cy.getByTestId('submit-button')
 */
Cypress.Commands.add('getByTestId', (testId: string) => {
  return cy.get(`[data-testid="${testId}"]`);
});

/**
 * Click by text
 * @example cy.clickByText('Submit')
 */
Cypress.Commands.add('clickByText', (text: string) => {
  cy.contains(text).click();
});

/**
 * Verify URL contains
 * @example cy.verifyUrlContains('/dashboard')
 */
Cypress.Commands.add('verifyUrlContains', (path: string) => {
  cy.url().should('include', path);
});

/**
 * Verify page title
 * @example cy.verifyPageTitle('Dashboard')
 */
Cypress.Commands.add('verifyPageTitle', (title: string) => {
  cy.title().should('include', title);
});

// Type definitions for custom commands
declare global {
  namespace Cypress {
    interface Chainable {
      login(username: string, password: string): Chainable<void>;
      loginViaAPI(username: string, password: string): Chainable<void>;
      logout(): Chainable<void>;
      addToCart(productIndex?: number): Chainable<void>;
      navigateTo(path: string): Chainable<void>;
      fillForm(formData: Record<string, string>): Chainable<void>;
      selectOption(selector: string, value: string): Chainable<void>;
      waitForAPI(alias: string): Chainable<void>;
      shouldBeVisible(selector: string): Chainable<void>;
      shouldContainText(selector: string, text: string): Chainable<void>;
      mockAPI(method: string, url: string, response: any): Chainable<void>;
      clearSession(): Chainable<void>;
      takeScreenshot(name: string): Chainable<void>;
      scrollToElement(selector: string): Chainable<void>;
      elementExists(selector: string): Chainable<boolean>;
      waitForElementToDisappear(selector: string): Chainable<void>;
      typeSlowly(selector: string, text: string): Chainable<void>;
      verifyAPIResponse(alias: string, statusCode: number, property?: string): Chainable<void>;
      seedDatabase(dataType: string): Chainable<void>;
      resetDatabase(): Chainable<void>;
      uploadFile(selector: string, fileName: string): Chainable<void>;
      dragAndDrop(sourceSelector: string, targetSelector: string): Chainable<void>;
      checkA11y(): Chainable<void>;
      getByTestId(testId: string): Chainable<JQuery<HTMLElement>>;
      clickByText(text: string): Chainable<void>;
      verifyUrlContains(path: string): Chainable<void>;
      verifyPageTitle(title: string): Chainable<void>;
    }
  }
}

export {};
