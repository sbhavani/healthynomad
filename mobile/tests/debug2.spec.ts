import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:9100';

test('Debug rendering', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // Check root element
  const root = await page.locator('#root').innerHTML();
  console.log('Root HTML length:', root.length);
  console.log('Root HTML:', root.substring(0, 500));

  // Check for React rendered content
  const body = await page.locator('body').innerHTML();
  console.log('\nBody HTML:', body.substring(0, 500));

  // Check if there are any visible elements
  const divCount = await page.locator('div').count();
  console.log('\nDiv count:', divCount);

  // Check for style elements
  const styles = await page.locator('style').count();
  console.log('Style tags:', styles);

  // Check for React root
  const rootDiv = await page.locator('#root > div').count();
  console.log('Root children:', rootDiv);
});
