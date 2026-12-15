import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://petstore.octoperf.com/catalog');
  await page.getByAltText('Birds').first().click();
  await page.getByRole('link', { name: 'AV-CB-' }).click();
  await page.getByRole('cell', { name: 'AV-CB-' }).click();
  await page.getByRole('link', { name: 'Add to Cart' }).click();
  await page.getByRole('button', { name: 'Update Cart' }).click();
  await page.getByRole('link', { name: 'Proceed to Checkout' }).click();
  await page.getByRole('button', { name: 'Login' }).click();
  
});