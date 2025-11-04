import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * EcommercePage - Page Object for E-commerce functionality
 * Handles product browsing, cart, and checkout operations
 */
export class EcommercePage extends BasePage {
  // Locators
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productCards: Locator;
  readonly addToCartButtons: Locator;
  readonly cartIcon: Locator;
  readonly cartItemCount: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly removeItemButtons: Locator;
  readonly quantityInputs: Locator;
  readonly totalPrice: Locator;
  readonly continueShoppingButton: Locator;
  readonly filterDropdown: Locator;
  readonly sortDropdown: Locator;
  readonly productImages: Locator;
  readonly productTitles: Locator;
  readonly productPrices: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize locators
    this.searchInput = page.locator('[data-testid="search-input"], #search, input[name="search"]');
    this.searchButton = page.locator('[data-testid="search-button"], button:has-text("Search")');
    this.productCards = page.locator('[data-testid="product-card"], .product-card, .product-item');
    this.addToCartButtons = page.locator('[data-testid="add-to-cart"], button:has-text("Add to Cart")');
    this.cartIcon = page.locator('[data-testid="cart-icon"], .cart-icon, #cart');
    this.cartItemCount = page.locator('[data-testid="cart-count"], .cart-count');
    this.cartItems = page.locator('[data-testid="cart-item"], .cart-item');
    this.checkoutButton = page.locator('[data-testid="checkout-button"], button:has-text("Checkout")');
    this.removeItemButtons = page.locator('[data-testid="remove-item"], button:has-text("Remove")');
    this.quantityInputs = page.locator('[data-testid="quantity"], input[name="quantity"]');
    this.totalPrice = page.locator('[data-testid="total-price"], .total-price');
    this.continueShoppingButton = page.locator('button:has-text("Continue Shopping")');
    this.filterDropdown = page.locator('[data-testid="filter-dropdown"], select[name="filter"]');
    this.sortDropdown = page.locator('[data-testid="sort-dropdown"], select[name="sort"]');
    this.productImages = page.locator('[data-testid="product-image"], .product-image img');
    this.productTitles = page.locator('[data-testid="product-title"], .product-title');
    this.productPrices = page.locator('[data-testid="product-price"], .product-price');
  }

  /**
   * Navigate to products page
   */
  async navigateToProductsPage(): Promise<void> {
    await this.goto('/products');
    await this.waitForPageLoad();
  }

  /**
   * Search for a product
   */
  async searchProduct(productName: string): Promise<void> {
    await this.fillInput(this.searchInput, productName);
    await this.clickElement(this.searchButton);
    await this.waitForPageLoad();
  }

  /**
   * Add product to cart by index
   */
  async addProductToCart(index: number = 0): Promise<void> {
    await this.clickElement(this.addToCartButtons.nth(index));
    await this.wait(1000); // Wait for cart update animation
  }

  /**
   * Add product to cart by name
   */
  async addProductToCartByName(productName: string): Promise<void> {
    const productCard = this.page.locator(`[data-testid="product-card"]:has-text("${productName}")`);
    const addToCartBtn = productCard.locator('button:has-text("Add to Cart")');
    await this.clickElement(addToCartBtn);
    await this.wait(1000);
  }

  /**
   * Get cart item count
   */
  async getCartItemCount(): Promise<number> {
    const countText = await this.getElementText(this.cartItemCount);
    return parseInt(countText) || 0;
  }

  /**
   * Open cart
   */
  async openCart(): Promise<void> {
    await this.clickElement(this.cartIcon);
    await this.waitForPageLoad();
  }

  /**
   * Get cart items
   */
  async getCartItems(): Promise<number> {
    return await this.cartItems.count();
  }

  /**
   * Remove item from cart by index
   */
  async removeItemFromCart(index: number = 0): Promise<void> {
    await this.clickElement(this.removeItemButtons.nth(index));
    await this.wait(1000);
  }

  /**
   * Update item quantity
   */
  async updateItemQuantity(index: number, quantity: number): Promise<void> {
    const quantityInput = this.quantityInputs.nth(index);
    await this.fillInput(quantityInput, quantity.toString());
    await this.wait(1000); // Wait for price update
  }

  /**
   * Get total price
   */
  async getTotalPrice(): Promise<string> {
    return await this.getElementText(this.totalPrice);
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout(): Promise<void> {
    await this.clickElement(this.checkoutButton);
    await this.waitForPageLoad();
  }

  /**
   * Continue shopping
   */
  async continueShopping(): Promise<void> {
    await this.clickElement(this.continueShoppingButton);
    await this.waitForPageLoad();
  }

  /**
   * Filter products
   */
  async filterProducts(filterOption: string): Promise<void> {
    await this.selectDropdownOption(this.filterDropdown, filterOption);
    await this.waitForPageLoad();
  }

  /**
   * Sort products
   */
  async sortProducts(sortOption: string): Promise<void> {
    await this.selectDropdownOption(this.sortDropdown, sortOption);
    await this.waitForPageLoad();
  }

  /**
   * Get product count
   */
  async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }

  /**
   * Get product details by index
   */
  async getProductDetails(index: number): Promise<{ title: string; price: string }> {
    const title = await this.productTitles.nth(index).textContent() || '';
    const price = await this.productPrices.nth(index).textContent() || '';
    return { title, price };
  }

  /**
   * Click on product by index
   */
  async clickProduct(index: number): Promise<void> {
    await this.clickElement(this.productCards.nth(index));
    await this.waitForPageLoad();
  }
}
