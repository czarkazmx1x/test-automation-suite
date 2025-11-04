import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * CheckoutPage - Page Object for Checkout functionality
 * Handles billing, shipping, and payment operations
 */
export class CheckoutPage extends BasePage {
  // Billing Information Locators
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateDropdown: Locator;
  readonly zipCodeInput: Locator;
  readonly countryDropdown: Locator;

  // Shipping Information Locators
  readonly sameAsShippingCheckbox: Locator;
  readonly shippingFirstNameInput: Locator;
  readonly shippingLastNameInput: Locator;
  readonly shippingAddressInput: Locator;
  readonly shippingCityInput: Locator;
  readonly shippingStateDropdown: Locator;
  readonly shippingZipCodeInput: Locator;

  // Payment Information Locators
  readonly cardNumberInput: Locator;
  readonly cardNameInput: Locator;
  readonly expiryDateInput: Locator;
  readonly cvvInput: Locator;

  // Order Summary Locators
  readonly orderSummary: Locator;
  readonly subtotal: Locator;
  readonly shippingCost: Locator;
  readonly tax: Locator;
  readonly orderTotal: Locator;
  readonly orderItems: Locator;

  // Action Buttons
  readonly continueToShippingButton: Locator;
  readonly continueToPaymentButton: Locator;
  readonly placeOrderButton: Locator;
  readonly backToCartButton: Locator;

  // Success/Error Messages
  readonly successMessage: Locator;
  readonly errorMessage: Locator;
  readonly orderConfirmationNumber: Locator;

  constructor(page: Page) {
    super(page);

    // Billing Information
    this.firstNameInput = page.locator('[data-testid="billing-first-name"], #firstName, [name="firstName"]');
    this.lastNameInput = page.locator('[data-testid="billing-last-name"], #lastName, [name="lastName"]');
    this.emailInput = page.locator('[data-testid="billing-email"], #email, [name="email"]');
    this.phoneInput = page.locator('[data-testid="billing-phone"], #phone, [name="phone"]');
    this.addressInput = page.locator('[data-testid="billing-address"], #address, [name="address"]');
    this.cityInput = page.locator('[data-testid="billing-city"], #city, [name="city"]');
    this.stateDropdown = page.locator('[data-testid="billing-state"], #state, [name="state"]');
    this.zipCodeInput = page.locator('[data-testid="billing-zip"], #zipCode, [name="zipCode"]');
    this.countryDropdown = page.locator('[data-testid="billing-country"], #country, [name="country"]');

    // Shipping Information
    this.sameAsShippingCheckbox = page.locator('[data-testid="same-as-billing"], #sameAsBilling');
    this.shippingFirstNameInput = page.locator('[data-testid="shipping-first-name"], [name="shippingFirstName"]');
    this.shippingLastNameInput = page.locator('[data-testid="shipping-last-name"], [name="shippingLastName"]');
    this.shippingAddressInput = page.locator('[data-testid="shipping-address"], [name="shippingAddress"]');
    this.shippingCityInput = page.locator('[data-testid="shipping-city"], [name="shippingCity"]');
    this.shippingStateDropdown = page.locator('[data-testid="shipping-state"], [name="shippingState"]');
    this.shippingZipCodeInput = page.locator('[data-testid="shipping-zip"], [name="shippingZip"]');

    // Payment Information
    this.cardNumberInput = page.locator('[data-testid="card-number"], #cardNumber, [name="cardNumber"]');
    this.cardNameInput = page.locator('[data-testid="card-name"], #cardName, [name="cardName"]');
    this.expiryDateInput = page.locator('[data-testid="expiry-date"], #expiryDate, [name="expiryDate"]');
    this.cvvInput = page.locator('[data-testid="cvv"], #cvv, [name="cvv"]');

    // Order Summary
    this.orderSummary = page.locator('[data-testid="order-summary"], .order-summary');
    this.subtotal = page.locator('[data-testid="subtotal"], .subtotal');
    this.shippingCost = page.locator('[data-testid="shipping-cost"], .shipping-cost');
    this.tax = page.locator('[data-testid="tax"], .tax');
    this.orderTotal = page.locator('[data-testid="order-total"], .order-total');
    this.orderItems = page.locator('[data-testid="order-item"], .order-item');

    // Buttons
    this.continueToShippingButton = page.locator('button:has-text("Continue to Shipping")');
    this.continueToPaymentButton = page.locator('button:has-text("Continue to Payment")');
    this.placeOrderButton = page.locator('[data-testid="place-order"], button:has-text("Place Order")');
    this.backToCartButton = page.locator('button:has-text("Back to Cart")');

    // Messages
    this.successMessage = page.locator('[data-testid="success-message"], .success-message');
    this.errorMessage = page.locator('[data-testid="error-message"], .error-message');
    this.orderConfirmationNumber = page.locator('[data-testid="order-number"], .order-number');
  }

