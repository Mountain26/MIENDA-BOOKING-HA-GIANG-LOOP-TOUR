import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const base = process.env.PREVIEW_URL || 'http://localhost:3102';
const dir = 'docs/validation/journey-road';
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto(base + '/', { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForTimeout(1200);
await page.locator('#journey').scrollIntoViewIfNeeded();
await page.waitForTimeout(5600);
await page.locator('#journey').screenshot({ path: `${dir}/journey.png` });
const info = await page.evaluate(() => {
  const el = document.querySelector('#journey');
  const bus = el?.querySelector('[data-scene-part="bus"]');
  const front = el?.querySelector('svg[viewBox="0 0 1200 440"]');
  return {
    journey: el ? el.getBoundingClientRect().toJSON() : null,
    bus: bus ? bus.getBoundingClientRect().toJSON() : null,
    front: front ? front.getBoundingClientRect().toJSON() : null,
  };
});
await fs.writeFile(`${dir}/info.json`, JSON.stringify(info, null, 2));
await browser.close();
console.log(JSON.stringify(info));
