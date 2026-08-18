// tests/login.spec.js
// Credentials come from environment variables (set in GitHub Secrets or .env locally)
const { test, expect } = require('@playwright/test');

test('Login with valid credentials', async ({ page }) => {
    const username = process.env.LOGIN_USERNAME || 'student';
    const password = process.env.LOGIN_PASSWORD || 'Password123';

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    await page.fill('#username', username);
    await page.fill('#password', password);
    await page.click('#submit');

    await expect(page.locator('.post-title')).toHaveText('Logged In Successfully');
});