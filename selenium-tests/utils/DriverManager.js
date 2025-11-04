const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const firefox = require('selenium-webdriver/firefox');
const edge = require('selenium-webdriver/edge');
const config = require('../config/test-config');

/**
 * DriverManager - Manages WebDriver instances
 * Handles browser initialization and configuration
 */
class DriverManager {
  constructor() {
    this.driver = null;
  }

  /**
   * Initialize WebDriver
   */
  async initializeDriver(browserName = config.browser) {
    const builder = new Builder();

    switch (browserName.toLowerCase()) {
      case 'chrome':
        const chromeOptions = new chrome.Options();
        if (config.headless) {
          chromeOptions.addArguments('--headless');
        }
        chromeOptions.addArguments('--window-size=1920,1080');
        chromeOptions.addArguments('--disable-gpu');
        chromeOptions.addArguments('--no-sandbox');
        chromeOptions.addArguments('--disable-dev-shm-usage');

        this.driver = await builder
          .forBrowser('chrome')
          .setChromeOptions(chromeOptions)
          .build();
        break;

      case 'firefox':
        const firefoxOptions = new firefox.Options();
        if (config.headless) {
          firefoxOptions.addArguments('-headless');
        }
        firefoxOptions.addArguments('-width=1920');
        firefoxOptions.addArguments('-height=1080');

        this.driver = await builder
          .forBrowser('firefox')
          .setFirefoxOptions(firefoxOptions)
          .build();
        break;

      case 'edge':
        const edgeOptions = new edge.Options();
        if (config.headless) {
          edgeOptions.addArguments('--headless');
        }
        edgeOptions.addArguments('--window-size=1920,1080');

        this.driver = await builder
          .forBrowser('MicrosoftEdge')
          .setEdgeOptions(edgeOptions)
          .build();
        break;

      default:
        throw new Error(`Unsupported browser: ${browserName}`);
    }

    // Set timeouts
    await this.driver.manage().setTimeouts({
      implicit: config.timeouts.implicit,
      pageLoad: config.timeouts.pageLoad,
      script: config.timeouts.script,
    });

    // Maximize window
    await this.driver.manage().window().maximize();

    return this.driver;
  }

  /**
   * Get current driver instance
   */
  getDriver() {
    if (!this.driver) {
      throw new Error('Driver not initialized. Call initializeDriver() first.');
    }
    return this.driver;
  }

  /**
   * Quit driver
   */
  async quitDriver() {
    if (this.driver) {
      await this.driver.quit();
      this.driver = null;
    }
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(fileName) {
    if (this.driver) {
      const fs = require('fs');
      const path = require('path');

      const screenshot = await this.driver.takeScreenshot();
      const screenshotPath = path.join(config.screenshots.path, `${fileName}.png`);

      // Create directory if it doesn't exist
      const dir = path.dirname(screenshotPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      fs.writeFileSync(screenshotPath, screenshot, 'base64');
      return screenshotPath;
    }
  }

  /**
   * Clear browser data
   */
  async clearBrowserData() {
    if (this.driver) {
      await this.driver.manage().deleteAllCookies();
      await this.driver.executeScript('window.localStorage.clear();');
      await this.driver.executeScript('window.sessionStorage.clear();');
    }
  }

  /**
   * Refresh page
   */
  async refresh() {
    if (this.driver) {
      await this.driver.navigate().refresh();
    }
  }

  /**
   * Navigate back
   */
  async goBack() {
    if (this.driver) {
      await this.driver.navigate().back();
    }
  }

  /**
   * Navigate forward
   */
  async goForward() {
    if (this.driver) {
      await this.driver.navigate().forward();
    }
  }
}

module.exports = DriverManager;
