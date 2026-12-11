import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const base = process.env.PREVIEW_URL || 'http://localhost:3103';
const dir = 'docs/validation/home-interactions';
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(base + '/motorbike-rentals', { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForTimeout(1000);
await page.mouse.wheel(0, 1500);
await page.waitForTimeout(500);
const scrollBefore = await page.evaluate(() => window.scrollY);
await page.locator('header .travel-brand').first().click();
await page.waitForTimeout(1200);
const scrollAfter = await page.evaluate(() => window.scrollY);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(600);
const headerTop = await page.evaluate(() => {
  const h = document.querySelector('.travel-header');
  return {
    scrolled: h ? h.getAttribute('data-scrolled') : null,
    bg: h ? getComputedStyle(h).backgroundColor : null,
    color: h ? getComputedStyle(h).color : null,
  };
});
await page.evaluate(() => window.scrollTo(0, 900));
await page.waitForTimeout(700);
const headerDown = await page.evaluate(() => {
  const h = document.querySelector('.travel-header');
  return {
    scrolled: h ? h.getAttribute('data-scrolled') : null,
    bg: h ? getComputedStyle(h).backgroundColor : null,
    color: h ? getComputedStyle(h).color : null,
  };
});
await page.evaluate(() => window.scrollTo(0, 0));
await page.locator('#journey').scrollIntoViewIfNeeded();
await page.waitForTimeout(6000);
const outbound = await page.evaluate(() => {
  const v = document.querySelector('[data-scene-part="bus"]');
  const f = document.querySelector('[data-returning]');
  return {
    dir: v ? getComputedStyle(v).animationDirection : null,
    x: v ? Math.round(v.getBoundingClientRect().x) : null,
    returning: f ? f.getAttribute('data-returning') : null,
  };
});
await page.getByRole('button', { name: 'Chiều về' }).first().click();
await page.waitForTimeout(400);
const returning = await page.evaluate(() => {
  const v = document.querySelector('[data-scene-part="bus"]');
  const f = document.querySelector('[data-returning]');
  return {
    dir: v ? getComputedStyle(v).animationDirection : null,
    x: v ? Math.round(v.getBoundingClientRect().x) : null,
    returning: f ? f.getAttribute('data-returning') : null,
  };
});
await page.locator('#journey').screenshot({ path: `${dir}/journey-return.png` });
await fs.writeFile(
  `${dir}/results.json`,
  JSON.stringify({ scrollBefore, scrollAfter, headerTop, headerDown, outbound, returning, errors }, null, 2),
);
await browser.close();
console.log(JSON.stringify({ scrollBefore, scrollAfter, headerTop, headerDown, outbound, returning, errors }, null, 2));
