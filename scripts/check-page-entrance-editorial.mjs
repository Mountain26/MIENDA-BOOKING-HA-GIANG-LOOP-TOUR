import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const base = 'http://localhost:3102';
const dir = 'docs/validation/page-entrance';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference' });
const page = await ctx.newPage();
const out = {};
for (const [label, path] of [['guide', '/travel-guide'], ['about', '/about'], ['article', '/travel-guide/lich-trinh-3-ngay'], ['lookup', '/booking-lookup'], ['admin', '/demo-admin']]) {
  await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(100);
  out[label] = await page.evaluate(() =>
    [...document.querySelectorAll('.travel-page-heading > *')].map((e) => ({ tag: e.tagName, opacity: getComputedStyle(e).opacity, anim: getComputedStyle(e).animationName, delay: getComputedStyle(e).animationDelay })),
  );
  await page.waitForTimeout(1300);
  out[label + 'Settled'] = await page.evaluate(() =>
    [...document.querySelectorAll('.travel-page-heading > *')].map((e) => ({ opacity: getComputedStyle(e).opacity })),
  );
  await page.screenshot({ path: `${dir}/${label}-heading-settled.png` });
}
await fs.writeFile(`${dir}/editorial-results.json`, JSON.stringify(out, null, 2));
await browser.close();
console.log(JSON.stringify(out, null, 2).slice(0, 2500));
