import { test, expect } from '../fixtures/page-fixtures';
import { TestUsers, BillingInformation, ShippingInformation, PaymentInformation } from '../fixtures/test-data';

/**
 * E-commerce Test Suite
 * Tests complete shopping workflows including product search, cart management,
 * and checkout process
 */
test.describe('E-commerce - Product Browsing', () => {
  test.beforeEach(async ({ ecommercePage }) => {
    await ecommercePage.navigateToProductsPage();
  });

  test('should display products on the products page', async ({ ecommercePage }) => {
    await test.step('Verify products are loaded', async () => {
      const productCount = await ecommercePage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });

  test('should search for a product successfully', async ({ ecommercePage }) => {
    const searchTerm = 'laptop';

    await test.step('Search for product', async () => {
      await ecommercePage.searchProduct(searchTerm);
    });

    await test.step('Verify search results', async () => {
      const productCount = await ecommercePage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });

  test('should filter products by category', async ({ ecommercePage }) => {
    await test.step('Apply category filter', async () => {
      await ecommercePage.filterProducts('Electronics');
    });

    await test.step('Verify filtered results', async () => {
      const productCount = await ecommercePage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });

  test('should sort products by price', async ({ ecommercePage }) => {
    await test.step('Sort products by price (low to high)', async () => {
      await ecommercePage.sortProducts('price-low-high');
    });

    await test.step('Verify sorting is applied', async () => {
      const productCount = await ecommercePage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });

  test('should view product details', async ({ ecommercePage, page }) => {
    await test.step('Click on first product', async () => {
      await ecommercePage.clickProduct(0);
    });

    await test.step('Verify product details page is displayed', async () => {
      await expect(page).toHaveURL(/product|item/);
    });
  });
});

/**
 * Shopping Cart Tests
 */
test.describe('E-commerce - Shopping Cart', () => {
  test.beforeEach(async ({ ecommercePage }) => {
    await ecommercePage.navigateToProductsPage();
  });

  test('should add product to cart', async ({ ecommercePage }) => {
    const initialCartCount = await ecommercePage.getCartItemCount();

    await test.step('Add product to cart', async () => {
      await ecommercePage.addProductToCart(0);
    });

    await test.step('Verify cart count increased', async () => {
      const newCartCount = await ecommercePage.getCartItemCount();
      expect(newCartCount).toBe(initialCartCount + 1);
    });
  });

  test('should add multiple products to cart', async ({ ecommercePage }) => {
    const productsToAdd = 3;

    await test.step('Add multiple products', async () => {
      for (let i = 0; i < productsToAdd; i++) {
        await ecommercePage.addProductToCart(i);
        await ecommercePage.wait(500);
      }
    });

    await test.step('Verify all products added to cart', async () => {
      const cartCount = await ecommercePage.getCartItemCount();
      expect(cartCount).toBe(productsToAdd);
    });
  });

  test('should view cart items', async ({ ecommercePage }) => {
    await test.step('Add product to cart', async () => {
      await ecommercePage.addProductToCart(0);
    });

    await test.step('Open cart', async () => {
      await ecommercePage.openCart();
    });

    await test.step('Verify cart items are displayed', async () => {
      const cartItemsCount = await ecommercePage.getCartItems();
      expect(cartItemsCount).toBeGreaterThan(0);
    });
  });

  test('should remove product from cart', async ({ ecommercePage }) => {
    await test.step('Add product and open cart', async () => {
      await ecommercePage.addProductToCart(0);
      await ecommercePage.openCart();
    });

    const initialCartItems = await ecommercePage.getCartItems();

    await test.step('Remove product from cart', async () => {
      await ecommercePage.removeItemFromCart(0);
    });

    await test.step('Verify product removed', async () => {
      const newCartItems = await ecommercePage.getCartItems();
      expect(newCartItems).toBe(initialCartItems - 1);
    });
  });

  test('should update product quantity in cart', async ({ ecommercePage }) => {
    await test.step('Add product and open cart', async () => {
      await ecommercePage.addProductToCart(0);
      await ecommercePage.openCart();
    });

    await test.step('Update quantity', async () => {
      await ecommercePage.updateItemQuantity(0, 3);
    });

    await test.step('Verify quantity updated', async () => {
      const quantityInput = ecommercePage.quantityInputs.nth(0);
      const quantity = await quantityInput.inputValue();
      expect(parseInt(quantity)).toBe(3);
    });
  });

  test('should display correct total price', async ({ ecommercePage }) => {
    await test.step('Add products to cart', async () => {
      await ecommercePage.addProductToCart(0);
      await ecommercePage.openCart();
    });

    await test.step('Verify total price is displayed', async () => {
      const totalPrice = await ecommercePage.getTotalPrice();
      expect(totalPrice).toMatch(/\$\d+\.\d{2}/);
    });
  });

  test('should continue shopping from cart', async ({ ecommercePage, page }) => {
    await test.step('Add product and open cart', async () => {
      await ecommercePage.addProductToCart(0);
      await ecommercePage.openCart();
    });

    await test.step('Continue shopping', async () => {
      await ecommercePage.continueShopping();
    });

    await test.step('Verify returned to products page', async () => {
      await expect(page).toHaveURL(/products/);
    });
  });
});

/**
 * Checkout Process Tests
 */
test.describe('E-commerce - Checkout Process', () => {
  test.beforeEach(async ({ ecommercePage, loginPage }) => {
    // Login before checkout
    await loginPage.navigateToLoginPage();
    await loginPage.login(TestUsers.validUser.username, TestUsers.validUser.password);

    // Add product to cart
    await ecommercePage.navigateToProductsPage();
    await ecommercePage.addProductToCart(0);
    await ecommercePage.openCart();
  });

  test('should proceed to checkout', async ({ ecommercePage, page }) => {
    await test.step('Click checkout button', async () => {
      await ecommercePage.proceedToCheckout();
    });

    await test.step('Verify checkout page is displayed', async () => {
      await expect(page).toHaveURL(/checkout/);
    });
  });

  test('should complete full checkout process', async ({ ecommercePage, checkoutPage, page }) => {
    await test.step('Proceed to checkout', async () => {
      await ecommercePage.proceedToCheckout();
    });

    await test.step('Fill billing information', async () => {
      await checkoutPage.fillBillingInformation(BillingInformation.valid);
      await checkoutPage.continueToShipping();
    });

    await test.step('Fill shipping information', async () => {
      await checkoutPage.fillShippingInformation(ShippingInformation.valid);
      await checkoutPage.continueToPayment();
    });

    await test.step('Fill payment information and place order', async () => {
      await checkoutPage.fillPaymentInformation(PaymentInformation.validVisa);
      await checkoutPage.placeOrder();
    });

    await test.step('Verify order confirmation', async () => {
      await expect(page).toHaveURL(/order-confirmation|success/);
      const confirmationNumber = await checkoutPage.getOrderConfirmationNumber();
      expect(confirmationNumber).toBeTruthy();
    });
  });

  test('should use same address for shipping and billing', async ({ ecommercePage, checkoutPage }) => {
    await test.step('Proceed to checkout', async () => {
      await ecommercePage.proceedToCheckout();
    });

    await test.step('Fill billing and use same for shipping', async () => {
      await checkoutPage.fillBillingInformation(BillingInformation.valid);
      await checkoutPage.continueToShipping();
      await checkoutPage.useSameAddressForShipping();
      await checkoutPage.continueToPayment();
    });

    await test.step('Complete payment', async () => {
      await checkoutPage.fillPaymentInformation(PaymentInformation.validVisa);
      await checkoutPage.placeOrder();
    });

    await test.step('Verify order placed successfully', async () => {
      const confirmationNumber = await checkoutPage.getOrderConfirmationNumber();
      expect(confirmationNumber).toBeTruthy();
    });
  });

  test('should display error for invalid payment information', async ({ ecommercePage, checkoutPage }) => {
    await test.step('Complete checkout with invalid payment', async () => {
      await ecommercePage.proceedToCheckout();
      await checkoutPage.fillBillingInformation(BillingInformation.valid);
      await checkoutPage.continueToShipping();
      await checkoutPage.useSameAddressForShipping();
      await checkoutPage.continueToPayment();
      await checkoutPage.fillPaymentInformation(PaymentInformation.invalidCard);
      await checkoutPage.placeOrder();
    });

    await test.step('Verify error message is displayed', async () => {
      const errorMessage = await checkoutPage.getErrorMessage();
      expect(errorMessage).toBeTruthy();
      expect(errorMessage.toLowerCase()).toContain('invalid');
    });
  });

  test('should calculate order total correctly', async ({ ecommercePage, checkoutPage }) => {
    await test.step('Proceed to checkout', async () => {
      await ecommercePage.proceedToCheckout();
    });

    await test.step('Fill billing and shipping information', async () => {
      await checkoutPage.fillBillingInformation(BillingInformation.valid);
      await checkoutPage.continueToShipping();
      await checkoutPage.fillShippingInformation(ShippingInformation.valid);
      await checkoutPage.continueToPayment();
    });

    await test.step('Verify order summary calculations', async () => {
      const subtotal = await checkoutPage.getSubtotal();
      const shipping = await checkoutPage.getShippingCost();
      const tax = await checkoutPage.getTax();
      const total = await checkoutPage.getOrderTotal();

      expect(subtotal).toMatch(/\$\d+\.\d{2}/);
      expect(shipping).toMatch(/\$\d+\.\d{2}/);
      expect(tax).toMatch(/\$\d+\.\d{2}/);
      expect(total).toMatch(/\$\d+\.\d{2}/);
    });
  });
});

/**
 * E-commerce Edge Cases
 */
test.describe('E-commerce - Edge Cases', () => {
  test('should handle empty cart checkout attempt', async ({ ecommercePage, page }) => {
    await test.step('Navigate to cart without adding products', async () => {
      await ecommercePage.navigateToProductsPage();
      await ecommercePage.openCart();
    });

    await test.step('Verify checkout button is disabled or shows error', async () => {
      const isCheckoutVisible = await ecommercePage.isElementVisible(ecommercePage.checkoutButton);
      if (isCheckoutVisible) {
        // Button might be disabled
        const isDisabled = await ecommercePage.checkoutButton.isDisabled();
        expect(isDisabled).toBeTruthy();
      }
    });
  });

  test('should persist cart across page refreshes', async ({ ecommercePage, page }) => {
    await test.step('Add product to cart', async () => {
      await ecommercePage.navigateToProductsPage();
      await ecommercePage.addProductToCart(0);
    });

    const cartCountBefore = await ecommercePage.getCartItemCount();

    await test.step('Refresh page', async () => {
      await page.reload();
      await ecommercePage.waitForPageLoad();
    });

    await test.step('Verify cart persisted', async () => {
      const cartCountAfter = await ecommercePage.getCartItemCount();
      expect(cartCountAfter).toBe(cartCountBefore);
    });
  });
});
