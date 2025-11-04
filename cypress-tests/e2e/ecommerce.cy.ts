import { EcommercePage } from '../support/pages/EcommercePage';
import { LoginPage } from '../support/pages/LoginPage';

/**
 * E-commerce Test Suite - Cypress
 * Tests product browsing, cart, and checkout
 */

describe('E-commerce - Product Browsing', () => {
  const ecommercePage = new EcommercePage();

  beforeEach(() => {
    ecommercePage.visit();
  });

  it('should display products on the products page', () => {
    ecommercePage.getProductCount().should('be.greaterThan', 0);
  });

  it('should search for a product successfully', () => {
    ecommercePage.searchProduct('laptop');
    ecommercePage.getProductCount().should('be.greaterThan', 0);
  });

  it('should filter products by category', () => {
    ecommercePage.filterProducts('Electronics');
    ecommercePage.getProductCount().should('be.greaterThan', 0);
  });

  it('should sort products by price', () => {
    ecommercePage.sortProducts('price-low-high');
    ecommercePage.getProductCount().should('be.greaterThan', 0);
  });

  it('should view product details', () => {
    ecommercePage.clickProduct(0);
    cy.url().should('match', /product|item/);
  });

  it('should verify specific product exists', () => {
    ecommercePage.verifyProductExists('Laptop');
  });
});

describe('E-commerce - Shopping Cart', () => {
  const ecommercePage = new EcommercePage();

  beforeEach(() => {
    cy.clearSession();
    ecommercePage.visit();
  });

  it('should add product to cart', () => {
    ecommercePage.getCartItemCount().then((initialCount) => {
      ecommercePage.addProductToCart(0);
      ecommercePage.getCartItemCount().should('eq', initialCount + 1);
    });
  });

  it('should add multiple products to cart', () => {
    const productsToAdd = 3;

    for (let i = 0; i < productsToAdd; i++) {
      ecommercePage.addProductToCart(i);
    }

    ecommercePage.getCartItemCount().should('eq', productsToAdd);
  });

  it('should view cart items', () => {
    ecommercePage.addProductToCart(0);
    ecommercePage.openCart();
    ecommercePage.getCartItemsCount().should('be.greaterThan', 0);
  });

  it('should remove product from cart', () => {
    ecommercePage.addProductToCart(0);
    ecommercePage.openCart();

    ecommercePage.getCartItemsCount().then((initialCount) => {
      ecommercePage.removeItemFromCart(0);
      ecommercePage.getCartItemsCount().should('eq', initialCount - 1);
    });
  });

  it('should update product quantity in cart', () => {
    ecommercePage.addProductToCart(0);
    ecommercePage.openCart();
    ecommercePage.updateItemQuantity(0, 3);

    cy.get('[data-testid="quantity"], input[name="quantity"]')
      .first()
      .should('have.value', '3');
  });

  it('should display correct total price', () => {
    ecommercePage.addProductToCart(0);
    ecommercePage.openCart();
    ecommercePage.getTotalPrice().should('match', /\$\d+\.\d{2}/);
  });

  it('should continue shopping from cart', () => {
    ecommercePage.addProductToCart(0);
    ecommercePage.openCart();
    ecommercePage.continueShopping();
  });

  it('should add product by name', () => {
    ecommercePage.getCartItemCount().then((initialCount) => {
      ecommercePage.addProductByName('Laptop');
      ecommercePage.getCartItemCount().should('eq', initialCount + 1);
    });
  });
});

