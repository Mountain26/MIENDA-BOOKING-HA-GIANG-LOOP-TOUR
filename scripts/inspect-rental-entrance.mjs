import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const dir = 'docs/research/taxua/entrance';
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference' });
await context.route('**/*', (route) => (/\/api\/(?!i18n)|\/admin|google-analytics|facebook|\/gop-y/.test(route.request().url()) ? route.abort() : route.continue()));
const page = await context.newPage();
const log = [];
async function snapshot(label) {
  const data = await page.evaluate(() => {
    const anims = document.getAnimations().map((a) => {
      const effect = a.effect;
      const timing = effect?.getTiming?.() || {};
      const target = effect?.target;
      return {
        name: a.animationName || a.transitionProperty || a.constructor.name,
        playState: a.playState,
        currentTime: Math.round(a.currentTime || 0),
        duration: timing.duration,
        delay: timing.delay,
        easing: timing.easing,
        target: target ? `${target.tagName}.${(target.className && target.className.toString().slice(0, 60)) || ''}` : null,
      };
    });
    const heroEls = [...document.querySelectorAll('h1,h1 span,nav,section')].slice(0, 25).map((e) => {
      const s = getComputedStyle(e);
      return {
        tag: e.tagName,
        cls: (e.className && e.className.toString().slice(0, 50)) || '',
        text: e.textContent.trim().slice(0, 60),
        opacity: s.opacity,
        transform: s.transform,
        animation: s.animationName,
        transition: s.transitionDuration,
      };
    });
    return { url: location.href, anims, heroEls };
  });
  log.push({ label, ...data });
  await fs.writeFile(`${dir}/entrance-observations.json`, JSON.stringify(log, null, 2));
  await page.screenshot({ path: `${dir}/${label}.png` });
  return data;
}
await page.goto('https://taxuabooking.com/thue-xe-may', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(150);
await snapshot('rental-150ms');
await page.waitForTimeout(850);
await snapshot('rental-1000ms');
await page.waitForTimeout(1500);
await snapshot('rental-2500ms');
await page.waitForTimeout(2000);
await snapshot('rental-4500ms');
await browser.close();
console.log(JSON.stringify(log.map((l) => ({ label: l.label, anims: l.anims.length })), null, 2));
