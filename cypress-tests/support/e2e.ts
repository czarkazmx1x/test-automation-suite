// ***********************************************************
// This file is processed and loaded automatically before your test files.
// You can change the location of this file or turn off automatically serving support files
// ***********************************************************

// Import custom commands
import './commands';

// Configure Cypress
Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from failing the test
  // on uncaught exceptions (useful for third-party scripts)
  console.error('Uncaught exception:', err);
  return false;
});

// Before each test
beforeEach(() => {
  // Clear session data before each test
  cy.clearLocalStorage();
  cy.clearCookies();
});

// After each test
afterEach(function () {
  // Take screenshot on failure
  if (this.currentTest?.state === 'failed') {
    const testName = this.currentTest.title.replace(/\s+/g, '-');
    cy.screenshot(`failed-${testName}`);
  }
});

// Global configuration
Cypress.config('defaultCommandTimeout', 10000);
Cypress.config('requestTimeout', 15000);
Cypress.config('responseTimeout', 15000);
