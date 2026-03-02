import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:9002';

test('Home page renders correctly', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // Get any console errors
  const errors: string[] = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });

  const bodyText = await page.locator('body').innerText();
  console.log('Body text length:', bodyText.length);
  console.log('Body text:', bodyText.substring(0, 500));
  console.log('Errors:', errors);

  // Check if content is visible
  const hasBarcelona = bodyText.includes('Barcelona');
  console.log('Has Barcelona:', hasBarcelona);
});
