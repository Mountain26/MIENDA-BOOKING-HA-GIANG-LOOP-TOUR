import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const base = process.env.PREVIEW_URL || 'http://localhost:3102';
const dir = 'docs/validation/cloud-compare';
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto(base + '/', { waitUntil: 'domcontentloaded', timeout: 90000 });
for (const t of [600, 1500, 2400, 4000]) {
  await page.waitForTimeout(t === 600 ? 600 : t === 1500 ? 900 : t === 2400 ? 900 : 1600);
  await page.screenshot({ path: `${dir}/home-settled-${t}.png`, caret: 'initial' });
}
const info = await page.evaluate(() => {
  const edge = document.querySelector('[data-cloud-edge]');
  const cs = edge ? getComputedStyle(edge) : null;
  const cloud = document.querySelector('.route-cloud');
  return {
    edge: cs ? { height: cs.height, bottom: cs.bottom, opacity: cs.opacity } : null,
    routeCloudOpacity: cloud ? getComputedStyle(cloud).opacity : null,
  };
});
await fs.writeFile(`${dir}/settled-info.json`, JSON.stringify(info, null, 2));
await browser.close();
console.log(JSON.stringify(info));
