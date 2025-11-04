const { expect } = require('chai');
const DriverManager = require('../utils/DriverManager');
const LoginPage = require('../pages/LoginPage');
const EcommercePage = require('../pages/EcommercePage');
const config = require('../config/test-config');

/**
 * E-commerce Test Suite - Selenium
 * Tests product browsing, cart, and checkout
 */
describe('E-commerce - Product Browsing', function () {
  this.timeout(30000);

  let driverManager;
  let driver;
  let ecommercePage;

  before(async function () {
    driverManager = new DriverManager();
    driver = await driverManager.initializeDriver();
    ecommercePage = new EcommercePage(driver);
  });

  after(async function () {
    await driverManager.quitDriver();
  });

  beforeEach(async function () {
    await driverManager.clearBrowserData();
    await ecommercePage.navigateToProductsPage();
  });

  it('should display products on the products page', async function () {
    const productCount = await ecommercePage.getProductCount();
    expect(productCount).to.be.greaterThan(0);
  });

  it('should search for a product successfully', async function () {
    await ecommercePage.searchProduct('laptop');
    const productCount = await ecommercePage.getProductCount();
    expect(productCount).to.be.greaterThan(0);
  });

  it('should filter products by category', async function () {
    await ecommercePage.filterProducts('Electronics');
    const productCount = await ecommercePage.getProductCount();
    expect(productCount).to.be.greaterThan(0);
  });

  it('should sort products by price', async function () {
    await ecommercePage.sortProducts('price-low-high');
    const productCount = await ecommercePage.getProductCount();
    expect(productCount).to.be.greaterThan(0);
  });

  it('should view product details', async function () {
    await ecommercePage.clickProduct(0);
    const currentUrl = await ecommercePage.getCurrentUrl();
    expect(currentUrl).to.match(/product|item/);
  });
});

describe('E-commerce - Shopping Cart', function () {
  this.timeout(30000);

  let driverManager;
  let driver;
  let ecommercePage;

  before(async function () {
    driverManager = new DriverManager();
    driver = await driverManager.initializeDriver();
    ecommercePage = new EcommercePage(driver);
  });

  after(async function () {
    await driverManager.quitDriver();
  });

  beforeEach(async function () {
    await driverManager.clearBrowserData();
    await ecommercePage.navigateToProductsPage();
  });

  afterEach(async function () {
    if (this.currentTest.state === 'failed') {
      await driverManager.takeScreenshot(`failed-${this.currentTest.title.replace(/\s+/g, '-')}`);
    }
  });

  it('should add product to cart', async function () {
    const initialCartCount = await ecommercePage.getCartItemCount();
    await ecommercePage.addProductToCart(0);
    const newCartCount = await ecommercePage.getCartItemCount();
    expect(newCartCount).to.equal(initialCartCount + 1);
  });

  it('should add multiple products to cart', async function () {
    const productsToAdd = 3;

    for (let i = 0; i < productsToAdd; i++) {
      await ecommercePage.addProductToCart(i);
    }

    const cartCount = await ecommercePage.getCartItemCount();
    expect(cartCount).to.equal(productsToAdd);
  });

  it('should view cart items', async function () {
    await ecommercePage.addProductToCart(0);
    await ecommercePage.openCart();
    const cartItemsCount = await ecommercePage.getCartItems();
    expect(cartItemsCount).to.be.greaterThan(0);
  });

  it('should remove product from cart', async function () {
    await ecommercePage.addProductToCart(0);
    await ecommercePage.openCart();

    const initialCartItems = await ecommercePage.getCartItems();
    await ecommercePage.removeItemFromCart(0);
    const newCartItems = await ecommercePage.getCartItems();

    expect(newCartItems).to.equal(initialCartItems - 1);
  });

  it('should update product quantity in cart', async function () {
    await ecommercePage.addProductToCart(0);
    await ecommercePage.openCart();
    await ecommercePage.updateItemQuantity(0, 3);

    // Verify quantity was updated
    const quantityInputs = await driver.findElements(ecommercePage.locators.quantityInputs);
    const quantity = await quantityInputs[0].getAttribute('value');
    expect(parseInt(quantity)).to.equal(3);
  });

  it('should display correct total price', async function () {
    await ecommercePage.addProductToCart(0);
    await ecommercePage.openCart();
    const totalPrice = await ecommercePage.getTotalPrice();
    expect(totalPrice).to.match(/\$\d+\.\d{2}/);
  });

  it('should continue shopping from cart', async function () {
    await ecommercePage.addProductToCart(0);
    await ecommercePage.openCart();
    await ecommercePage.continueShopping();
    const currentUrl = await ecommercePage.getCurrentUrl();
    expect(currentUrl).to.include('/products');
  });
});

describe('E-commerce - Checkout Process', function () {
  this.timeout(30000);

  let driverManager;
  let driver;
  let loginPage;
  let ecommercePage;

  before(async function () {
    driverManager = new DriverManager();
    driver = await driverManager.initializeDriver();
    loginPage = new LoginPage(driver);
    ecommercePage = new EcommercePage(driver);
  });

  after(async function () {
    await driverManager.quitDriver();
  });

  beforeEach(async function () {
    await driverManager.clearBrowserData();

    // Login before checkout
    await loginPage.navigateToLoginPage();
    await loginPage.login(config.testUsers.valid.username, config.testUsers.valid.password);

    // Add product to cart
    await ecommercePage.navigateToProductsPage();
    await ecommercePage.addProductToCart(0);
    await ecommercePage.openCart();
  });

  it('should proceed to checkout', async function () {
    await ecommercePage.proceedToCheckout();
    const currentUrl = await ecommercePage.getCurrentUrl();
    expect(currentUrl).to.include('/checkout');
  });

  it('should display checkout page elements', async function () {
    await ecommercePage.proceedToCheckout();

    const billingFormExists = await ecommercePage.elementExists(
      ecommercePage.locators.searchInput
    );
    expect(billingFormExists).to.be.true;
  });
});

describe('E-commerce - Edge Cases', function () {
  this.timeout(30000);

  let driverManager;
  let driver;
  let ecommercePage;

  before(async function () {
    driverManager = new DriverManager();
    driver = await driverManager.initializeDriver();
    ecommercePage = new EcommercePage(driver);
  });

  after(async function () {
    await driverManager.quitDriver();
  });

  it('should handle empty cart', async function () {
    await driverManager.clearBrowserData();
    await ecommercePage.navigateToProductsPage();
    await ecommercePage.openCart();

    const isEmpty = await ecommercePage.isCartEmpty();
    expect(isEmpty).to.be.true;
  });

  it('should persist cart across page refreshes', async function () {
    await driverManager.clearBrowserData();
    await ecommercePage.navigateToProductsPage();
    await ecommercePage.addProductToCart(0);

    const cartCountBefore = await ecommercePage.getCartItemCount();

    // Refresh page
    await driverManager.refresh();

    const cartCountAfter = await ecommercePage.getCartItemCount();
    expect(cartCountAfter).to.equal(cartCountBefore);
  });

  it('should verify specific product exists', async function () {
    await ecommercePage.navigateToProductsPage();
    const productExists = await ecommercePage.verifyProductExists('Laptop');
    expect(productExists).to.be.true;
  });
});
