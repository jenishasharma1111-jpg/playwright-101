
import { test, expect } from '@playwright/test';

test('Verify Drag and Drop Sliders', async ({ page }) => {

  // Open Selenium Playground
  await page.goto('https://www.testmuai.com/selenium-playground/');

  // Navigate to Drag & Drop Sliders
  await page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();

  await page.waitForLoadState('networkidle');

  // Verify URL
  await expect(page).toHaveURL(/drag-drop-range-sliders/);

  // Select the slider starting at 15
  const slider = page.locator('input[type="range"]').nth(2);

  await expect(slider).toHaveValue('15');

  // Get slider position
  const box = await slider.boundingBox();

  if (!box) {
    throw new Error('Slider is not visible');
  }

  // Calculate the track position
  const thumbRadius = 8;
  const trackWidth = box.width - thumbRadius * 2;

  const startX = box.x + thumbRadius + (14 / 99) * trackWidth;
  const targetX = box.x + thumbRadius + (93 / 99) * trackWidth;
  const centerY = box.y + box.height / 2;

  // Drag slider
  await page.mouse.move(startX, centerY);
  await page.mouse.down();

  await page.mouse.move(targetX, centerY, {
    steps: 50
  });

  await page.mouse.up();

  // Verify final value
  await expect(slider).toHaveValue('95');

  console.log('Final slider value:', await slider.inputValue());

});
