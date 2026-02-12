// @ts-nocheck
/**
 * The Mother Class: All other pages inherit from this.
 */
exports.BasePage = class BasePage {
  constructor(page) {
    this.page = page;
  }

  async waitAndClick(selector) {
    try {
      await this.page.waitForSelector(selector, { state: 'visible', timeout: 5000 });
      await this.page.click(selector);
    } catch (error) {
      throw new Error(`CRITICAL: Could not click ${selector}. Original error: ${error.message}`);
    }
  }

  async forceScrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }
  
  async blockImages() {
    await this.page.route('**/*', (route) => {
      return route.request().resourceType() === 'image' ? route.abort() : route.continue();
    });
  }
};