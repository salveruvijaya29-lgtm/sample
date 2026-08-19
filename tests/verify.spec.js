// tests/verify.spec.js
// Demo day script — push this to main to trigger the pipeline
const { test, expect } = require('@playwright/test');

test('Verify page title and URL', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  await expect(page).toHaveURL(/practice-test-login/);
  await expect(page).toHaveTitle(/Test Login | Practice Test Automation/);
});
