# Quick Start Guide

Get up and running with the Test Automation Suite in 5 minutes!

## ⚡ Quick Setup

### 1. Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd test-automation-suite

# Install packages
npm install

# Install browsers
npx playwright install
```

### 2. Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your settings
# Minimum required:
BASE_URL=http://localhost:3000
```

### 3. Run Your First Test

**Playwright:**
```bash
npm run test:playwright
```

**Cypress:**
```bash
npm run test:cypress:run
```

**Selenium:**
```bash
npm run test:selenium
```

## 🎯 Common Commands

| Command | Description |
|---------|-------------|
| `npm run test:playwright` | Run Playwright tests |
| `npm run test:playwright:ui` | Open Playwright UI mode |
| `npm run test:cypress` | Open Cypress test runner |
| `npm run test:cypress:run` | Run Cypress headlessly |
| `npm run test:selenium` | Run Selenium tests |
| `npm run test:all` | Run all test frameworks |

## 📝 Writing Your First Test

### Playwright Example

Create `playwright-tests/tests/my-first-test.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test('my first test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

Run it:
```bash
npm run test:playwright
```

### Cypress Example

Create `cypress-tests/e2e/my-first-test.cy.ts`:

```typescript
describe('My First Test', () => {
  it('visits the app', () => {
    cy.visit('https://example.com');
    cy.contains('Example Domain');
  });
});
```

Run it:
```bash
npm run test:cypress:run
```

### Selenium Example

Create `selenium-tests/tests/my-first-test.spec.js`:

```javascript
const { expect } = require('chai');
const DriverManager = require('../utils/DriverManager');

describe('My First Test', function() {
  this.timeout(30000);
  let driverManager, driver;

  before(async function() {
    driverManager = new DriverManager();
    driver = await driverManager.initializeDriver();
  });

  after(async function() {
    await driverManager.quitDriver();
  });

  it('should visit the app', async function() {
    await driver.get('https://example.com');
    const title = await driver.getTitle();
    expect(title).to.include('Example');
  });
});
```

Run it:
```bash
npm run test:selenium
```

## 🎨 Using Page Objects

### Create a Page Object

```typescript
// playwright-tests/pages/MyPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.submitButton = page.locator('[data-testid="submit"]');
  }

  async clickSubmit(): Promise<void> {
    await this.clickElement(this.submitButton);
  }
}
```

### Use in Test

```typescript
import { test, expect } from '@playwright/test';
import { MyPage } from '../pages/MyPage';

test('test with page object', async ({ page }) => {
  const myPage = new MyPage(page);
  await myPage.goto('/my-page');
  await myPage.clickSubmit();
});
```

## 🔧 Common Patterns

### Waiting for Elements

```typescript
// Playwright
await page.waitForSelector('[data-testid="element"]');

// Cypress
cy.get('[data-testid="element"]').should('be.visible');

// Selenium
await driver.wait(until.elementLocated(By.css('[data-testid="element"]')), 10000);
```

### Interacting with Forms

```typescript
// Playwright
await page.fill('[name="username"]', 'testuser');
await page.click('button[type="submit"]');

// Cypress
cy.get('[name="username"]').type('testuser');
cy.get('button[type="submit"]').click();

// Selenium
const input = await driver.findElement(By.name('username'));
await input.sendKeys('testuser');
await driver.findElement(By.css('button[type="submit"]')).click();
```

### Assertions

```typescript
// Playwright
await expect(page.locator('.message')).toBeVisible();
await expect(page).toHaveURL(/success/);

// Cypress
cy.get('.message').should('be.visible');
cy.url().should('include', 'success');

// Selenium (with Chai)
const element = await driver.findElement(By.css('.message'));
expect(await element.isDisplayed()).to.be.true;
```

## 📊 Viewing Reports

**Playwright:**
```bash
npm run test:playwright:report
```

**Cypress:**
- Videos: `reports/cypress/videos/`
- Screenshots: `reports/cypress/screenshots/`

**Selenium:**
- Reports: `reports/selenium/`

## 🐛 Debugging

### Playwright

```bash
# Run in debug mode
npx playwright test --debug

# Run in UI mode
npm run test:playwright:ui
```

### Cypress

```bash
# Open test runner
npm run test:cypress

# Run with video recording
npm run test:cypress:run
```

### Selenium

```typescript
// Add breakpoint in code
await driverManager.takeScreenshot('debug-point');
console.log(await driver.getCurrentUrl());
```

## 🚀 Next Steps

1. ✅ Read the full [README.md](../README.md)
2. ✅ Explore example tests in each framework
3. ✅ Check [CONTRIBUTING.md](../CONTRIBUTING.md) for best practices
4. ✅ Set up CI/CD with GitHub Actions
5. ✅ Customize page objects for your application

## 💡 Tips

- **Start with one framework** and expand later
- **Use data-testid attributes** in your application for reliable selectors
- **Run tests frequently** during development
- **Keep tests independent** - each should run standalone
- **Use meaningful test names** that describe behavior

## ❓ Need Help?

- Check the [README](../README.md) for detailed documentation
- Review existing test examples
- Open an issue if you find a bug
- Contribute improvements via pull request

**Happy Testing! 🎉**
