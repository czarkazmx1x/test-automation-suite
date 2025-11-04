const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

/**
 * EcommercePage - Selenium Page Object for E-commerce
 * Handles product browsing and cart operations
 */
class EcommercePage extends BasePage {
  constructor(driver) {
    super(driver);

    // Locators
    this.locators = {
      searchInput: By.css('[data-testid="search-input"], #search, input[name="search"]'),
      searchButton: By.css('[data-testid="search-button"], button:contains("Search")'),
      productCards: By.css('[data-testid="product-card"], .product-card, .product-item'),
      addToCartButtons: By.css('[data-testid="add-to-cart"], button:contains("Add to Cart")'),
      cartIcon: By.css('[data-testid="cart-icon"], .cart-icon, #cart'),
      cartItemCount: By.css('[data-testid="cart-count"], .cart-count'),
      cartItems: By.css('[data-testid="cart-item"], .cart-item'),
      checkoutButton: By.css('[data-testid="checkout-button"], button:contains("Checkout")'),
      removeItemButtons: By.css('[data-testid="remove-item"], button:contains("Remove")'),
      quantityInputs: By.css('[data-testid="quantity"], input[name="quantity"]'),
      totalPrice: By.css('[data-testid="total-price"], .total-price'),
      continueShoppingButton: By.css('button:contains("Continue Shopping")'),
      filterDropdown: By.css('[data-testid="filter-dropdown"], select[name="filter"]'),
      sortDropdown: By.css('[data-testid="sort-dropdown"], select[name="sort"]'),
      productTitles: By.css('[data-testid="product-title"], .product-title'),
      productPrices: By.css('[data-testid="product-price"], .product-price'),
    };
  }

  /**
   * Navigate to products page
   */
  async navigateToProductsPage() {
    await this.goto('/products');
    await this.waitForUrlContains('/products');
  }

  /**
   * Search for product
   */
  async searchProduct(productName) {
    await this.type(this.locators.searchInput, productName);
    await this.click(this.locators.searchButton);
    await this.wait(500);
  }

  /**
   * Add product to cart by index
   */
  async addProductToCart(index = 0) {
    const addToCartButtons = await this.findElements(this.locators.addToCartButtons);
    if (addToCartButtons.length > index) {
      await addToCartButtons[index].click();
      await this.wait(500);
    }
  }

  /**
   * Get cart item count
   */
  async getCartItemCount() {
    const countText = await this.getText(this.locators.cartItemCount);
    return parseInt(countText) || 0;
  }

  /**
   * Open cart
   */
  async openCart() {
    await this.click(this.locators.cartIcon);
    await this.wait(500);
  }

  /**
   * Get number of cart items
   */
  async getCartItems() {
    return await this.getElementCount(this.locators.cartItems);
  }

  /**
   * Remove item from cart by index
   */
  async removeItemFromCart(index = 0) {
    const removeButtons = await this.findElements(this.locators.removeItemButtons);
    if (removeButtons.length > index) {
      await removeButtons[index].click();
      await this.wait(500);
    }
  }

  /**
   * Update item quantity
   */
  async updateItemQuantity(index, quantity) {
    const quantityInputs = await this.findElements(this.locators.quantityInputs);
    if (quantityInputs.length > index) {
      await quantityInputs[index].clear();
      await quantityInputs[index].sendKeys(quantity.toString());
      await this.wait(500);
    }
  }

  /**
   * Get total price
   */
  async getTotalPrice() {
    return await this.getText(this.locators.totalPrice);
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout() {
    await this.click(this.locators.checkoutButton);
    await this.waitForUrlContains('/checkout');
  }

  /**
   * Continue shopping
   */
  async continueShopping() {
    await this.click(this.locators.continueShoppingButton);
    await this.waitForUrlContains('/products');
  }

  /**
   * Filter products
   */
  async filterProducts(filterOption) {
    await this.selectByVisibleText(this.locators.filterDropdown, filterOption);
    await this.wait(500);
  }

  /**
   * Sort products
   */
  async sortProducts(sortOption) {
    await this.selectByValue(this.locators.sortDropdown, sortOption);
    await this.wait(500);
  }

  /**
   * Get product count
   */
  async getProductCount() {
    return await this.getElementCount(this.locators.productCards);
  }

  /**
   * Click on product by index
   */
  async clickProduct(index) {
    const products = await this.findElements(this.locators.productCards);
    if (products.length > index) {
      await products[index].click();
    }
  }

  /**
   * Verify product exists
   */
  async verifyProductExists(productName) {
    const products = await this.findElements(this.locators.productCards);
    for (let product of products) {
      const text = await product.getText();
      if (text.includes(productName)) {
        return true;
      }
    }
    return false;
  }

  /**
   * Verify cart is empty
   */
  async isCartEmpty() {
    const itemCount = await this.getCartItems();
    return itemCount === 0;
  }
}

module.exports = EcommercePage;
