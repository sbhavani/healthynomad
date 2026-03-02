import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:9100';

test('Home renders', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  const text = await page.locator('body').innerText();
  console.log('Content:', text.substring(0, 300));
  console.log('Length:', text.length);

  expect(text.length).toBeGreaterThan(100);
});
