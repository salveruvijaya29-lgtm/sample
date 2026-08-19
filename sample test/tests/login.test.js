// tests/login.spec.js
// Credentials come from environment variables (set in GitHub Secrets or .env locally)
import { test, expect } from '@playwright/test';
import dotenv from "dotenv";
dotenv.config();
test('Login with valid credentials', async ({ page }) => {
    const username = process.env.LOGIN_USERNAME || 'student';
    const password = process.env.LOGIN_PASSWORD || 'Password123';

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    await page.fill('#username', username);
    await page.fill('#password', password);
    await page.click('#submit');

    await expect(page.locator('.post-title')).toHaveText('Logged In Successfully');
});