describe('E-commerce - Checkout Process', () => {
  const ecommercePage = new EcommercePage();
  const loginPage = new LoginPage();

  beforeEach(() => {
    // Login before checkout
    cy.loginViaAPI('testuser@example.com', 'SecurePass123!');
    ecommercePage.visit();
    ecommercePage.addProductToCart(0);
    ecommercePage.openCart();
  });

  it('should proceed to checkout', () => {
    ecommercePage.proceedToCheckout();
  });

  it('should complete full checkout process', () => {
    ecommercePage.proceedToCheckout();

    // Fill billing information
    cy.fillForm({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1-555-123-4567',
      address: '123 Main Street',
      city: 'New York',
      zipCode: '10001',
    });

    cy.selectOption('[name="state"]', 'NY');
    cy.selectOption('[name="country"]', 'USA');
    cy.clickByText('Continue to Shipping');

    // Use same address for shipping
    cy.get('#sameAsBilling, [data-testid="same-as-billing"]').check();
    cy.clickByText('Continue to Payment');

    // Fill payment information
    cy.fillForm({
      cardNumber: '4111111111111111',
      cardName: 'John Doe',
      expiryDate: '12/25',
      cvv: '123',
    });

    cy.clickByText('Place Order');

    // Verify order confirmation
    cy.url().should('match', /order-confirmation|success/);
    cy.get('[data-testid="order-number"], .order-number').should('be.visible');
  });

  it('should display order summary correctly', () => {
    ecommercePage.proceedToCheckout();

    cy.get('[data-testid="subtotal"], .subtotal').should('be.visible');
    cy.get('[data-testid="shipping-cost"], .shipping-cost').should('be.visible');
    cy.get('[data-testid="tax"], .tax').should('be.visible');
    cy.get('[data-testid="order-total"], .order-total').should('be.visible');
  });
});

describe('E-commerce - Edge Cases', () => {
  const ecommercePage = new EcommercePage();

  it('should handle empty cart checkout attempt', () => {
    ecommercePage.visit();
    ecommercePage.openCart();

    // Verify checkout button is disabled or not visible
    cy.get('[data-testid="checkout-button"], button:contains("Checkout")').then(($btn) => {
      if ($btn.length > 0) {
        expect($btn).to.be.disabled;
      }
    });
  });

  it('should persist cart across page refreshes', () => {
    ecommercePage.visit();
    ecommercePage.addProductToCart(0);

    ecommercePage.getCartItemCount().then((countBefore) => {
      cy.reload();
      ecommercePage.getCartItemCount().should('eq', countBefore);
    });
  });

  it('should verify cart is empty initially', () => {
    cy.clearSession();
    ecommercePage.visit();
    ecommercePage.openCart();
    ecommercePage.verifyCartIsEmpty();
  });
});

describe('E-commerce - Using Custom Commands', () => {
  beforeEach(() => {
    cy.navigateTo('/products');
  });

  it('should add to cart using custom command', () => {
    cy.addToCart(0);
    cy.shouldBeVisible('[data-testid="cart-count"], .cart-count');
  });

  it('should navigate using custom command', () => {
    cy.navigateTo('/cart');
    cy.verifyUrlContains('/cart');
  });

  it('should take screenshot using custom command', () => {
    cy.addToCart(0);
    cy.takeScreenshot('cart-with-item');
  });
});

describe('E-commerce - API Integration', () => {
  it('should intercept add to cart API call', () => {
    cy.intercept('POST', '**/api/cart/items').as('addToCart');

    const ecommercePage = new EcommercePage();
    ecommercePage.visit();
    ecommercePage.addProductToCart(0);

    cy.wait('@addToCart').then((interception) => {
      expect(interception.response?.statusCode).to.eq(201);
      expect(interception.response?.body).to.have.property('items');
    });
  });

  it('should mock product list API', () => {
    cy.mockAPI('GET', '**/api/products', {
      fixture: 'products.json',
    });

    const ecommercePage = new EcommercePage();
    ecommercePage.visit();
    ecommercePage.getProductCount().should('be.greaterThan', 0);
  });

  it('should handle API errors gracefully', () => {
    cy.intercept('POST', '**/api/cart/items', {
      statusCode: 500,
      body: { error: 'Internal server error' },
    });

    const ecommercePage = new EcommercePage();
    ecommercePage.visit();
    ecommercePage.addProductToCart(0);

    // Verify error message is displayed
    cy.get('[data-testid="error-message"], .error-message').should('be.visible');
  });
});
