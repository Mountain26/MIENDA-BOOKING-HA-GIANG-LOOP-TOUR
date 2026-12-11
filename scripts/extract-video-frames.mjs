import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';

const videoPath =
  process.env.VIDEO ||
  'C:/Users/OS/Documents/HaGiangLoopBookingTour/hagiang-booking/materials_frombase/Tà Xùa Booking_ Đặt xe cabin, homestay, combo Tà Xùa - Google Chrome 2026-12-12 01-20-28.mp4';
const outDir = process.env.OUT_DIR || 'docs/validation/sample-video/frames';
const step = Number(process.env.STEP || 1);
await fs.mkdir(outDir, { recursive: true });
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage({ viewport: { width: 1920, height: 1032 } });
await page.goto(pathToFileURL(videoPath).href, { waitUntil: 'load', timeout: 60000 });
await page.waitForTimeout(800);
await page.evaluate(() => {
  const v = document.querySelector('video');
  v.pause();
  v.controls = false;
  v.style.width = '100vw';
  v.style.height = '100vh';
  v.style.objectFit = 'contain';
  document.body.style.margin = '0';
  document.body.style.background = '#000';
  document.documentElement.style.background = '#000';
});
const duration = await page.evaluate(() => document.querySelector('video').duration);
const times = [];
for (let t = 0.2; t < duration; t += step) times.push(Math.round(t * 10) / 10);
const frames = [];
for (const t of times) {
  await page.evaluate(async (time) => {
    const v = document.querySelector('video');
    if (Math.abs(v.currentTime - time) < 0.02) return;
    await new Promise((resolve) => {
      const done = () => {
        v.removeEventListener('seeked', done);
        resolve();
      };
      v.addEventListener('seeked', done, { once: true });
      v.currentTime = time;
    });
  }, t);
  await page.waitForTimeout(80);
  const name = `frame-${String(frames.length).padStart(2, '0')}-${t.toFixed(1)}s.png`;
  await page.locator('video').screenshot({ path: path.join(outDir, name) });
  frames.push({ t, name });
}
const cols = Number(process.env.COLS || 6);
const cards = frames
  .map(
    (f) =>
      `<figure><img src="${pathToFileURL(path.resolve(outDir, f.name)).href}"><figcaption>${f.t.toFixed(1)}s</figcaption></figure>`,
  )
  .join('');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;background:#111;color:#eee;font:13px/1.3 system-ui;display:grid;grid-template-columns:repeat(${cols},1fr);gap:5px;padding:5px}
figure{margin:0;background:#000}
img{display:block;width:100%;height:170px;object-fit:cover}
figcaption{padding:2px 5px;font-weight:700}
</style></head><body>${cards}</body></html>`;
const htmlPath = path.resolve(outDir, 'contact-sheet.html');
await fs.writeFile(htmlPath, html);
await page.setViewportSize({ width: 1920, height: 900 });
await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(outDir, 'contact-sheet.png'), fullPage: true });
await fs.writeFile(path.join(outDir, 'frames.json'), JSON.stringify({ duration, step, frames }, null, 2));
await browser.close();
console.log(JSON.stringify({ duration, frames: frames.length, outDir }, null, 2));
