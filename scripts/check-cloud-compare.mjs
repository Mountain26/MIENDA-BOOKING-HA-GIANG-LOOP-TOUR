import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const base = process.env.PREVIEW_URL || 'http://localhost:3103';
const dir = 'docs/validation/cloud-compare';
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference' });
const page = await ctx.newPage();
for (const [label, path] of [['home', '/'], ['combo', '/combos']]) {
  await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 90000 });
  for (const t of [80, 400, 900, 1800]) {
    await page.waitForTimeout(t === 80 ? 80 : 0);
    if (t !== 80) await page.waitForTimeout(0);
    await page.screenshot({ path: `${dir}/${label}-${t}.png`, caret: 'initial' });
    if (t !== 1800) await page.waitForTimeout(t === 80 ? 320 : 500);
  }
  await page.waitForTimeout(1200);
}
const info = await page.evaluate(() => ({
  homeHasCloud: false,
  comboHasCloud: document.querySelectorAll('.route-cloud').length,
}));
await fs.writeFile(`${dir}/info.json`, JSON.stringify(info, null, 2));
await browser.close();
console.log(JSON.stringify(info));
