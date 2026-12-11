import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
const base = process.env.PREVIEW_URL || 'http://localhost:3103';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto(base + '/', { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForTimeout(800);
const data = await page.evaluate(() => {
  const header = document.querySelector('.travel-header');
  const brand = header?.querySelector('.travel-brand');
  const links = [...(header?.querySelectorAll('.travel-nav > a') || [])];
  const actions = [...(header?.querySelectorAll('.travel-header-actions a, .travel-header-actions summary') || [])];
  const read = (el) => (el ? { color: getComputedStyle(el).color, bg: getComputedStyle(el).backgroundColor, cls: el.className } : null);
  return {
    header: read(header),
    brand: read(brand),
    brandSmall: brand ? read(brand.querySelector('small')) : null,
    links: links.slice(0, 8).map(read),
    actions: actions.map(read),
    variant: header?.getAttribute('data-variant'),
    scrolled: header?.getAttribute('data-scrolled'),
  };
});
console.log(JSON.stringify(data, null, 2));
await browser.close();
