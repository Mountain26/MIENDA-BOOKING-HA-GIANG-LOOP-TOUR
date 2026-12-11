import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
const html = `<!doctype html><html><body style="margin:0">
<svg viewBox="0 0 400 200" width="800" height="400" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 180 Q200 20 380 100" fill="none" stroke="#bbb"/>
  <g id="v" style="offset-path: path('M20 180 Q200 20 380 100'); offset-rotate: auto; animation: move 4s linear infinite;">
    <rect x="-20" y="-8" width="40" height="8" fill="red"/>
  </g>
</svg>
<style>@keyframes move{from{offset-distance:0%}to{offset-distance:100%}}</style>
</body></html>`;
await page.goto('data:text/html,' + encodeURIComponent(html));
await page.waitForTimeout(100);
for (const t of [0.2, 1.0, 2.0, 3.0]) {
  await page.evaluate((time) => { for (const a of document.getAnimations()) { a.pause(); a.currentTime = time * 1000; } }, t);
  await page.waitForTimeout(50);
  const box = await page.locator('#v').boundingBox();
  const style = await page.locator('#v').evaluate((e) => ({ offsetDistance: getComputedStyle(e).offsetDistance, offsetRotate: getComputedStyle(e).offsetRotate, transform: getComputedStyle(e).transform }));
  console.log(t, JSON.stringify(box), JSON.stringify(style));
}
await page.screenshot({ path: 'docs/validation/hero-choreography/offset-test.png' });
await browser.close();
