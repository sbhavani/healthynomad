const { chromium } = require('playwright');

async function takeScreenshots() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 } // iPhone X
  });
  const page = await context.newPage();

  const routes = [
    { url: 'http://localhost:9100', name: 'home' },
    { url: 'http://localhost:9100/bookings', name: 'bookings' },
    { url: 'http://localhost:9100/health', name: 'health' },
    { url: 'http://localhost:9100/profile', name: 'profile' },
  ];

  for (const route of routes) {
    console.log(`Taking screenshot of ${route.name}...`);
    await page.goto(route.url, { waitUntil: 'networkidle', timeout: 15000 });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: `/Users/sb/code/health-ondemand/mobile/screenshots/${route.name}.png`, fullPage: false });
  }

  await browser.close();
  console.log('Screenshots saved!');
}

takeScreenshots().catch(console.error);
