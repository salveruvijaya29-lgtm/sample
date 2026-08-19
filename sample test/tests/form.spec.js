const { test, expect } = require('@playwright/test');

test('Submit the form', async ({ page }) => {

    // 1. Open the form page
    await page.goto('https://practice.expandtesting.com/form-validation');

    // 2. Enter name
    await page.locator('#validationCustom01').fill('Vijaya');

    // 3. Enter email
    await page.locator('#validationCustom02').fill('test@example.com');

    // 4. Enter password
    await page.locator('#validationCustom03').fill('Test@123');

    // 5. Click Submit
    await page.getByRole('button', { name: 'Submit' }).click();

    // 6. Verify the page
    await expect(page).toHaveURL(/form-validation/);
});