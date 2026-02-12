// @ts-check
const { test, expect } = require('@playwright/test');

test('User can login to Swag Labs', async ({ page }) => {
  
  // 1. GO TO URL
  await page.goto('https://www.saucedemo.com/');

  // 2. ASSERT (Check we are on the right page)
  await expect(page).toHaveTitle(/Swag Labs/);

  // 3. ACTIONS (Fill in the login form)
  // We use 'data-test' selectors because they are stable and don't change often.
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  // 4. ACTION (Click Login)
  await page.locator('[data-test="login-button"]').click();

  // 5. ASSERT (Verify login success)
  // Check that the URL contains "inventory.html"
  await expect(page).toHaveURL(/inventory.html/);
  
  // Check that the "Products" title is visible
  // Old way:
  // await expect(page.locator('.title')).toHaveText('Products');

  // New "Human" way:
  await expect(page.getByText('Products')).toBeVisible();

  // 6. EVIDENCE (Take a screenshot)
  await page.screenshot({ path: 'evidence/login-success.png' });
});