const { expect } = require('chai');
const DriverManager = require('../utils/DriverManager');
const LoginPage = require('../pages/LoginPage');
const config = require('../config/test-config');

/**
 * Login Test Suite - Selenium
 * Tests authentication functionality
 */
describe('Login Functionality', function () {
  this.timeout(30000);

  let driverManager;
  let driver;
  let loginPage;

  before(async function () {
    driverManager = new DriverManager();
    driver = await driverManager.initializeDriver();
    loginPage = new LoginPage(driver);
  });

  after(async function () {
    await driverManager.quitDriver();
  });

  beforeEach(async function () {
    await driverManager.clearBrowserData();
    await loginPage.navigateToLoginPage();
  });

  afterEach(async function () {
    if (this.currentTest.state === 'failed') {
      await driverManager.takeScreenshot(`failed-${this.currentTest.title.replace(/\s+/g, '-')}`);
    }
  });

  it('should login successfully with valid credentials', async function () {
    await loginPage.login(config.testUsers.valid.username, config.testUsers.valid.password);
    const isSuccess = await loginPage.verifyLoginSuccess();
    expect(isSuccess).to.be.true;
  });

  it('should display error message with invalid credentials', async function () {
    await loginPage.login(config.testUsers.invalid.username, config.testUsers.invalid.password);
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).to.be.true;

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage.toLowerCase()).to.include('invalid');
  });

  it('should display error when username is empty', async function () {
    await loginPage.enterPassword(config.testUsers.valid.password);
    await loginPage.clickLogin();
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).to.be.true;
  });

  it('should display error when password is empty', async function () {
    await loginPage.enterUsername(config.testUsers.valid.username);
    await loginPage.clickLogin();
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).to.be.true;
  });

  it('should login with remember me option', async function () {
    await loginPage.loginWithRememberMe(
      config.testUsers.valid.username,
      config.testUsers.valid.password
    );
    const isSuccess = await loginPage.verifyLoginSuccess();
    expect(isSuccess).to.be.true;

    // Verify cookie is set
    const cookies = await driver.manage().getCookies();
    const rememberMeCookie = cookies.find(
      (cookie) => cookie.name.includes('remember') || cookie.name.includes('session')
    );
    expect(rememberMeCookie).to.exist;
  });

  it('should logout successfully', async function () {
    // First login
    await loginPage.login(config.testUsers.valid.username, config.testUsers.valid.password);
    let isLoggedIn = await loginPage.isLoggedIn();
    expect(isLoggedIn).to.be.true;

    // Then logout
    await loginPage.logout();
    await loginPage.verifyLogout();
  });

  it('should navigate to forgot password page', async function () {
    await loginPage.clickForgotPassword();
    const currentUrl = await loginPage.getCurrentUrl();
    expect(currentUrl).to.match(/forgot-password|reset-password/);
  });

  it('should navigate to sign up page', async function () {
    await loginPage.clickSignUp();
    const currentUrl = await loginPage.getCurrentUrl();
    expect(currentUrl).to.match(/signup|register/);
  });

  it('should clear form inputs', async function () {
    await loginPage.enterUsername(config.testUsers.valid.username);
    await loginPage.enterPassword(config.testUsers.valid.password);
    await loginPage.clearLoginForm();

    const usernameValue = await loginPage.getAttribute(
      loginPage.locators.usernameInput,
      'value'
    );
    const passwordValue = await loginPage.getAttribute(
      loginPage.locators.passwordInput,
      'value'
    );

    expect(usernameValue).to.equal('');
    expect(passwordValue).to.equal('');
  });

  it('should maintain session after page refresh', async function () {
    await loginPage.login(config.testUsers.valid.username, config.testUsers.valid.password);
    await loginPage.verifyLoginSuccess();

    // Refresh page
    await driverManager.refresh();

    // Verify session is maintained
    const currentUrl = await loginPage.getCurrentUrl();
    expect(currentUrl).to.not.include('/login');
  });
});

describe('Login Performance', function () {
  this.timeout(30000);

  let driverManager;
  let driver;
  let loginPage;

  before(async function () {
    driverManager = new DriverManager();
    driver = await driverManager.initializeDriver();
    loginPage = new LoginPage(driver);
  });

  after(async function () {
    await driverManager.quitDriver();
  });

  it('should complete login within acceptable time', async function () {
    await loginPage.navigateToLoginPage();

    const startTime = Date.now();
    await loginPage.login(config.testUsers.valid.username, config.testUsers.valid.password);
    await loginPage.verifyLoginSuccess();
    const endTime = Date.now();

    const loginDuration = endTime - startTime;
    expect(loginDuration).to.be.lessThan(5000); // Should complete within 5 seconds
  });
});

describe('Login Security', function () {
  this.timeout(30000);

  let driverManager;
  let driver;
  let loginPage;

  before(async function () {
    driverManager = new DriverManager();
    driver = await driverManager.initializeDriver();
    loginPage = new LoginPage(driver);
  });

  after(async function () {
    await driverManager.quitDriver();
  });

  beforeEach(async function () {
    await driverManager.clearBrowserData();
    await loginPage.navigateToLoginPage();
  });

  it('should not expose password in page source', async function () {
    await loginPage.enterPassword(config.testUsers.valid.password);
    const pageSource = await driver.getPageSource();
    expect(pageSource).to.not.include(config.testUsers.valid.password);
  });

  it('should implement rate limiting after multiple failed attempts', async function () {
    const maxAttempts = 5;

    for (let i = 0; i < maxAttempts; i++) {
      await loginPage.login(config.testUsers.invalid.username, config.testUsers.invalid.password);
      await loginPage.wait(500);
      await driverManager.clearBrowserData();
      await loginPage.navigateToLoginPage();
    }

    // Final attempt should show rate limiting
    await loginPage.login(config.testUsers.invalid.username, config.testUsers.invalid.password);
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage.toLowerCase()).to.match(/rate limit|too many|locked|wait/);
  });
});
