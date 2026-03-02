import { test } from '@playwright/test';

const BASE_URL = 'http://localhost:9100';

test('Check styles', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // Get all styles
  const styles = await page.evaluate(() => {
    const root = document.getElementById('root');
    return {
      rootBg: root?.style.backgroundColor,
      rootChildBg: root?.firstElementChild?.getAttribute('style'),
      htmlBg: document.body.style.backgroundColor,
      bodyBg: window.getComputedStyle(document.body).backgroundColor,
    };
  });
  console.log('Styles:', JSON.stringify(styles, null, 2));

  // Take screenshot with different background
  await page.screenshot({ path: '/Users/sb/code/health-ondemand/mobile/screenshots/debug.png', fullPage: false });
  console.log('Screenshot saved');
});
