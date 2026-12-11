import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
const base = process.env.PREVIEW_URL || 'http://localhost:3103';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto(base + '/', { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForTimeout(1200);
await page.locator('#journey').scrollIntoViewIfNeeded();
await page.waitForTimeout(5600);
const info = await page.evaluate(() => {
  const root = document.querySelector('#journey');
  const svgs = [...root.querySelectorAll('svg')].map((s) => ({
    vb: s.getAttribute('viewBox'),
    cls: s.className.baseVal,
    rect: s.getBoundingClientRect().toJSON(),
  }));
  const roads = [...root.querySelectorAll('path')]
    .filter((p) => (p.getAttribute('d') || '').startsWith('M-30 350c'))
    .map((p) => ({
      d: (p.getAttribute('d') || '').slice(0, 40),
      stroke: p.getAttribute('stroke'),
      rect: p.getBoundingClientRect().toJSON(),
    }));
  const bus = root.querySelector('[data-scene-part="bus"]');
  return { svgs, roads, bus: bus ? bus.getBoundingClientRect().toJSON() : null };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
