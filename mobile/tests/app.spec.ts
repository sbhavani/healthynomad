import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:9000';

test.describe('HealthyNomad App Tests', () => {

  test('Home tab loads correctly', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Check for home page content - use first() to handle duplicates
    await expect(page.getByText('Barcelona, Spain').first()).toBeVisible();

    // Should have search bar
    await expect(page.getByPlaceholder('Search tests, clinics...')).toBeVisible();

    // Should have category pills
    await expect(page.getByText('Blood Tests').first()).toBeVisible();

    // Should have Today's Deals
    await expect(page.getByText("Today's Deals").first()).toBeVisible();

    console.log('Home tab: PASSED');
  });

  test('Bookings tab loads correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/bookings`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Should have booking content
    await expect(page.getByText('Male Hormone Panel').first()).toBeVisible();

    console.log('Bookings tab: PASSED');
  });

  test('Health tab loads correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/health`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Should have Health Score
    await expect(page.getByText('Your Health Score').first()).toBeVisible();
    await expect(page.getByText('78').first()).toBeVisible();

    // Should have Digital Health ID button
    await expect(page.getByText('Digital Health ID').first()).toBeVisible();

    console.log('Health tab: PASSED');
  });

  test('Profile tab loads correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/profile`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Should have user name
    await expect(page.getByText('John Doe').first()).toBeVisible();

    console.log('Profile tab: PASSED');
  });

  test('Filters page loads correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/filters`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Should have filter content
    await expect(page.getByText('Filters').first()).toBeVisible();
    await expect(page.getByText('Price Range').first()).toBeVisible();

    console.log('Filters page: PASSED');
  });

  test('Clinic detail page loads correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/clinic/1`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Should have clinic name
    await expect(page.getByText('MediCare Plus').first()).toBeVisible();

    // Should have Book Now button
    await expect(page.getByText('Book Now').first()).toBeVisible();

    console.log('Clinic detail page: PASSED');
  });

  test('Map page loads correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/map`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    // Get console errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.log('Console error:', msg.text());
      }
    });

    // Check if any content loaded
    const bodyText = await page.locator('body').innerText();
    console.log('Map page body:', bodyText.substring(0, 200));

    // Should have Map View text
    await expect(page.getByText('Map View').first()).toBeVisible();

    console.log('Map page: PASSED');
  });

  test('Health ID page loads correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/health-id`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Should have Digital Health ID
    await expect(page.getByText('Digital Health ID').first()).toBeVisible();

    // Should have blood type
    await expect(page.getByText('O+').first()).toBeVisible();

    console.log('Health ID page: PASSED');
  });

  test('Booking checkout page loads correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/booking/1`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Should have Checkout
    await expect(page.getByText('Checkout').first()).toBeVisible();

    // Should have confirm button
    await expect(page.getByText('Confirm Booking').first()).toBeVisible();

    console.log('Booking checkout page: PASSED');
  });
});
