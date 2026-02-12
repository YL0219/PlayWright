// @ts-check
const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('E2E: Customer can purchase a Backpack and T-Shirt', async ({ page }) => {
  // Initialize Page Objects
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const checkout = new CheckoutPage(page);

  // 1. Login
  await login.goto();
  await login.login('standard_user', 'secret_sauce');

  // 2. Shop (Add 2 items)
  // We use the exact names from the website
  await inventory.addItemToCart('Sauce Labs Backpack');
  await inventory.addItemToCart('Sauce Labs Bolt T-Shirt');
  
  // Verify 2 items are in cart
  await inventory.assertCartCount(2);
  await inventory.goToCart();

  // 3. Checkout
  await checkout.submitPersonalDetails('Yichen', 'Liu', '70173');
  
  // 4. Finalize
  await checkout.finishOrder();

  // 5. Verification
  await checkout.assertOrderComplete();
});