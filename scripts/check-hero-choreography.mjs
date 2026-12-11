import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const base = process.env.PREVIEW_URL || 'http://localhost:3102';
const dir = process.env.OUT_DIR || 'docs/validation/hero-choreography';
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const vw = Number(process.env.VW || 1440);
const vh = Number(process.env.VH || 1000);
const ctx = await browser.newContext({ viewport: { width: vw, height: vh }, reducedMotion: 'no-preference' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const pages = [
  ['combo', '/combos'],
  ['stay', '/homestays'],
  ['cabin', '/bus-tickets'],
  ['rental', '/motorbike-rentals'],
  ['tours', '/en/tours'],
  ['riders', '/en/easy-riders'],
  ['transfers', '/en/transfers'],
];
const times = [1000, 6000, 12000, 22000];
for (const [label, path] of pages) {
  await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(600);
  await page.addStyleTag({ content: '.route-cloud{display:none!important}' });
  for (const t of times) {
    await page.evaluate((time) => {
      for (const a of document.getAnimations()) {
        try {
          a.pause();
          a.currentTime = time;
        } catch {}
      }
    }, t);
    await page.waitForTimeout(120);
    await page.screenshot({ path: `${dir}/${label}-t${t}.png`, caret: 'initial', clip: { x: 0, y: 0, width: vw, height: vh } });
  }
}
await fs.writeFile(`${dir}/results.json`, JSON.stringify({ pages, times, errors }, null, 2));
await browser.close();
console.log(JSON.stringify({ frames: pages.length * times.length, errors }, null, 2));
