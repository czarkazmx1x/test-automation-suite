# Test Automation Suite

A comprehensive, production-ready test automation framework supporting multiple testing tools and frameworks including **Playwright**, **Cypress**, and **Selenium WebDriver**.

## 🚀 Features

- **Multi-Framework Support**: Playwright, Cypress, and Selenium WebDriver
- **Page Object Model**: Maintainable and scalable test architecture
- **Cross-Browser Testing**: Chrome, Firefox, Safari (WebKit), and Edge
- **API Testing**: Comprehensive REST API test coverage
- **Parallel Execution**: Fast test execution with parallel support
- **CI/CD Integration**: GitHub Actions workflow included
- **Rich Reporting**: HTML, JSON, JUnit, and Allure reports
- **Custom Commands**: Reusable test utilities and helpers
- **Test Data Management**: Separated test data from test logic
- **Screenshot & Video**: Automatic capture on test failures
- **TypeScript Support**: Type-safe test development

## 📁 Project Structure

```
test-automation-suite/
├── playwright-tests/          # Playwright test framework
│   ├── tests/                 # Test specifications
│   ├── pages/                 # Page Object Models
│   ├── fixtures/              # Test data and fixtures
│   └── playwright.config.ts   # Playwright configuration
│
├── cypress-tests/             # Cypress test framework
│   ├── e2e/                   # E2E test specs
│   ├── support/               # Custom commands & utilities
│   │   ├── commands.ts        # Reusable commands
│   │   └── pages/             # Page Objects
│   ├── fixtures/              # Test data
│   └── cypress.config.ts      # Cypress configuration
│
├── selenium-tests/            # Selenium WebDriver framework
│   ├── tests/                 # Test specifications
│   ├── pages/                 # Page Object Models
│   ├── utils/                 # Utilities (DriverManager, etc.)
│   └── config/                # Test configuration
│
├── .github/
│   └── workflows/             # GitHub Actions CI/CD
│
├── reports/                   # Test reports (generated)
│   ├── playwright-html/
│   ├── cypress/
│   └── selenium/
│
├── package.json               # Project dependencies
└── README.md                  # This file
```

## 🛠️ Installation

### Prerequisites

- **Node.js** 18+ and npm
- **Git**

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd test-automation-suite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install browser drivers**
   ```bash
   # For Playwright
   npx playwright install

   # Browsers are automatically managed for Cypress and Selenium
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

## 🧪 Running Tests

### Playwright Tests

```bash
# Run all Playwright tests
npm run test:playwright

# Run in UI mode (interactive)
npm run test:playwright:ui

# Run in headed mode (visible browser)
npm run test:playwright:headed

# Run specific browser
npm run test:playwright:chrome
npm run test:playwright:firefox

# View test report
npm run test:playwright:report
```

### Cypress Tests

```bash
# Open Cypress Test Runner (interactive)
npm run test:cypress

# Run all tests headlessly
npm run test:cypress:run

# Run in specific browser
npm run test:cypress:chrome
npm run test:cypress:firefox
```

### Selenium Tests

```bash
# Run all Selenium tests
npm run test:selenium

# Run with parallel execution
npm run test:selenium:parallel

# Run specific test file
npx mocha selenium-tests/tests/login.spec.js
```

### API Tests

```bash
# Run API tests
npm run test:api
```

### Run All Tests

```bash
npm run test:all
```

## 📝 Writing Tests

### Playwright Example

```typescript
import { test, expect } from '../fixtures/page-fixtures';
import { TestUsers } from '../fixtures/test-data';

test.describe('Login Tests', () => {
  test('should login successfully', async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login(TestUsers.validUser.username, TestUsers.validUser.password);
    expect(await loginPage.isLoggedIn()).toBeTruthy();
  });
});
```

### Cypress Example

```typescript
import { LoginPage } from '../support/pages/LoginPage';

describe('Login Tests', () => {
  const loginPage = new LoginPage();

  it('should login successfully', () => {
    loginPage.visit();
    loginPage.login('user@example.com', 'password123');
    loginPage.verifyLoginSuccess();
  });
});
```

### Selenium Example

```javascript
const LoginPage = require('../pages/LoginPage');
const DriverManager = require('../utils/DriverManager');

