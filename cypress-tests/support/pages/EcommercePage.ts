/**
 * EcommercePage - Cypress Page Object for E-commerce
 * Handles product browsing and cart operations
 */
export class EcommercePage {
  // Selectors
  private selectors = {
    searchInput: '[data-testid="search-input"], #search, input[name="search"]',
    searchButton: '[data-testid="search-button"], button:contains("Search")',
    productCards: '[data-testid="product-card"], .product-card, .product-item',
    addToCartButtons: '[data-testid="add-to-cart"], button:contains("Add to Cart")',
    cartIcon: '[data-testid="cart-icon"], .cart-icon, #cart',
    cartItemCount: '[data-testid="cart-count"], .cart-count',
    cartItems: '[data-testid="cart-item"], .cart-item',
    checkoutButton: '[data-testid="checkout-button"], button:contains("Checkout")',
    removeItemButtons: '[data-testid="remove-item"], button:contains("Remove")',
    quantityInputs: '[data-testid="quantity"], input[name="quantity"]',
    totalPrice: '[data-testid="total-price"], .total-price',
    continueShoppingButton: 'button:contains("Continue Shopping")',
    filterDropdown: '[data-testid="filter-dropdown"], select[name="filter"]',
    sortDropdown: '[data-testid="sort-dropdown"], select[name="sort"]',
    productTitles: '[data-testid="product-title"], .product-title',
    productPrices: '[data-testid="product-price"], .product-price',
  };

  /**
   * Visit products page
   */
  visit(): void {
    cy.visit('/products');
    cy.url().should('include', '/products');
  }

  /**
   * Search for product
   */
  searchProduct(productName: string): void {
    cy.get(this.selectors.searchInput).clear().type(productName);
    cy.get(this.selectors.searchButton).click();
    cy.wait(500);
  }

  /**
   * Add product to cart by index
   */
  addProductToCart(index: number = 0): void {
    cy.get(this.selectors.addToCartButtons).eq(index).click();
    cy.wait(500);
  }

  /**
   * Add product to cart by name
   */
  addProductByName(productName: string): void {
    cy.get(this.selectors.productCards)
      .contains(productName)
      .parents(this.selectors.productCards)
      .find('button:contains("Add to Cart")')
      .click();
    cy.wait(500);
  }

  /**
   * Get cart item count
   */
  getCartItemCount(): Cypress.Chainable<number> {
    return cy.get(this.selectors.cartItemCount).invoke('text').then((text) => {
      return parseInt(text) || 0;
    });
  }

  /**
   * Open cart
   */
  openCart(): void {
    cy.get(this.selectors.cartIcon).click();
    cy.wait(500);
  }

  /**
   * Get number of cart items
   */
  getCartItemsCount(): Cypress.Chainable<number> {
    return cy.get(this.selectors.cartItems).its('length');
  }

  /**
   * Remove item from cart by index
   */
  removeItemFromCart(index: number = 0): void {
    cy.get(this.selectors.removeItemButtons).eq(index).click();
    cy.wait(500);
  }

  /**
   * Update item quantity
   */
  updateItemQuantity(index: number, quantity: number): void {
    cy.get(this.selectors.quantityInputs)
      .eq(index)
      .clear()
      .type(quantity.toString());
    cy.wait(500);
  }

  /**
   * Get total price
   */
  getTotalPrice(): Cypress.Chainable<string> {
    return cy.get(this.selectors.totalPrice).invoke('text');
  }

  /**
   * Proceed to checkout
   */
  proceedToCheckout(): void {
    cy.get(this.selectors.checkoutButton).click();
    cy.url().should('include', '/checkout');
  }

  /**
   * Continue shopping
   */
  continueShopping(): void {
    cy.get(this.selectors.continueShoppingButton).click();
    cy.url().should('include', '/products');
  }

  /**
   * Filter products
   */
  filterProducts(filterOption: string): void {
    cy.get(this.selectors.filterDropdown).select(filterOption);
    cy.wait(500);
  }

  /**
   * Sort products
   */
  sortProducts(sortOption: string): void {
    cy.get(this.selectors.sortDropdown).select(sortOption);
    cy.wait(500);
  }

  /**
   * Get product count
   */
  getProductCount(): Cypress.Chainable<number> {
    return cy.get(this.selectors.productCards).its('length');
  }

  /**
   * Click on product by index
   */
  clickProduct(index: number): void {
    cy.get(this.selectors.productCards).eq(index).click();
  }

  /**
   * Verify product exists
   */
  verifyProductExists(productName: string): void {
    cy.get(this.selectors.productCards).should('contain.text', productName);
  }

  /**
   * Verify cart count
   */
  verifyCartCount(expectedCount: number): void {
    cy.get(this.selectors.cartItemCount).should('have.text', expectedCount.toString());
  }

  /**
   * Verify cart is empty
   */
  verifyCartIsEmpty(): void {
    cy.get(this.selectors.cartItems).should('have.length', 0);
  }
}
