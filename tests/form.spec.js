// tests/form.spec.js
const { test, expect } = require('@playwright/test');
const formData = require('../helpers/formData.json');

test('Submit student registration form', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');

  await page.fill('#firstName', formData.firstName);
  await page.fill('#lastName', formData.lastName);
  await page.fill('#userEmail', formData.email);

  // Select gender radio button
  await page.locator(`label[for="gender-radio-1"]`).click();

  await page.fill('#userNumber', formData.mobile);

  // Type subject and select from dropdown
  await page.fill('#subjectsInput', formData.subject);
  await page.keyboard.press('Enter');

  // Scroll to submit and force click to bypass any overlay
  await page.locator('#submit').scrollIntoViewIfNeeded();
  await page.locator('#submit').click({ force: true });

  // Verify submission modal appears
  await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form');
});
