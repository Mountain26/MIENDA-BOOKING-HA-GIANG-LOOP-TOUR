import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const base = process.env.PREVIEW_URL || 'http://localhost:3102';
const dir = 'docs/validation/cloud-compare';
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto(base + '/', { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForTimeout(250);
const info = await page.evaluate(() => {
  const cloud = document.querySelector('.route-cloud');
  const half = document.querySelector('.route-cloud-half');
  const hero = document.querySelector('.hero');
  const cs = half ? getComputedStyle(half) : null;
  const ccs = cloud ? getComputedStyle(cloud) : null;
  const hcs = hero ? getComputedStyle(hero) : null;
  return {
    cloudExists: !!cloud,
    cloudRect: cloud ? cloud.getBoundingClientRect().toJSON() : null,
    halfRect: half ? half.getBoundingClientRect().toJSON() : null,
    halfBg: cs ? cs.backgroundColor : null,
    halfOpacity: cs ? cs.opacity : null,
    halfFilter: cs ? cs.filter : null,
    cloudZ: ccs ? ccs.zIndex : null,
    heroPos: hcs ? hcs.position : null,
    heroZ: hcs ? hcs.zIndex : null,
    heroIsolation: hcs ? hcs.isolation : null,
  };
});
console.log(JSON.stringify(info, null, 2));
await page.evaluate(() => {
  for (const a of document.getAnimations()) {
    const el = a.effect && a.effect.target;
    if (el && el.closest && el.closest('.route-cloud')) {
      a.pause();
      a.currentTime = 0;
    }
  }
});
await page.waitForTimeout(100);
await page.screenshot({ path: `${dir}/home-cloud-paused-0.png`, caret: 'initial' });
await browser.close();
