import { test, expect } from '../fixtures/page-fixtures';
import { TestUsers, ErrorMessages } from '../fixtures/test-data';

/**
 * Login Test Suite
 * Tests authentication functionality including valid/invalid credentials,
 * remember me, password reset, and session management
 */
test.describe('Login Functionality', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
  });

  test('should login successfully with valid credentials', async ({ loginPage, page }) => {
    await test.step('Enter credentials and login', async () => {
      await loginPage.login(TestUsers.validUser.username, TestUsers.validUser.password);
    });

    await test.step('Verify successful login', async () => {
      await expect(page).toHaveURL(/dashboard|home/);
      expect(await loginPage.isLoggedIn()).toBeTruthy();
    });
  });

  test('should display error message with invalid credentials', async ({ loginPage }) => {
    await test.step('Attempt login with invalid credentials', async () => {
      await loginPage.login(TestUsers.invalidUser.username, TestUsers.invalidUser.password);
    });

    await test.step('Verify error message is displayed', async () => {
      expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toContain('Invalid');
    });
  });

  test('should display error when username is empty', async ({ loginPage }) => {
    await test.step('Attempt login with empty username', async () => {
      await loginPage.login('', TestUsers.validUser.password);
    });

    await test.step('Verify error message', async () => {
      expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    });
  });

  test('should display error when password is empty', async ({ loginPage }) => {
    await test.step('Attempt login with empty password', async () => {
      await loginPage.login(TestUsers.validUser.username, '');
    });

    await test.step('Verify error message', async () => {
      expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    });
  });

  test('should login with remember me option', async ({ loginPage, page }) => {
    await test.step('Login with remember me checked', async () => {
      await loginPage.loginWithRememberMe(
        TestUsers.validUser.username,
        TestUsers.validUser.password
      );
    });

    await test.step('Verify successful login', async () => {
      await expect(page).toHaveURL(/dashboard|home/);
      expect(await loginPage.isLoggedIn()).toBeTruthy();
    });

    await test.step('Verify remember me cookie is set', async () => {
      const cookies = await page.context().cookies();
      const rememberMeCookie = cookies.find(cookie =>
        cookie.name.includes('remember') || cookie.name.includes('session')
      );
      expect(rememberMeCookie).toBeDefined();
    });
  });

  test('should logout successfully', async ({ loginPage, page }) => {
    await test.step('Login first', async () => {
      await loginPage.login(TestUsers.validUser.username, TestUsers.validUser.password);
      await page.waitForURL(/dashboard|home/);
    });

    await test.step('Perform logout', async () => {
      await loginPage.logout();
    });

    await test.step('Verify user is logged out', async () => {
      await expect(page).toHaveURL(/login/);
      expect(await loginPage.isLoggedIn()).toBeFalsy();
    });
  });

  test('should navigate to forgot password page', async ({ loginPage, page }) => {
    await test.step('Click forgot password link', async () => {
      await loginPage.clickForgotPassword();
    });

    await test.step('Verify navigation to forgot password page', async () => {
      await expect(page).toHaveURL(/forgot-password|reset-password/);
    });
  });

  test('should navigate to sign up page', async ({ loginPage, page }) => {
    await test.step('Click sign up link', async () => {
      await loginPage.clickSignUp();
    });

    await test.step('Verify navigation to sign up page', async () => {
      await expect(page).toHaveURL(/signup|register/);
    });
  });

  test('should clear form inputs', async ({ loginPage }) => {
    await test.step('Fill form with data', async () => {
      await loginPage.login(TestUsers.validUser.username, TestUsers.validUser.password);
    });

    await test.step('Clear form', async () => {
      await loginPage.clearLoginForm();
    });

    await test.step('Verify form is cleared', async () => {
      const usernameValue = await loginPage.usernameInput.inputValue();
      const passwordValue = await loginPage.passwordInput.inputValue();
      expect(usernameValue).toBe('');
      expect(passwordValue).toBe('');
    });
  });

  test('should handle locked user account', async ({ loginPage }) => {
    await test.step('Attempt login with locked user', async () => {
      await loginPage.login(TestUsers.lockedUser.username, TestUsers.lockedUser.password);
    });

    await test.step('Verify locked account error message', async () => {
      expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toContain('locked');
    });
  });

  test('should maintain session after page refresh', async ({ loginPage, page }) => {
    await test.step('Login successfully', async () => {
      await loginPage.login(TestUsers.validUser.username, TestUsers.validUser.password);
      await page.waitForURL(/dashboard|home/);
    });

    await test.step('Refresh page', async () => {
      await page.reload();
    });

    await test.step('Verify session is maintained', async () => {
      await expect(page).toHaveURL(/dashboard|home/);
      expect(await loginPage.isLoggedIn()).toBeTruthy();
    });
  });
});

/**
 * Login Performance Tests
 */
test.describe('Login Performance', () => {
  test('should complete login within acceptable time', async ({ loginPage, page }) => {
    await loginPage.navigateToLoginPage();

    const startTime = Date.now();
    await loginPage.login(TestUsers.validUser.username, TestUsers.validUser.password);
    await page.waitForURL(/dashboard|home/);
    const endTime = Date.now();

    const loginDuration = endTime - startTime;
    expect(loginDuration).toBeLessThan(5000); // Should complete within 5 seconds
  });
});

/**
 * Login Security Tests
 */
test.describe('Login Security', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
  });

  test('should not expose password in browser console', async ({ loginPage, page }) => {
    const consoleLogs: string[] = [];
    page.on('console', msg => consoleLogs.push(msg.text()));

    await loginPage.login(TestUsers.validUser.username, TestUsers.validUser.password);

    const passwordExposed = consoleLogs.some(log =>
      log.includes(TestUsers.validUser.password)
    );
    expect(passwordExposed).toBeFalsy();
  });

  test('should use HTTPS for login requests', async ({ page, loginPage }) => {
    const requests: string[] = [];
    page.on('request', request => {
      if (request.url().includes('login') || request.url().includes('auth')) {
        requests.push(request.url());
      }
    });

    await loginPage.login(TestUsers.validUser.username, TestUsers.validUser.password);

    requests.forEach(url => {
      if (!url.includes('localhost')) {
        expect(url).toMatch(/^https:/);
      }
    });
  });

  test('should implement rate limiting after multiple failed attempts', async ({ loginPage }) => {
    const maxAttempts = 5;

    for (let i = 0; i < maxAttempts; i++) {
      await loginPage.login(TestUsers.invalidUser.username, TestUsers.invalidUser.password);
      await loginPage.wait(500);
    }

    await test.step('Verify rate limiting is triggered', async () => {
      expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
      const errorMessage = await loginPage.getErrorMessage();
      // Error message should indicate rate limiting or account lockout
      expect(errorMessage.toLowerCase()).toMatch(/rate limit|too many|locked|wait/);
    });
  });
});