  /**
   * Fill billing information
   */
  async fillBillingInformation(billingInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  }): Promise<void> {
    await this.fillInput(this.firstNameInput, billingInfo.firstName);
    await this.fillInput(this.lastNameInput, billingInfo.lastName);
    await this.fillInput(this.emailInput, billingInfo.email);
    await this.fillInput(this.phoneInput, billingInfo.phone);
    await this.fillInput(this.addressInput, billingInfo.address);
    await this.fillInput(this.cityInput, billingInfo.city);
    await this.selectDropdownOption(this.stateDropdown, billingInfo.state);
    await this.fillInput(this.zipCodeInput, billingInfo.zipCode);
    await this.selectDropdownOption(this.countryDropdown, billingInfo.country);
  }

  /**
   * Fill shipping information
   */
  async fillShippingInformation(shippingInfo: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  }): Promise<void> {
    await this.fillInput(this.shippingFirstNameInput, shippingInfo.firstName);
    await this.fillInput(this.shippingLastNameInput, shippingInfo.lastName);
    await this.fillInput(this.shippingAddressInput, shippingInfo.address);
    await this.fillInput(this.shippingCityInput, shippingInfo.city);
    await this.selectDropdownOption(this.shippingStateDropdown, shippingInfo.state);
    await this.fillInput(this.shippingZipCodeInput, shippingInfo.zipCode);
  }

  /**
   * Use same address for shipping
   */
  async useSameAddressForShipping(): Promise<void> {
    await this.clickElement(this.sameAsShippingCheckbox);
  }

  /**
   * Fill payment information
   */
  async fillPaymentInformation(paymentInfo: {
    cardNumber: string;
    cardName: string;
    expiryDate: string;
    cvv: string;
  }): Promise<void> {
    await this.fillInput(this.cardNumberInput, paymentInfo.cardNumber);
    await this.fillInput(this.cardNameInput, paymentInfo.cardName);
    await this.fillInput(this.expiryDateInput, paymentInfo.expiryDate);
    await this.fillInput(this.cvvInput, paymentInfo.cvv);
  }

  /**
   * Continue to shipping
   */
  async continueToShipping(): Promise<void> {
    await this.clickElement(this.continueToShippingButton);
    await this.waitForPageLoad();
  }

  /**
   * Continue to payment
   */
  async continueToPayment(): Promise<void> {
    await this.clickElement(this.continueToPaymentButton);
    await this.waitForPageLoad();
  }

  /**
   * Place order
   */
  async placeOrder(): Promise<void> {
    await this.clickElement(this.placeOrderButton);
    await this.waitForPageLoad();
  }

  /**
   * Get order total
   */
  async getOrderTotal(): Promise<string> {
    return await this.getElementText(this.orderTotal);
  }

  /**
   * Get subtotal
   */
  async getSubtotal(): Promise<string> {
    return await this.getElementText(this.subtotal);
  }

  /**
   * Get shipping cost
   */
  async getShippingCost(): Promise<string> {
    return await this.getElementText(this.shippingCost);
  }

  /**
   * Get tax
   */
  async getTax(): Promise<string> {
    return await this.getElementText(this.tax);
  }

  /**
   * Get order confirmation number
   */
  async getOrderConfirmationNumber(): Promise<string> {
    return await this.getElementText(this.orderConfirmationNumber);
  }

  /**
   * Get success message
   */
  async getSuccessMessage(): Promise<string> {
    return await this.getElementText(this.successMessage);
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string> {
    return await this.getElementText(this.errorMessage);
  }

  /**
   * Complete full checkout process
   */
  async completeCheckout(
    billingInfo: any,
    shippingInfo: any,
    paymentInfo: any,
    useSameAddress: boolean = false
  ): Promise<void> {
    await this.fillBillingInformation(billingInfo);
    await this.continueToShipping();

    if (useSameAddress) {
      await this.useSameAddressForShipping();
    } else {
      await this.fillShippingInformation(shippingInfo);
    }

    await this.continueToPayment();
    await this.fillPaymentInformation(paymentInfo);
    await this.placeOrder();
  }
}
