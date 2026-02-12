// @ts-nocheck
const { BasePage } = require('./BasePage');

exports.LoginPage = class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = '[data-test="username"]';
    this.passwordInput = '[data-test="password"]';
    this.loginButton = '[data-test="login-button"]';
    this.errorMessage = '[data-test="error"]';
  }

  async navigate() {
    await this.page.goto('https://www.saucedemo.com/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async goto() { await this.navigate(); }

  // FIX: Just do the action. Don't assume the result.
  async login(username, password) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.waitAndClick(this.loginButton);
  }

  // NEW METHOD: Call this explicitly when you expect success
  async verifyLoginSuccess() {
    await this.page.waitForURL(/inventory.html/);
  }

  async validateErrorMessage(expectedText) {
    const errorText = await this.page.textContent(this.errorMessage);
    if (!errorText.includes(expectedText)) {
      throw new Error(`Expected error to contain "${expectedText}", but got "${errorText}"`);
    }
  }
};