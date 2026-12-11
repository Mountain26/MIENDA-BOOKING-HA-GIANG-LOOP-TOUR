import fs from "node:fs/promises";
import assert from "node:assert/strict";
import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";

const base = process.env.PREVIEW_URL || "http://localhost:3102";
const out = process.env.QA_OUTPUT || 'docs/research/rental-local';
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const records = [];
const date = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
for (const width of [1440, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 1000 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`${base}/en/motorbike-rentals`);
  await page.locator("#rental-title").waitFor({ state: "visible" });
  const form = page.locator("#service-search");
  await form
    .getByRole("button", { name: "Find sample bikes", exact: true })
    .click();
  await form.getByRole("alert").waitFor({ state: "visible" });
  await form.getByLabel("Pickup date", { exact: true }).fill(date(3));
  await form.getByLabel("Return date", { exact: true }).fill(date(5));
  await form.getByRole("button", { name: "More bikes", exact: true }).click();
  assert.equal(
    await form.getByLabel("Bike count", { exact: true }).innerText(),
    "2",
  );
  assert.equal(
    await form
      .getByRole("button", { name: "More bikes", exact: true })
      .isDisabled(),
    true,
  );
  await form
    .getByRole("button", { name: "Plan delivery", exact: true })
    .click();
  await form
    .getByRole("button", { name: "Find sample bikes", exact: true })
    .click();
  assert.equal(await form.getByRole("alert").count(), 0);
  assert.equal(await page.locator("[data-product-id]").count(), 2);
  await form.getByRole("button", { name: "Trail", exact: true }).click();
  await page
    .getByRole("heading", { name: "No sample bike in this category" })
    .waitFor({ state: "visible" });
  await page
    .getByRole("button", { name: "Show all bikes", exact: true })
    .click();
  await page
    .getByLabel("Sort bikes", { exact: true })
    .selectOption("price-desc");
  const cards = page.locator("[data-product-id]");
  await cards.first().waitFor({ state: "visible" });
  const firstImage = await cards.first().locator("img").getAttribute("src");
  await cards
    .first()
    .getByRole("button", { name: "Next bike image", exact: true })
    .click();
  assert.notEqual(
    await cards.first().locator("img").getAttribute("src"),
    firstImage,
  );
  await cards.first().getByLabel("Add to comparison", { exact: true }).check();
  await cards.nth(1).getByLabel("Add to comparison", { exact: true }).check();
  assert.equal(await page.locator("tbody tr").count(), 2);
  await page
    .getByRole("button", { name: "Clear comparison", exact: true })
    .click();
  assert.equal(await page.locator("table").count(), 0);
  const link = cards
    .first()
    .getByRole("link", { name: "Explore bike & demo options", exact: true });
  const href = await link.getAttribute("href");
  assert(href.includes("quantity=2") && href.includes("pickup=demo-hotel"));
  await link.click();
  await page.waitForURL("**/en/motorbike-rentals/*");
  await page.locator("h1").waitFor({ state: "visible" });
  await page.goto(`${base}/motorbike-rentals`);
  await page.locator("#rental-title").waitFor({ state: "visible" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${out}/${width}-local-top.png` });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > innerWidth,
  );
  assert.equal(overflow, false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.locator("#rental-title").waitFor({ state: "visible" });
  const running = await page
    .locator('[aria-labelledby="rental-title"]')
    .evaluate(
      (el) =>
        el
          .getAnimations({ subtree: true })
          .filter((a) => a.playState === "running").length,
    );
  assert.equal(running, 0);
  assert.deepEqual(errors, []);
  records.push({
    width,
    overflow,
    runningReducedAnimations: running,
    errors,
    link: href,
  });
  await page.close();
}
await browser.close();
await fs.writeFile(
  `${out}/local-checks.json`,
  JSON.stringify({ base, records }, null, 2),
);
console.log(
  "PASS rental dates/type/quantity/pickup/sort/gallery/comparison/detail/reduced motion at1440/390",
);
