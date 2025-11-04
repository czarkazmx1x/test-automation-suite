const { By, until, Key } = require('selenium-webdriver');
const config = require('../config/test-config');

/**
 * BasePage - Base class for all page objects
 * Contains common methods used across all pages
 */
class BasePage {
  constructor(driver) {
    this.driver = driver;
    this.timeout = config.timeouts.explicit;
  }

  /**
   * Navigate to URL
   */
  async goto(url) {
    const fullUrl = url.startsWith('http') ? url : `${config.baseURL}${url}`;
    await this.driver.get(fullUrl);
  }

  /**
   * Find element
   */
  async findElement(locator) {
    return await this.driver.wait(until.elementLocated(locator), this.timeout);
  }

  /**
   * Find elements
   */
  async findElements(locator) {
    return await this.driver.findElements(locator);
  }

  /**
   * Click element
   */
  async click(locator) {
    const element = await this.findElement(locator);
    await this.driver.wait(until.elementIsVisible(element), this.timeout);
    await this.driver.wait(until.elementIsEnabled(element), this.timeout);
    await element.click();
  }

  /**
   * Type text into element
   */
  async type(locator, text) {
    const element = await this.findElement(locator);
    await this.driver.wait(until.elementIsVisible(element), this.timeout);
    await element.clear();
    await element.sendKeys(text);
  }

  /**
   * Get text from element
   */
  async getText(locator) {
    const element = await this.findElement(locator);
    await this.driver.wait(until.elementIsVisible(element), this.timeout);
    return await element.getText();
  }

  /**
   * Get attribute value
   */
  async getAttribute(locator, attribute) {
    const element = await this.findElement(locator);
    return await element.getAttribute(attribute);
  }

  /**
   * Check if element is visible
   */
  async isVisible(locator) {
    try {
      const element = await this.driver.findElement(locator);
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if element is enabled
   */
  async isEnabled(locator) {
    const element = await this.findElement(locator);
    return await element.isEnabled();
  }

  /**
   * Check if element is selected
   */
  async isSelected(locator) {
    const element = await this.findElement(locator);
    return await element.isSelected();
  }

  /**
   * Wait for element to be visible
   */
  async waitForVisible(locator, timeout = this.timeout) {
    const element = await this.findElement(locator);
    await this.driver.wait(until.elementIsVisible(element), timeout);
  }

  /**
   * Wait for element to be invisible
   */
  async waitForInvisible(locator, timeout = this.timeout) {
    const element = await this.findElement(locator);
    await this.driver.wait(until.elementIsNotVisible(element), timeout);
  }

  /**
   * Wait for element to be enabled
   */
  async waitForEnabled(locator, timeout = this.timeout) {
    const element = await this.findElement(locator);
    await this.driver.wait(until.elementIsEnabled(element), timeout);
  }

  /**
   * Select dropdown option by visible text
   */
  async selectByVisibleText(locator, text) {
    const element = await this.findElement(locator);
    const options = await element.findElements(By.tagName('option'));
    for (let option of options) {
      const optionText = await option.getText();
      if (optionText === text) {
        await option.click();
        break;
      }
    }
  }

  /**
   * Select dropdown option by value
   */
  async selectByValue(locator, value) {
    const element = await this.findElement(locator);
    const option = await element.findElement(By.css(`option[value="${value}"]`));
    await option.click();
  }

  /**
   * Get current URL
   */
  async getCurrentUrl() {
    return await this.driver.getCurrentUrl();
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return await this.driver.getTitle();
  }

  /**
   * Execute JavaScript
   */
  async executeScript(script, ...args) {
    return await this.driver.executeScript(script, ...args);
  }

  /**
   * Scroll to element
   */
  async scrollToElement(locator) {
    const element = await this.findElement(locator);
    await this.driver.executeScript('arguments[0].scrollIntoView(true);', element);
  }

  /**
   * Hover over element
   */
  async hover(locator) {
    const element = await this.findElement(locator);
    const actions = this.driver.actions({ async: true });
    await actions.move({ origin: element }).perform();
  }

  /**
   * Double click element
   */
  async doubleClick(locator) {
    const element = await this.findElement(locator);
    const actions = this.driver.actions({ async: true });
    await actions.doubleClick(element).perform();
  }

  /**
   * Right click element
   */
  async rightClick(locator) {
    const element = await this.findElement(locator);
    const actions = this.driver.actions({ async: true });
    await actions.contextClick(element).perform();
  }

  /**
   * Press keyboard key
   */
  async pressKey(key) {
    const actions = this.driver.actions({ async: true });
    await actions.sendKeys(key).perform();
  }

  /**
   * Clear element
   */
  async clear(locator) {
    const element = await this.findElement(locator);
    await element.clear();
  }

  /**
   * Get element count
   */
  async getElementCount(locator) {
    const elements = await this.findElements(locator);
    return elements.length;
  }

  /**
   * Switch to iframe
   */
  async switchToIframe(locator) {
    const iframe = await this.findElement(locator);
    await this.driver.switchTo().frame(iframe);
  }

  /**
   * Switch to default content
   */
  async switchToDefaultContent() {
    await this.driver.switchTo().defaultContent();
  }

  /**
   * Accept alert
   */
  async acceptAlert() {
    const alert = await this.driver.switchTo().alert();
    await alert.accept();
  }

  /**
   * Dismiss alert
   */
  async dismissAlert() {
    const alert = await this.driver.switchTo().alert();
    await alert.dismiss();
  }

  /**
   * Get alert text
   */
  async getAlertText() {
    const alert = await this.driver.switchTo().alert();
    return await alert.getText();
  }

  /**
   * Wait for URL to contain
   */
  async waitForUrlContains(urlPart, timeout = this.timeout) {
    await this.driver.wait(until.urlContains(urlPart), timeout);
  }

  /**
   * Wait for title to contain
   */
  async waitForTitleContains(titlePart, timeout = this.timeout) {
    await this.driver.wait(until.titleContains(titlePart), timeout);
  }

  /**
   * Wait for specified time
   */
  async wait(milliseconds) {
    await this.driver.sleep(milliseconds);
  }

  /**
   * Check if element exists
   */
  async elementExists(locator) {
    try {
      await this.driver.findElement(locator);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get CSS value
   */
  async getCssValue(locator, cssProperty) {
    const element = await this.findElement(locator);
    return await element.getCssValue(cssProperty);
  }

  /**
   * Take screenshot
   */
  async takeScreenshot() {
    return await this.driver.takeScreenshot();
  }
}

module.exports = BasePage;
