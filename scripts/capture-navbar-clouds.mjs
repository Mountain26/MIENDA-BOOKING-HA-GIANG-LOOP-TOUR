import fs from "node:fs/promises";
import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";

const out = process.env.CAPTURE_OUTPUT || "docs/validation/navbar-combo";
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
for (const width of [1920, 1440, 390]) {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 1000 },
  });
  await page.goto(process.env.PREVIEW_URL || "http://localhost:3102");
  await page.evaluate(() => document.fonts.ready);
  await page
    .locator("header.travel-header")
    .screenshot({ path: `${out}/${width}-navbar.png` });
  for (const time of [1, 2, 5]) {
    await page.locator(".hero").evaluate(
      (el, time) =>
        el.getAnimations({ subtree: true }).forEach((a) => {
          a.pause();
          a.currentTime = time * 1000;
        }),
      time,
    );
    await page.screenshot({ path: `${out}/${width}-home-${time}s.png` });
  }
  await page.close();
}
await browser.close();
