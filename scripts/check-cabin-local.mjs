import fs from "node:fs/promises";
import assert from "node:assert/strict";
import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";
const base = process.env.PREVIEW_URL || "http://localhost:3102";
const out = process.env.QA_OUTPUT || 'docs/research/cabin-local';
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const records = [];
const date = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
for (const width of [1440, 390, 768]) {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 1000 },
  });
  const record = { width, errors: [], failed: [] };
  records.push(record);
  page.on("pageerror", (error) => record.errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400)
      record.failed.push([response.status(), response.url()]);
  });
  await page.goto(`${base}/bus-tickets`);
  await page.locator("#cabin-title").waitFor({ state: "visible" });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator("[data-cabin-product]").count(), 2);
  await page.locator('[aria-labelledby="cabin-title"]').evaluate((el) =>
    el.getAnimations({ subtree: true }).forEach((a) => {
      a.pause();
      a.currentTime = 6000;
    }),
  );
  await page.screenshot({ path: `${out}/${width}-local-top.png` });
  const form = page.locator("#service-search");
  await form.getByRole("button", { name: "Tìm vé mẫu", exact: true }).click();
  await form.getByRole("alert").waitFor({ state: "visible" });
  await form.getByLabel("Ngày đi", { exact: true }).fill(date(10));
  await form.getByLabel("Ngày về", { exact: true }).fill(date(12));
  await form.getByLabel("Điểm đi", { exact: true }).selectOption("Hà Nội");
  await form.getByLabel("Điểm đến", { exact: true }).selectOption("Hà Giang");
  await form
    .getByRole("button", { name: "Tăng số khách", exact: true })
    .click();
  assert.equal(
    await form.getByLabel("Số khách dự kiến", { exact: true }).innerText(),
    "3",
  );
  await form.getByRole("button", { name: "Tìm vé mẫu", exact: true }).click();
  await page.waitForFunction(
    () => document.querySelectorAll("[data-cabin-product]").length === 1,
  );
  const card = page.locator("[data-cabin-product]");
  let url = await card
    .getByRole("link", { name: "Xem & chọn vé mẫu", exact: true })
    .getAttribute("href");
  assert.equal(new URL(url, base).searchParams.get("quantity"), "3");
  assert.equal(new URL(url, base).searchParams.get("mode"), "round-trip");
  const img = await card.locator("img").getAttribute("src");
  await card.getByRole("button", { name: "Ảnh xe tiếp", exact: true }).click();
  assert.notEqual(await card.locator("img").getAttribute("src"), img);
  await card.locator("summary").click();
  assert.equal(await card.locator("details").getAttribute("open"), "");
  await form.getByRole("button", { name: "Một chiều", exact: true }).click();
  assert.equal(await form.getByLabel("Ngày về", { exact: true }).count(), 0);
  await form.getByLabel("Điểm đi", { exact: true }).selectOption("");
  await form.getByRole("button", { name: "Tìm vé mẫu", exact: true }).click();
  await card
    .getByLabel("Chọn chuyến mẫu", { exact: true })
    .waitFor({ state: "visible" });
  await card
    .getByLabel("Chọn chuyến mẫu", { exact: true })
    .selectOption("night-airport");
  url = await card
    .getByRole("link", { name: "Xem & chọn vé mẫu", exact: true })
    .getAttribute("href");
  assert.equal(new URL(url, base).searchParams.get("from"), "Nội Bài");
  assert.equal(new URL(url, base).searchParams.has("end"), false);
  await card
    .getByRole("link", { name: "Xem & chọn vé mẫu", exact: true })
    .click();
  await page.waitForURL("**/bus-tickets/*");
  await page.locator("h1").waitFor({ state: "visible" });
  await page.goto(`${base}/en/bus-tickets`);
  await page.locator("#cabin-title").waitFor({ state: "visible" });
  assert.equal(await page.locator("[data-cabin-product]").count(), 2);
  await page.getByRole("button", { name: "Lowest price", exact: true }).click();
  assert.equal(
    await page
      .getByRole("button", { name: "Lowest price", exact: true })
      .getAttribute("aria-pressed"),
    "true",
  );
  record.overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > innerWidth,
  );
  assert.equal(record.overflow, false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${base}/bus-tickets`);
  await page.locator("#cabin-title").waitFor({ state: "visible" });
  assert.equal(
    await page
      .locator('[aria-labelledby="cabin-title"]')
      .evaluate(
        (el) =>
          el
            .getAnimations({ subtree: true })
            .filter((a) => a.playState === "running").length,
      ),
    0,
  );
  assert.deepEqual(record.errors, []);
  assert.deepEqual(record.failed, []);
  await page.close();
  console.log(`PASS cabin ${width}`);
}
await browser.close();
await fs.writeFile(
  `${out}/browser-smoke.json`,
  JSON.stringify({ base, date: new Date().toISOString(), records }, null, 2),
);
