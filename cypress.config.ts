import { defineConfig } from 'cypress';

/**
 * Cypress Configuration
 * Includes E2E testing setup, component testing, and custom configurations
 */
export default defineConfig({
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL || 'http://localhost:3000',
    specPattern: 'cypress-tests/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress-tests/support/e2e.ts',
    fixturesFolder: 'cypress-tests/fixtures',
    screenshotsFolder: 'reports/cypress/screenshots',
    videosFolder: 'reports/cypress/videos',
    downloadsFolder: 'cypress-tests/downloads',

    // Viewport settings
    viewportWidth: 1920,
    viewportHeight: 1080,

    // Timeouts
    defaultCommandTimeout: 10000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    pageLoadTimeout: 30000,

    // Test execution settings
    watchForFileChanges: true,
    chromeWebSecurity: false,
    video: true,
    screenshotOnRunFailure: true,

    // Retry configuration
    retries: {
      runMode: 2,
      openMode: 0,
    },

    // Environment variables
    env: {
      apiUrl: process.env.API_URL || 'http://localhost:8000',
      coverage: false,
    },

    setupNodeEvents(on, config) {
      // implement node event listeners here
      on('task', {
        log(message) {
          console.log(message);
          return null;
        },
        table(message) {
          console.table(message);
          return null;
        },
      });

      return config;
    },
  },

  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite',
    },
    specPattern: 'src/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress-tests/support/component.ts',
  },
});
