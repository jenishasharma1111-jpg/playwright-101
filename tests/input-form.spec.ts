
import { test, expect } from '@playwright/test';

test('Verify Input Form Submit', async ({ page }) => {

  // Open Selenium Playground
  await page.goto('https://www.testmuai.com/selenium-playground/');

  // Navigate to Input Form Submit
  await page.getByRole('link', { name: 'Input Form Submit' }).click();

  await page.waitForLoadState('networkidle');

  // Verify URL
  await expect(page).toHaveURL(/input-form-demo/);

  // Locate the correct form
  const form = page.locator('form').filter({
    has: page.getByRole('textbox', { name: 'Name' })
  });

  // Test empty form validation
  const nameField = form.getByRole('textbox', { name: 'Name' });

  await form.getByRole('button', { name: 'Submit' }).click();

  await expect(nameField).toHaveJSProperty('validity.valid', false);

  // Fill required fields
  await nameField.fill('Alex Morgan');

  await form.getByRole('textbox', { name: 'Email*' })
    .fill('alex.morgan@example.com');

  await form.getByRole('textbox', { name: 'Password*' })
    .fill('Test@12345');

  await form.getByRole('textbox', { name: 'Company' })
    .fill('Test Company');

  await form.getByRole('textbox', { name: 'Website' })
    .fill('https://example.com');

  // Select country
  await form.getByRole('combobox')
    .selectOption({ label: 'United States' });

  // Fill city
  await form.getByRole('textbox', { name: 'City', exact: true })
    .fill('New York');

  // Fill address fields
  await form.getByRole('textbox', { name: 'Address 1' })
    .fill('123 Main Street');

  await form.getByRole('textbox', { name: 'Address 2' })
    .fill('Apartment 4');

  // Fill state and zip code
  await form.getByPlaceholder('State').fill('New York');

  await form.getByPlaceholder('Zip code').fill('10001');

  // Submit completed form
  await form.getByRole('button', { name: 'Submit' }).click();

  // Verify successful submission
  await expect(
    page.getByText(
      'Thanks for contacting us, we will get back to you shortly.'
    )
  ).toBeVisible();

});
