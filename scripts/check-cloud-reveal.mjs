import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const base = process.env.PREVIEW_URL || 'http://localhost:3102';
const dir = process.env.OUT_DIR || 'docs/validation/cloud-reveal';
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const results = [];
await page.goto(base + '/', { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForTimeout(350);
for (const t of [0, 300, 700, 1100, 1900]) {
  await page.evaluate((time) => {
    for (const a of document.getAnimations()) {
      const el = a.effect && a.effect.target;
      if (el && el.closest && el.closest('.route-cloud')) {
        a.pause();
        a.currentTime = time;
      }
    }
  }, t);
  await page.waitForTimeout(90);
  const data = await page.evaluate(() =>
    [...document.querySelectorAll('.route-cloud-half')].map((e) => ({
      opacity: getComputedStyle(e).opacity,
      transform: getComputedStyle(e).transform,
    })),
  );
  await page.screenshot({ path: `${dir}/home-cloud-${t}.png`, caret: 'initial' });
  results.push({ t, data });
}
await page.goto(base + '/combos', { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForTimeout(250);
const comboClouds = await page.evaluate(
  () => document.querySelectorAll('.route-cloud').length,
);
results.push({ page: '/combos', routeClouds: comboClouds });
const rm = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const rmPage = await rm.newPage();
await rmPage.goto(base + '/', { waitUntil: 'domcontentloaded', timeout: 90000 });
await rmPage.waitForTimeout(300);
const reduced = await rmPage.evaluate(() => {
  const el = document.querySelector('.route-cloud');
  return el ? getComputedStyle(el).display : 'missing';
});
await fs.writeFile(`${dir}/results.json`, JSON.stringify({ results, comboClouds, reduced, errors }, null, 2));
await browser.close();
console.log(JSON.stringify({ comboClouds, reduced, errors, frames: results.length }, null, 2));
