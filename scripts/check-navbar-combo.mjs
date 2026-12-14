import fs from "node:fs/promises";
import assert from "node:assert/strict";
import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";

const base = process.env.PREVIEW_URL || "http://localhost:3102";
const out = "docs/validation/navbar-combo";
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const results = [];
for (const width of [360, 390, 768, 1100, 1440, 1920]) {
  const context = await browser.newContext({
    viewport: { width, height: width <= 390 ? 844 : 1000 },
  });
  const page = await context.newPage();
  const record = { width, errors: [], failed: [] };
  results.push(record);
  page.on("pageerror", (e) => record.errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) record.failed.push([r.status(), r.url()]);
  });
  await page.goto(base);
  await page.evaluate(() => document.fonts.ready);
  const header = page.locator(".travel-header");
  await header.waitFor({ state: "visible" });
  record.header = await header.evaluate((el) => ({
    height: el.getBoundingClientRect().height,
    background: getComputedStyle(el).backgroundColor,
  }));
  assert.equal(record.header.height, 70);
  if (width > 1100) {
    const nav = page.locator(".travel-nav");
    assert.equal(await nav.locator(":scope > a").count(), 6);
    const guides = nav.locator("summary").filter({ hasText: "Cẩm nang" });
    await guides.click();
    await nav
      .getByRole("link", { name: "Cẩm nang Hà Giang", exact: true })
      .waitFor({ state: "visible" });
    await guides.press("Escape");
    assert.equal(
      await guides.evaluate(
        (el) => document.activeElement === el && !el.parentElement.open,
      ),
      true,
    );
    await nav.locator("summary").filter({ hasText: "Về chúng tôi" }).click();
    await nav
      .getByRole("link", { name: "Câu chuyện của chúng tôi", exact: true })
      .click();
    await page.waitForURL("**/about");
    await page.goto(base);
  } else {
    await page.getByRole("button", { name: "Mở menu", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Điều hướng di động" });
    await dialog.waitFor({ state: "visible" });
    assert.equal(await dialog.locator("nav a").count(), 12);
    await page.keyboard.press("Escape");
    assert(
      await page
        .getByRole("button", { name: "Mở menu", exact: true })
        .evaluate((el) => document.activeElement === el),
    );
  }
  await page.locator(".travel-header-actions summary").click();
  await page.getByRole("link", { name: "English", exact: true }).click();
  await page.waitForURL("**/en");
  await page.locator(".travel-header-actions summary").click();
  await page.getByRole("link", { name: "Tiếng Việt", exact: true }).click();
  await page.waitForURL(base + "/");
  assert.equal(
    await page
      .getByRole("button", { name: /Xem lại hành trình|Tạm dừng chuyển động/ })
      .count(),
    0,
  );
  const journey = page.locator("#hanh-trinh");
  await journey.scrollIntoViewIfNeeded();
  await page.waitForTimeout(100);
  record.journeyLoop = await journey.evaluate((el) => {
    const drive = el
      .getAnimations({ subtree: true })
      .find((a) => a.animationName.includes("scene-drive"));
    const timing = drive.effect.getTiming();
    drive.pause();
    drive.currentTime = 8000;
    const first = getComputedStyle(drive.effect.target).transform;
    drive.currentTime = 8000 + Number(timing.duration);
    return {
      duration: timing.duration,
      infinite: timing.iterations === Infinity,
      first,
      next: getComputedStyle(drive.effect.target).transform,
      iteration: drive.effect.getComputedTiming().currentIteration,
    };
  });
  assert(record.journeyLoop.infinite);
  assert.equal(record.journeyLoop.first, record.journeyLoop.next);
  assert.equal(record.journeyLoop.iteration, 1);
  record.overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > innerWidth,
  );
  assert.equal(record.overflow, false);
  if ([1440, 390].includes(width))
    await journey.screenshot({ path: `${out}/${width}-journey.png` });
  await page.goto(`${base}/combos`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
  if ([1440, 390].includes(width)) {
    const comboScene = page.locator('[aria-labelledby="combo-title"]');
    for (const time of [5, 10, 20, 29]) {
      await comboScene.evaluate((el, time) => el.getAnimations({ subtree: true }).forEach(animation => { animation.pause(); animation.currentTime = time * 1000; }), time);
      await comboScene.screenshot({ path: `${out}/${width}-combo-scene-${time}s.png` });
    }
    await comboScene.evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => { animation.pause(); animation.currentTime = 10000; }));
    await page.screenshot({ path: `${out}/${width}-combo-top.png` });
    await page.screenshot({
      path: `${out}/${width}-combo-full.png`,
      fullPage: true,
    });
  }
  record.comboOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > innerWidth,
  );
  assert.equal(record.comboOverflow, false);
  const form = page.locator("#service-search");
  await form
    .getByRole("button", { name: "Tìm combo mẫu", exact: true })
    .click();
  await form.getByRole("alert").waitFor({ state: "visible" });
  const futureDate = (offset) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  await form
    .getByLabel("Ngày đi (lên xe)", { exact: true })
    .fill(futureDate(10));
  await form
    .getByLabel("Ngày về dự kiến", { exact: true })
    .fill(futureDate(13));
  const nightSummary = await form.locator("ol").innerText();
  await form.getByRole("button", { name: /Chuyến sáng/ }).click();
  assert.notEqual(await form.locator("ol").innerText(), nightSummary);
  await form
    .getByRole("button", { name: "Tăng người lớn", exact: true })
    .click();
  assert.equal(
    await form.getByLabel("Số người lớn", { exact: true }).innerText(),
    "3",
  );
  await form
    .getByRole("button", { name: "Giảm người lớn", exact: true })
    .click();
  await form
    .getByRole("button", { name: "Tìm combo mẫu", exact: true })
    .click();
  assert.equal(await form.getByRole("alert").count(), 0);
  assert.equal(await page.locator("[data-product-id]").count(), 2);
  await page
    .getByLabel("Sắp xếp combo", { exact: true })
    .selectOption("price-desc");
  const first = page.locator("[data-product-id]").first();
  const firstImg = await first.locator("img").getAttribute("src");
  await first.getByRole("button", { name: "Ảnh tiếp", exact: true }).click();
  assert.notEqual(await first.locator("img").getAttribute("src"), firstImg);
  await first.locator("summary").click();
  assert.equal(await first.locator("details").getAttribute("open"), "");
  await page.locator("aside").getByLabel("Đồng Văn", { exact: true }).check();
  assert.equal(await page.locator("[data-product-id]").count(), 1);
  await page.getByRole("button", { name: "Xóa bộ lọc", exact: true }).click();
  assert.equal(await page.locator("[data-product-id]").count(), 2);
  record.comboLoop = await page
    .locator('[data-combo-part="bus"]')
    .evaluate((el) => {
      const animation = el.getAnimations()[0];
      const timing = animation.effect.getTiming();
      animation.pause();
      animation.currentTime = 8000;
      const first = getComputedStyle(el).transform;
      animation.currentTime = 8000 + Number(timing.duration);
      return {
        duration: timing.duration,
        infinite: timing.iterations === Infinity,
        first,
        next: getComputedStyle(el).transform,
      };
    });
  assert(record.comboLoop.infinite);
  assert.equal(record.comboLoop.first, record.comboLoop.next);
  await page
    .locator("[data-product-id]")
    .first()
    .getByRole("link", { name: "Xem combo", exact: true })
    .click();
  await page.waitForURL("**/combos/*");
  await page.locator("h1").waitFor({ state: "visible" });
  assert.equal(await page.locator("h1").count(), 1);
  await page.goto(`${base}/en/combos`);
  await page.locator("h1").waitFor({ state: "visible" });
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${base}/combos`);
  assert.equal(
    await page
      .locator('[data-combo-part="bus"]')
      .evaluate((el) => el.getAnimations().length),
    0,
  );
  assert.equal(
    await page
      .locator("[data-cloud-ambient]")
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
  await context.close();
  console.log(`PASS ${width}`);
}
await browser.close();
await fs.writeFile(
  `${out}/results.json`,
  JSON.stringify({ base, date: new Date().toISOString(), results }, null, 2),
);
await fs.writeFile(
  `${out}/comparison.html`,
  `<!doctype html><meta charset="utf-8"><title>Navbar, combo and clouds</title><style>body{font:15px system-ui;background:#f8faf5;color:#194332;margin:24px}img{max-width:100%}.pair{display:grid;grid-template-columns:1fr 1fr;gap:20px}figure{margin:0 0 25px}h2{margin-top:35px}@media(max-width:700px){.pair{display:block}}</style><h1>Navbar / combo / cloud revision</h1><h2>Navbar reference and new navigation</h2><p>Original brand retained; lookup replaces the source account entry because this project has no customer login.</p><p>Historical navbar reference removed during the owner-authorized repository cleanup on 2026-12-14.</p><img src="1920-navbar.png">${[1440, 390].map((w) => `<h2>${w}px combo — saved HTML / Ha Giang adaptation</h2><div class="pair"><figure><figcaption>Source, scripts and network blocked</figcaption><img src="../../research/combo-local/${w}-top.png"></figure><figure><figcaption>Local adaptation</figcaption><img src="${w}-combo-top.png"></figure></div><p><a href="${w}-combo-full.png">Full local page</a></p><h2>${w}px clouds</h2><div class="pair">${[1, 2, 5].map((t) => `<figure><figcaption>${t}s</figcaption><img src="${w}-home-${t}s.png"></figure>`).join("")}<figure><figcaption>Journey without pause/replay controls</figcaption><img src="${w}-journey.png"></figure></div>`).join("")}<p><a href="results.json">Browser measurements</a></p>`,
);
