import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";
import fs from "node:fs/promises";
import path from "node:path";
const root = process.cwd();
process.env.TEMP = path.join(root, "temp");
process.env.TMP = process.env.TEMP;
const phase = process.env.CAPTURE_PHASE || "before",
  base = process.env.PREVIEW_URL || "http://localhost:3101";
const out = path.join(root, "docs/validation/motion-revision", phase);
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const records = [];
for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 390, height: 844 },
]) {
  console.log(`Capturing ${phase} ${viewport.width}`);
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const record = { viewport, base, states: [] };
  records.push(record);
  async function snap(label) {
    const file = `${viewport.width}-${label}.png`;
    await page.screenshot({ path: path.join(out, file) });
    record.states.push({
      label,
      file,
      scrollY: await page.evaluate(() => scrollY),
      at: new Date().toISOString(),
    });
  }
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(150);
  await snap("hero-entry");
  await page.waitForTimeout(700);
  await snap("hero-early");
  await page.waitForTimeout(2800);
  await snap("hero-settled");
  const widget = page.locator("#booking");
  const y = await widget.evaluate(
    (e) => e.getBoundingClientRect().top + scrollY - 100,
  );
  const steps = Math.ceil(y / 240);
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, y / steps);
    await page.waitForTimeout(110);
  }
  await page.waitForTimeout(350);
  await snap("booking");
  const scene = page.locator("#hanh-trinh");
  const sceneY = await scene.evaluate(
    (e) => e.getBoundingClientRect().top + scrollY - 100,
  );
  const delta = sceneY - (await page.evaluate(() => scrollY));
  const sceneSteps = Math.ceil(Math.abs(delta) / 240);
  for (let i = 0; i < sceneSteps; i++) {
    await page.mouse.wheel(0, delta / sceneSteps);
    await page.waitForTimeout(110);
  }
  await page.waitForTimeout(300);
  if (phase === "after") {
    await page
      .getByRole("button", { name: "Xem lại hành trình", exact: true })
      .click();
  }
  await snap("journey-entry");
  await page.waitForTimeout(3300);
  await snap("journey-arrival");
  await page.waitForTimeout(5000);
  await snap("journey-stop");
  await page.waitForTimeout(phase === "after" ? 9500 : 6500);
  await snap("journey-departure");
  record.scene = await scene.evaluate((e) => ({
    active: e.dataset.active,
    phase: e.dataset.phase || null,
    height: e.getBoundingClientRect().height,
  }));
  record.overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > innerWidth,
  );
  await fs.writeFile(
    path.join(out, "captures.json"),
    JSON.stringify(records, null, 2),
  );
  await context.close();
}
await browser.close();
console.log(`Saved ${phase} screenshots.`);
