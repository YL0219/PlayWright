// @ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage } = require('../pages/CheckoutPage'); // Ensure this is imported!
const testData = require('../data/test_data.json');
const { generateRandomString } = require('../utils/helpers');

test.describe('Advanced E-Commerce Automation Suite', () => {
    
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.blockImages(); 
        await loginPage.navigate();
    });

    // ✅ SCENARIO A: Negative Test (Should pass quickly)
    test('Scenario A: Data-Driven Login & Security Check', async ({ page }) => {
        const loginPage = new LoginPage(page);
        
        // 1. Negative Test (We DO NOT wait for success here, which is correct!)
        await loginPage.login(testData.blockedUser.username, testData.blockedUser.password);
        await loginPage.validateErrorMessage('Sorry, this user has been locked out');
        
        // 2. Retry with Valid User
        await page.reload();
        await loginPage.login(testData.validUser.username, testData.validUser.password);
        
        // 3. NOW we wait for success
        await loginPage.verifyLoginSuccess();
    });

    // ❌ SCENARIO B: This was failing. Fixing it now.
    test('Scenario B: Algorithm Verification (Price Sorting)', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        await loginPage.login(testData.validUser.username, testData.validUser.password);

        // 🟢 THE FIX: Explicitly wait for inventory before sorting!
        await loginPage.verifyLoginSuccess();

        // Now safe to interact
        await inventoryPage.sortItemsBy('lohi');
        await inventoryPage.validatePriceSorting();
    });

    // ⚠️ SCENARIO C: Fixing the "1 second execution" bug
    test('Scenario C: Random User Flow (Chaos Monkey)', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        await loginPage.login(testData.validUser.username, testData.validUser.password);
        
        // 🟢 THE FIX: Explicitly wait for inventory
        await loginPage.verifyLoginSuccess();

        // Add items (InventoryPage should handle the waiting for buttons)
        await inventoryPage.addRandomItems(3);
        
        // Use the helper to create a unique ID for the evidence
        const uniqueID = generateRandomString(5);
        await page.screenshot({ path: `evidence/cart-chaos-${uniqueID}.png`, fullPage: true });
    });
});