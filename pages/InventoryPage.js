// @ts-nocheck
const { BasePage } = require('./BasePage');
const { expect } = require('@playwright/test');

exports.InventoryPage = class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.sortDropdown = '[data-test="product_sort_container"]';
    this.itemPrices = '.inventory_item_price';
    this.itemNames = '.inventory_item_name'; 
    this.addToCartButtons = 'button[id^="add-to-cart"]';
    this.cartBadge = '.shopping_cart_badge'; 
    this.cartLink = '.shopping_cart_link';   
  }

  // --- SIMPLE METHODS ---
  async addItemToCart(itemName) {
    const safeName = itemName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="add-to-cart-${safeName}"]`).click();
  }

  async goToCart() {
    await this.page.locator(this.cartLink).click();
  }

  async assertCartCount(count) {
    await expect(this.page.locator(this.cartBadge)).toHaveText(String(count));
  }

  // --- COMPLEX METHODS ---
  async sortItemsBy(option) {
    // 1. ACTIONABILITY FIX: Wait for dropdown to be visible (Fixes 30s Timeout)
    await this.page.waitForSelector(this.sortDropdown, { state: 'visible' });

    // 2. Select the option
    await this.page.selectOption(this.sortDropdown, option);
    
    // 3. RACE CONDITION FIX: Wait for the UI to finish shuffling!
    if (option === 'lohi') {
      await expect(this.page.locator(this.itemNames).first()).toHaveText('Sauce Labs Onesie');
    }
  }

  async validatePriceSorting() {
    const priceStrings = await this.page.locator(this.itemPrices).allInnerTexts();
    const prices = priceStrings.map(p => parseFloat(p.replace('$', '')));
    const sortedPrices = [...prices].sort((a, b) => a - b);
    
    console.log('UI Prices:', prices);      
    console.log('Math Prices:', sortedPrices); 
    
    expect(JSON.stringify(prices)).toEqual(JSON.stringify(sortedPrices));
  }

  async addRandomItems(count) {
    await this.page.waitForSelector(this.addToCartButtons, { state: 'visible' });
    const buttons = await this.page.locator(this.addToCartButtons).all();
    for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * buttons.length);
        await buttons[randomIndex].click();
    }
  }
};