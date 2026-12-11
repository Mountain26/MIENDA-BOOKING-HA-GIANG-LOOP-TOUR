import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";

const root = process.cwd();
process.env.TEMP = path.join(root, "temp");
process.env.TMP = process.env.TEMP;
const out = path.join(root, "docs/validation/phase1");
await fs.mkdir(out, { recursive: true });
const base = process.env.PREVIEW_URL || "http://localhost:3101";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const report = {
  base,
  recordedAt: new Date().toISOString(),
  viewports: [],
  interactions: [],
  errors: [],
  failedAssets: [],
  externalRequests: [],
  accessibility: [],
  motion: {},
};
process.on("uncaughtException", async (error) => {
  report.validationFailure = error.message;
  await fs.writeFile(
    path.join(out, "browser-results.json"),
    JSON.stringify(report, null, 2),
  );
  console.error(error);
  await browser.close();
  process.exitCode = 1;
});
async function context(options = {}) {
  const c = await browser.newContext(options);
  const page = await c.newPage();
  page.on("pageerror", (e) => report.errors.push(e.message));
  page.on("response", (r) => {
    if (
      r.status() >= 400 &&
      ["image", "font", "stylesheet", "script"].includes(
        r.request().resourceType(),
      )
    )
      report.failedAssets.push({ url: r.url(), status: r.status() });
  });
  page.on("request", (r) => {
    if (!r.url().startsWith(base) && /^https?:/.test(r.url()))
      report.externalRequests.push(r.url());
  });
  await page.addInitScript(() => {
    window.__homepageCLS = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (!entry.hadRecentInput) window.__homepageCLS += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  return { c, page };
}
async function wheelTo(page, y) {
  const now = await page.evaluate(() => scrollY),
    delta = y - now,
    steps = Math.ceil(Math.abs(delta) / 250);
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, delta / steps);
    await page.waitForTimeout(85);
  }
  await page.waitForTimeout(1000);
}
async function shoot(page, name) {
  await page.screenshot({ path: path.join(out, `${name}.png`) });
}
for (const viewport of [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 1000 },
  { width: 1920, height: 1080 },
]) {
  console.log(`Checking ${viewport.width}×${viewport.height}`);
  const { c, page } = await context({ viewport });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(3000);
  assert.equal(await page.locator("h1").count(), 1, "One semantic H1");
  const initial = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > innerWidth,
    cls: window.__homepageCLS,
    heroFont: getComputedStyle(document.querySelector("h1")).fontFamily,
  }));
  assert.equal(initial.overflow, false, `No overflow ${viewport.width}`);
  await shoot(page, `${viewport.width}-hero`);
  if (viewport.width === 390 || viewport.width === 1440) {
    const height = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    let next = 600;
    for (let i = 0; i < 100; i++) {
      const y = await page.evaluate(() => scrollY);
      if (y + viewport.height >= height - 2) break;
      await page.mouse.wheel(0, 260);
      await page.waitForTimeout(160);
      if (y >= next) next += 800;
    }
    await page.waitForTimeout(1200);
    await wheelTo(page, 0);
    await page.screenshot({
      path: path.join(out, `${viewport.width}-fullpage.png`),
      fullPage: true,
    });
    for (const [id, label] of [
      ["booking", "widget"],
      ["journey", "journey"],
      ["featured", "services"],
      ["guides", "guides"],
      ["faq", "faq"],
    ]) {
      const y = await page
        .locator(`#${id}`)
        .evaluate((e) => e.getBoundingClientRect().top + scrollY - 100);
      await wheelTo(page, y);
      await shoot(page, `${viewport.width}-${label}`);
    }
  }
  if (viewport.width === 390) {
    await page.getByRole("button", { name: "Mở menu", exact: true }).click();
    await shoot(page, "390-menu");
    const dialog = page.getByRole("dialog", { name: "Điều hướng di động" });
    assert.equal(await dialog.isVisible(), true);
    await dialog.getByRole("link", { name: "Homestay", exact: true }).click();
    assert.equal(await dialog.isVisible(), false);
    assert.equal(
      await page
        .locator("#booking")
        .getByRole("tab", { name: "Homestay", exact: true })
        .getAttribute("aria-selected"),
      "true",
    );
    await page.getByRole("button", { name: "Mở menu", exact: true }).click();
    await page.keyboard.press("Escape");
    assert.equal(
      await page
        .getByRole("button", { name: "Mở menu", exact: true })
        .evaluate((e) => document.activeElement === e),
      true,
      "Menu Escape returns focus",
    );
    report.interactions.push(
      "Mobile menu category selection, Escape and focus return",
    );
  }
  if (viewport.width === 1440) {
    const widget = page.locator("#booking");
    await widget
      .getByRole("tab", { name: "Tour Hà Giang", exact: true })
      .focus();
    await page.keyboard.press("End");
    assert.equal(
      await widget
        .getByRole("tab", { name: "Combo", exact: true })
        .getAttribute("aria-selected"),
      "true",
    );
    await page.keyboard.press("Home");
    assert.equal(
      await widget
        .getByRole("tab", { name: "Tour Hà Giang", exact: true })
        .getAttribute("aria-selected"),
      "true",
    );
    report.interactions.push("Tablist Home/End keyboard navigation");
    for (const [name, expected, end, from] of [
      ["Tour Hà Giang", 2, false, null],
      ["Xe cabin", 2, false, "Hà Nội"],
      ["Homestay", 1, true, "Du Già"],
      ["Thuê xe máy", 2, true, null],
      ["Xe đưa đón", 1, false, "Nội Bài → Hà Giang"],
      ["Combo", 2, true, null],
    ]) {
      await widget.getByRole("tab", { name, exact: true }).click();
      if (from) await widget.locator('select[name="from"]').selectOption(from);
      await widget
        .locator('input[aria-label="Ngày bắt đầu"]')
        .fill("2027-01-15");
      if (end)
        await widget
          .locator('input[aria-label="Ngày kết thúc"]')
          .fill("2027-01-17");
      await widget.locator('button[type="submit"]').click();
      await page.locator(".search-results").waitFor();
      assert.equal(
        await page.locator(".search-results .product-card").count(),
        expected,
        `${name} mock results`,
      );
    }
    report.interactions.push(
      "All six booking modes: required dates, end dates, origin/location filtering and local results",
    );
    await widget.getByRole("tab", { name: "Xe cabin", exact: true }).click();
    await widget.locator('select[name="from"]').selectOption("Hà Giang");
    await widget.locator('button[type="submit"]').click();
    assert.equal(await page.locator(".empty-results").count(), 1);
    report.interactions.push("Empty state for unsupported bus origin");
    await page.getByRole("button", { name: "Đóng kết quả tìm kiếm" }).click();
    const featured = page.locator("#featured");
    await featured
      .getByRole("button", { name: "Homestay", exact: true })
      .click();
    assert.equal(await featured.locator(".product-card").count(), 2);
    await featured.getByRole("button", { name: "Tất cả", exact: true }).click();
    assert.equal(await featured.locator(".product-card").count(), 6);
    report.interactions.push("Featured category filters");
    await featured
      .getByRole("button", { name: "Nếp Núi House", exact: true })
      .click();
    const modal = page.getByRole("dialog");
    await modal.waitFor();
    await modal.locator('input[type="date"]').fill("2027-01-15");
    await modal.getByRole("combobox").selectOption("3");
    await modal.locator('input[type="number"]').fill("2");
    assert.match(
      await modal.locator(".preview-total>strong").innerText(),
      /2\.600\.000/,
    );
    await modal.getByRole("button", { name: "Xác nhận đặt thử" }).click();
    await page.getByRole("heading", { name: "Đã hoàn tất đặt thử." }).waitFor();
    await shoot(page, "desktop-mock-confirmation");
    await page.getByRole("button", { name: "Tiếp tục khám phá" }).click();
    report.interactions.push(
      "Mock booking: stay room/night calculation and non-transactional confirmation",
    );
    const guide = page.locator("#guides h3 button").first();
    await guide.click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");
    assert.equal(
      await guide.evaluate((e) => document.activeElement === e),
      true,
    );
    report.interactions.push("Guide preview and modal focus return");
    const summary = page.locator("#faq summary").first();
    await summary.click();
    assert.equal(await summary.evaluate((e) => e.parentElement.open), true);
    await summary.focus();
    await page.keyboard.press("Enter");
    assert.equal(await summary.evaluate((e) => e.parentElement.open), false);
    report.interactions.push("Native FAQ pointer/keyboard disclosure");
    await page.getByRole("button", { name: "Chiều về", exact: true }).click();
    assert.equal(
      await page
        .locator('ol[aria-label="Lịch trình mẫu chiều về"] li')
        .first()
        .locator("span")
        .nth(1)
        .innerText(),
      "Hà Giang",
    );
    report.interactions.push(
      "Mock journey direction updates semantic route stops",
    );
    const scene = page.locator("#hanh-trinh");
    const top = await scene.evaluate(
      (e) => e.getBoundingClientRect().top + scrollY,
    );
    await wheelTo(page, top - viewport.height * 0.65 + 100);
    const before = await scene.evaluate((e) =>
      getComputedStyle(e).getPropertyValue("--scene-shift"),
    );
    await page.mouse.wheel(0, 90);
    await page.waitForTimeout(300);
    const after = await scene.evaluate((e) =>
      getComputedStyle(e).getPropertyValue("--scene-shift"),
    );
    assert.notEqual(before, after);
    report.motion.parallax = { before, after };
    const readVehicle = () =>
      page.evaluate(() => {
        const a = document
          .getAnimations()
          .find((a) => a.animationName?.includes("scene-drive"));
        return a
          ? {
              playState: getComputedStyle(a.effect.target).animationPlayState,
              transform: getComputedStyle(a.effect.target).transform,
            }
          : null;
      });
    const animation = await readVehicle();
    let next = animation;
    for (let i = 0; i < 16 && next?.transform === animation?.transform; i++) {
      await page.waitForTimeout(800);
      next = await readVehicle();
    }
    assert.equal(animation?.playState, "running");
    assert.notEqual(animation?.transform, next?.transform);
    report.motion.vehicle = {
      before: animation?.transform,
      after: next?.transform,
    };
    await wheelTo(page, 0);
    const paused = await page.evaluate(() => {
      const a = document
        .getAnimations()
        .find((a) => a.animationName?.includes("scene-drive"));
      return a ? getComputedStyle(a.effect.target).animationPlayState : null;
    });
    assert.equal(paused, "paused");
    report.motion.offscreenPaused = true;
    await page.addScriptTag({
      path: path.join(root, "temp/browser/node_modules/axe-core/axe.min.js"),
    });
    const axe = await page.evaluate(async () => {
      const result = await window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21aa", "best-practice"],
        },
      });
      return {
        violations: result.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            summary: n.failureSummary,
          })),
        })),
        passes: result.passes.length,
        incomplete: result.incomplete.map((i) => i.id),
      };
    });
    report.accessibility.push({ viewport: viewport.width, ...axe });
  }
  const anchors = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"]')]
      .map((e) => e.getAttribute("href"))
      .filter(
        (href) => href.length > 1 && !document.getElementById(href.slice(1)),
      ),
  );
  assert.deepEqual(anchors, [], "All homepage navigation anchors exist");
  const final = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > innerWidth,
    brokenVisibleImages: [...document.images]
      .filter((i) => {
        const r = i.getBoundingClientRect();
        return (
          r.top < innerHeight &&
          r.bottom > 0 &&
          (!i.complete || !i.naturalWidth)
        );
      })
      .map((i) => i.currentSrc),
  }));
  assert.equal(final.overflow, false);
  assert.deepEqual(final.brokenVisibleImages, []);
  report.viewports.push({ ...viewport, ...initial });
  await c.close();
}
const { c, page } = await context({
  viewport: { width: 390, height: 844 },
  reducedMotion: "reduce",
});
await page.goto(base, { waitUntil: "networkidle" });
await shoot(page, "390-reduced-motion");
assert.equal(await page.locator("h1").isVisible(), true);
assert.equal(
  await page
    .locator(".hero-line>span")
    .first()
    .evaluate((e) => getComputedStyle(e).transform),
  "none",
);
const running = await page.evaluate(
  () =>
    document.getAnimations().filter((a) => a.playState === "running").length,
);
assert.equal(running, 0);
report.motion.reducedMotion = { runningAnimations: running, heroVisible: true };
await c.close();
await fs.writeFile(
  path.join(out, "browser-results.json"),
  JSON.stringify(report, null, 2),
);
await browser.close();
assert.deepEqual(report.errors, [], "No page errors");
assert.deepEqual(report.failedAssets, [], "No failed assets");
assert.deepEqual(report.externalRequests, [], "No external runtime requests");
assert.equal(
  report.accessibility.reduce((n, a) => n + a.violations.length, 0),
  0,
  "No axe violations",
);
console.log("Homepage browser validation passed.");
