import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import { pathToFileURL } from 'node:url';
const file = pathToFileURL(
  process.env.VIDEO ||
    'C:/Users/OS/Documents/HaGiangLoopBookingTour/hagiang-booking/materials_frombase/Tà Xùa Booking_ Đặt xe cabin, homestay, combo Tà Xùa - Google Chrome 2026-12-12 01-20-28.mp4',
).href;
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto(file, { waitUntil: 'load', timeout: 60000 });
await page.waitForTimeout(1500);
const info = await page.evaluate(() => {
  const v = document.querySelector('video');
  return v
    ? { duration: v.duration, w: v.videoWidth, h: v.videoHeight, readyState: v.readyState, paused: v.paused, src: v.currentSrc }
    : { html: document.body.innerHTML.slice(0, 600), videos: document.querySelectorAll('video').length };
});
console.log(JSON.stringify(info, null, 2));
await page.screenshot({ path: 'docs/validation/sample-video/probe.png' });
await browser.close();
