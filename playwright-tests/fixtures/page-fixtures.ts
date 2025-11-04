import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EcommercePage } from '../pages/EcommercePage';
import { CheckoutPage } from '../pages/CheckoutPage';

/**
 * Custom fixtures that provide page objects to tests
 * This ensures consistent page object initialization across all tests
 */
type PageFixtures = {
  loginPage: LoginPage;
  ecommercePage: EcommercePage;
  checkoutPage: CheckoutPage;
};

/**
 * Extend base test with custom fixtures
 */
export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  ecommercePage: async ({ page }, use) => {
    const ecommercePage = new EcommercePage(page);
    await use(ecommercePage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },
});

export { expect } from '@playwright/test';
