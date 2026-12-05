
import { test, expect } from '@playwright/test';

test('Verify Simple Form Demo message', async ({ page }) => {

  // Open Selenium Playground
  await page.goto('https://www.testmuai.com/selenium-playground/');

  // Navigate to Simple Form Demo
  await page.getByRole('link', { name: 'Simple Form Demo' }).click();

  // Wait for page resources and scripts to settle
  await page.waitForLoadState('networkidle');

  // Verify URL
  await expect(page).toHaveURL(/simple-form-demo/);

  // Store test message
  const message = 'Welcome to TestMu AI';

  // Enter message
  const messageInput = page.locator('input#user-message');
  await expect(messageInput).toBeVisible();
  await messageInput.fill(message);

  // Click button
  await page.getByRole('button', { name: 'Get Checked Value' }).click();

  // Verify displayed message
  const displayedMessage = page.locator('#message');
  await expect(displayedMessage).toHaveText(message);

});
