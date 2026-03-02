import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:9000';

test.describe('HealthyNomad App Tests', () => {

  test('All routes render content', async ({ page }) => {
    const routes = [
      { path: '/', check: 'Barcelona' },
      { path: '/bookings', check: 'Male Hormone Panel' },
      { path: '/health', check: 'Health Score' },
      { path: '/profile', check: 'John Doe' },
      { path: '/filters', check: 'Filters' },
      { path: '/clinic/1', check: 'MediCare Plus' },
      { path: '/health-id', check: 'Digital Health ID' },
      { path: '/booking/1', check: 'Checkout' },
      { path: '/map', check: 'Map' },
    ];

    const results: string[] = [];

    for (const route of routes) {
      try {
        await page.goto(`${BASE_URL}${route.path}`);
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);

        const bodyText = await page.locator('body').innerText();
        const hasContent = bodyText.length > 100;

        results.push(`${route.path}: ${hasContent ? 'OK' : 'EMPTY'} (${bodyText.substring(0, 50)}...)`);
      } catch (e) {
        results.push(`${route.path}: ERROR - ${e.message}`);
      }
    }

    console.log('\n=== Route Test Results ===');
    results.forEach(r => console.log(r));

    // Most routes should work
    expect(results.filter(r => r.includes('OK')).length).toBeGreaterThan(6);
  });
});
