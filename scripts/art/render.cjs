// Renders scripts/art/reporting.html to public/media/reporting.jpg (1760 × 1100, like the other wide pictures).
// Usage: node scripts/art/render.cjs [output.jpg]   (needs Playwright with Chromium; not part of the site build)
const { chromium } = require('playwright');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

(async () => {
  const out = process.argv[2] || path.join(__dirname, '../../public/media/reporting.jpg');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1760, height: 1100 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.join(__dirname, 'reporting.html')).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, type: 'jpeg', quality: 86 });
  await browser.close();
  console.log('wrote', out);
})();
