const { chromium } = require('playwright');

async function takeScreenshots() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 }
  });
  const page = await context.newPage();

  const routes = [
    { url: 'http://localhost:9100', name: 'home_fixed' },
    { url: 'http://localhost:9100/profile', name: 'profile_fixed' },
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
