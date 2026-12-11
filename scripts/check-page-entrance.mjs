import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const base = process.env.PREVIEW_URL || 'http://localhost:3102';
const dir = process.env.OUT_DIR || 'docs/validation/page-entrance';
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference' });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
const results = [];
async function sample(path, label) {
  await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.addStyleTag({ content: '.route-cloud{display:none!important}' });
  await page.waitForTimeout(120);
  await page.screenshot({ path: `${dir}/${label}-120ms.png`, caret: 'initial' });
  const early = await page.evaluate(() => [...document.querySelectorAll('.page-in')].map((e) => ({ cls: e.className, opacity: getComputedStyle(e).opacity, transform: getComputedStyle(e).transform, anim: getComputedStyle(e).animationName, delay: getComputedStyle(e).animationDelay })));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${dir}/${label}-settled.png`, caret: 'initial' });
  const settled = await page.evaluate(() => [...document.querySelectorAll('.page-in')].map((e) => ({ opacity: getComputedStyle(e).opacity, transform: getComputedStyle(e).transform })));
  results.push({ path, label, early, settled });
}
await sample('/motorbike-rentals', 'rental');
await sample('/homestays', 'stay');
await sample('/bus-tickets', 'cabin');
await sample('/combos', 'combo');
await sample('/en/tours', 'tours');
await sample('/motorbike-rentals/honda-wave', 'rental-detail');
await sample('/travel-guide', 'guide');

await page.goto(base + '/combos', { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForTimeout(1500);
await page.getByRole('link', { name: 'Homestay' }).first().click();
await page.addStyleTag({ content: '.route-cloud{display:none!important}' });
await page.waitForTimeout(150);
const navEarly = await page.evaluate(() => [...document.querySelectorAll('.page-in')].map((e) => ({ opacity: getComputedStyle(e).opacity, anim: getComputedStyle(e).animationName, delay: getComputedStyle(e).animationDelay })));
await page.screenshot({ path: `${dir}/nav-click-stay-150ms.png`, caret: 'initial' });
await page.waitForTimeout(1500);
await page.screenshot({ path: `${dir}/nav-click-stay-settled.png`, caret: 'initial' });
results.push({ clientNav: 'combos->homestays', navEarly });

const rm = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const rmPage = await rm.newPage();
await rmPage.goto(base + '/motorbike-rentals', { waitUntil: 'domcontentloaded', timeout: 90000 });
await rmPage.waitForTimeout(300);
const reducedMotion = await rmPage.evaluate(() => [...document.querySelectorAll('.page-in')].map((e) => ({ opacity: getComputedStyle(e).opacity, anim: getComputedStyle(e).animationName })));
await rmPage.screenshot({ path: `${dir}/reduced-motion-rental.png`, caret: 'initial' });

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'no-preference' });
const mPage = await mobile.newPage();
await mPage.goto(base + '/combos', { waitUntil: 'domcontentloaded', timeout: 90000 });
await mPage.waitForTimeout(120);
await mPage.screenshot({ path: `${dir}/combo-mobile-120ms.png`, caret: 'initial' });
await mPage.waitForTimeout(1500);
await mPage.screenshot({ path: `${dir}/combo-mobile-settled.png`, caret: 'initial' });

await fs.writeFile(`${dir}/results.json`, JSON.stringify({ results, reducedMotion, errors }, null, 2));
await browser.close();
console.log(JSON.stringify({ samples: results.length, reduced: reducedMotion.length, errors }, null, 2));
