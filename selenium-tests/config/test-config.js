/**
 * Selenium Test Configuration
 * Contains test settings and browser configurations
 */

module.exports = {
  // Base URLs
  baseURL: process.env.BASE_URL || 'http://localhost:3000',
  apiURL: process.env.API_URL || 'http://localhost:8000',

  // Browser settings
  browser: process.env.BROWSER || 'chrome',
  headless: process.env.HEADLESS === 'true',

  // Timeouts (in milliseconds)
  timeouts: {
    implicit: 10000,
    explicit: 15000,
    pageLoad: 30000,
    script: 30000,
  },

  // Test data
  testUsers: {
    valid: {
      username: 'testuser@example.com',
      password: 'SecurePass123!',
    },
    admin: {
      username: 'admin@example.com',
      password: 'AdminPass123!',
    },
    invalid: {
      username: 'invalid@example.com',
      password: 'WrongPassword',
    },
  },

  // Browser capabilities
  capabilities: {
    chrome: {
      browserName: 'chrome',
      'goog:chromeOptions': {
        args: [
          '--window-size=1920,1080',
          '--disable-gpu',
          '--no-sandbox',
          '--disable-dev-shm-usage',
        ],
      },
    },
    firefox: {
      browserName: 'firefox',
      'moz:firefoxOptions': {
        args: ['-width=1920', '-height=1080'],
      },
    },
    edge: {
      browserName: 'MicrosoftEdge',
      'ms:edgeOptions': {
        args: ['--window-size=1920,1080'],
      },
    },
  },

  // Screenshot settings
  screenshots: {
    enabled: true,
    path: './reports/selenium/screenshots',
  },

  // Report settings
  reports: {
    path: './reports/selenium',
    format: 'mochawesome',
  },
};
