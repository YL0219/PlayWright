// @ts-nocheck
const { BasePage } = require('./BasePage');
const { expect } = require('@playwright/test'); // <--- Make sure this is here!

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

  async login(username, password) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.waitAndClick(this.loginButton);
  }

  // UPDATED: The "Anchor" method
  async verifyLoginSuccess() {
    await this.page.waitForURL(/inventory.html/);
    await expect(this.page.locator('.title')).toHaveText('Products');
  }

  async validateErrorMessage(expectedText) {
    const errorText = await this.page.textContent(this.errorMessage);
    if (!errorText.includes(expectedText)) {
      throw new Error(`Expected error to contain "${expectedText}", but got "${errorText}"`);
    }
  }
};