describe('Login Tests', function() {
  let driverManager, driver, loginPage;

  before(async function() {
    driverManager = new DriverManager();
    driver = await driverManager.initializeDriver();
    loginPage = new LoginPage(driver);
  });

  it('should login successfully', async function() {
    await loginPage.navigateToLoginPage();
    await loginPage.login('user@example.com', 'password123');
    expect(await loginPage.isLoggedIn()).to.be.true;
  });
});
```

## 🎯 Page Object Model

All frameworks use the Page Object Model pattern for maintainability:

```typescript
// Example Page Object
export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillInput(this.usernameInput, username);
    await this.fillInput(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }
}
```

## 🔧 Configuration

### Environment Variables

Configure test execution through `.env` file:

```env
BASE_URL=http://localhost:3000
API_URL=http://localhost:8000
BROWSER=chrome
HEADLESS=false
```

### Test Data

Test data is separated from test logic in `fixtures/test-data.ts`:

```typescript
export const TestUsers = {
  validUser: {
    username: 'testuser@example.com',
    password: 'SecurePass123!',
  },
  // ... more test data
};
```

## 📊 Reports

Test reports are generated in the `reports/` directory:

- **Playwright**: HTML report with traces
- **Cypress**: Videos and screenshots
- **Selenium**: Mochawesome HTML reports

View Playwright reports:
```bash
npm run test:playwright:report
```

## 🔄 CI/CD Integration

GitHub Actions workflow is included (`.github/workflows/test-automation.yml`):

- Runs on push, pull requests, and scheduled
- Executes all test frameworks in parallel
- Uploads test artifacts and reports
- Supports multiple browsers

### Running in CI

Tests automatically run in CI environments. Configure secrets:

- `BASE_URL`: Application URL
- `API_URL`: API endpoint URL

## 🎨 Custom Commands (Cypress)

Reusable custom commands are available:

```javascript
// Login using UI
cy.login('user@example.com', 'password123');

// Login using API (faster)
cy.loginViaAPI('user@example.com', 'password123');

// Fill form
cy.fillForm({ username: 'test', password: 'pass' });

// Navigate
cy.navigateTo('/products');

// Add to cart
cy.addToCart(0);
```

## 🧩 Test Scenarios Covered

### Authentication
- ✅ Valid login
- ✅ Invalid credentials
- ✅ Empty fields validation
- ✅ Remember me functionality
- ✅ Logout
- ✅ Session persistence
- ✅ Security testing

### E-commerce
- ✅ Product browsing
- ✅ Search functionality
- ✅ Product filtering
- ✅ Sorting products
- ✅ Add to cart
- ✅ Cart management
- ✅ Quantity updates
- ✅ Checkout process
- ✅ Order placement

### API Testing
- ✅ Authentication endpoints
- ✅ User management
- ✅ Product operations
- ✅ Order processing
- ✅ Shopping cart APIs
- ✅ Error handling
- ✅ Performance testing

## 🚀 Best Practices

1. **Use Page Object Model** for all UI tests
2. **Separate test data** from test logic
3. **Keep tests independent** - each test should run standalone
4. **Use meaningful test names** that describe what is being tested
5. **Avoid hard waits** - use explicit waits instead
6. **Clean up test data** after test execution
7. **Use fixtures** for reusable page objects
8. **Take screenshots** on failures for debugging
9. **Run tests in CI/CD** for continuous quality assurance
10. **Maintain test documentation** for team knowledge sharing

## 📚 Framework Comparison

| Feature | Playwright | Cypress | Selenium |
|---------|-----------|---------|----------|
| Speed | ⚡⚡⚡ Very Fast | ⚡⚡ Fast | ⚡ Moderate |
| Cross-browser | ✅ Yes | ⚡ Limited | ✅ Yes |
| API Testing | ✅ Built-in | ✅ Built-in | ❌ Requires libraries |
| Auto-wait | ✅ Yes | ✅ Yes | ❌ Manual |
| Debugging | ✅ Excellent | ✅ Excellent | ⚡ Good |
| Mobile Testing | ✅ Yes | ❌ No | ⚡ Limited |
| Learning Curve | ⚡ Moderate | ✅ Easy | ⚡ Moderate |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

MIT License - feel free to use this framework for your projects

## 🆘 Troubleshooting

### Common Issues

**Browsers not installed (Playwright)**
```bash
npx playwright install
```

**Port conflicts**
```bash
# Change BASE_URL in .env
BASE_URL=http://localhost:4000
```

**Driver version mismatch (Selenium)**
```bash
npm install chromedriver@latest
```

## 📞 Support

For issues and questions:
- Create an issue in the repository
- Check existing documentation
- Review test examples in the codebase

---

**Built with ❤️ for test automation excellence**
