import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";

const root = process.cwd();
process.env.TEMP = path.join(root, "temp");
process.env.TMP = process.env.TEMP;
const base = process.env.PREVIEW_URL || "http://localhost:3101";
const out = path.join(root, "docs/validation/motion-revision");
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const report = {
  base,
  date: new Date().toISOString(),
  viewports: [],
  errors: [],
  failedAssets: [],
  tests: [],
};
const future = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
async function wheelTo(page, locator) {
  const target = await locator.evaluate(
    (e) => e.getBoundingClientRect().top + scrollY - 100,
  );
  const delta = target - (await page.evaluate(() => scrollY));
  const steps = Math.ceil(Math.abs(delta) / 250);
  for (let n = 0; n < steps; n++) {
    await page.mouse.wheel(0, delta / steps);
    await page.waitForTimeout(70);
  }
  await page.waitForTimeout(250);
}
try {
  for (const width of [1440, 390, 360]) {
    console.log(`Validating ${width}`);
    const context = await browser.newContext({
      viewport: { width, height: width > 1000 ? 1000 : 844 },
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => report.errors.push(e.message));
    page.on("response", (r) => {
      if (
        r.status() >= 400 &&
        ["image", "font", "script", "stylesheet"].includes(
          r.request().resourceType(),
        )
      )
        report.failedAssets.push(r.url());
    });
    await page.addInitScript(() => {
      window.__cls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries())
          if (!e.hadRecentInput) window.__cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(base, { waitUntil: "domcontentloaded" });
    const widget = page.locator("#booking");
    assert.equal(
      await widget.evaluate((e) => getComputedStyle(e).opacity),
      "1",
      "Booking panel never waits for entrance animation",
    );
    await widget.getByRole("tab", { name: "Xe cabin", exact: true }).click();
    await page.waitForFunction(
      () =>
        document
          .querySelector('#booking [role="tab"][aria-selected="true"]')
          ?.textContent.includes("Xe cabin"),
      null,
      { timeout: 2000 },
    );
    assert.equal(
      await widget
        .getByRole("tab", { name: "Xe cabin", exact: true })
        .getAttribute("aria-selected"),
      "true",
    );
    await page.waitForTimeout(3600);
    const geometry = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      cls: window.__cls,
      hero: document.querySelector(".hero").getBoundingClientRect().height,
      widgetTop:
        document.querySelector("#booking").getBoundingClientRect().top +
        scrollY,
    }));
    assert.equal(geometry.overflow, false);
    assert.ok(geometry.cls < 0.01);
    report.viewports.push({ width, ...geometry });
    if (width === 1440 || width === 390) {
      for (const [name, count, end, from] of [
        ["Tour Hà Giang", 2, false, null],
        ["Xe cabin", 2, false, "Hà Nội"],
        ["Homestay", 1, true, "Du Già"],
        ["Thuê xe máy", 2, true, null],
        ["Xe đưa đón", 1, false, "Nội Bài → Hà Giang"],
        ["Combo", 2, true, null],
      ]) {
        await widget.getByRole("tab", { name, exact: true }).click();
        if (from) await widget.locator("select").selectOption(from);
        await widget
          .getByLabel("Ngày bắt đầu", { exact: true })
          .fill(future(14));
        if (end)
          await widget
            .getByLabel("Ngày kết thúc", { exact: true })
            .fill(future(16));
        await widget.locator('button[type="submit"]').click();
        await page.locator(".search-results").waitFor();
        assert.equal(
          await page.locator(".search-results .product-card").count(),
          count,
          `${name} results ${width}`,
        );
      }
      await page.getByRole("button", { name: "Đóng kết quả tìm kiếm" }).click();
      await page.addScriptTag({
        path: path.join(root, "temp/browser/node_modules/axe-core/axe.min.js"),
      });
      const heroAxe = await page.evaluate(async () => {
        const r = await window.axe.run(document.querySelector(".hero"), {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
        });
        return {
          violations: r.violations,
          incomplete: r.incomplete.map((x) => x.id),
        };
      });
      assert.equal(
        heroAxe.violations.length,
        0,
        JSON.stringify(heroAxe.violations),
      );
      const axe = await page.evaluate(async () => {
        const r = await window.axe.run(document.querySelector("#booking"), {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
        });
        return {
          violations: r.violations,
          incomplete: r.incomplete.map((x) => x.id),
        };
      });
      assert.equal(axe.violations.length, 0, JSON.stringify(axe.violations));
      report.tests.push({
        width,
        booking: "All six local mock modes pass; dates relative to run date",
        axe,
        heroAxe,
      });
      const scene = page.locator("#hanh-trinh");
      await wheelTo(page, scene);
      await page.getByRole("button", { name: "Chiều về", exact: true }).click();
      assert.equal(
        await page
          .locator('ol[aria-label="Lịch trình mẫu chiều về"] li')
          .count(),
        4,
      );
      await page.getByRole("button", { name: "Chiều đi", exact: true }).click();
      const replay = page.getByRole("button", {
        name: "Xem lại hành trình",
        exact: true,
      });
      await replay.click();
      assert.equal(
        await replay.evaluate((e) => document.activeElement === e),
        true,
        "Replay retains focus",
      );
      const bus = page.locator('[data-scene-part="bus"]'),
        person = page.locator('[data-scene-part="passenger-1"]');
      const samples = [];
      const t0 = Date.now();
      for (const at of [1000, 3600, 5200, 8500, 11000, 18000]) {
        await page.waitForTimeout(Math.max(0, at - (Date.now() - t0)));
        samples.push({
          at,
          scrollY: await page.evaluate(() => scrollY),
          busX: await bus.evaluate((e) => e.getBoundingClientRect().x),
          person: await person.evaluate((e) => ({
            opacity: getComputedStyle(e).opacity,
            transform: getComputedStyle(e).transform,
          })),
          door: await page
            .locator('[data-scene-part="door"]')
            .evaluate((e) => getComputedStyle(e).transform),
        });
      }
      assert.ok(
        samples[1].busX > samples[0].busX + 20,
        "Bus approaches without scrolling",
      );
      assert.ok(
        Math.abs(samples[2].busX - samples[3].busX) < 2,
        "Bus stops during disembarkation",
      );
      assert.equal(
        samples[3].person.opacity,
        "1",
        "Passenger appears during dwell",
      );
      assert.notEqual(
        samples[3].person.transform,
        samples[4].person.transform,
        "Passenger walks toward lodge",
      );
      assert.ok(
        samples[5].busX > samples[3].busX + 30,
        "Bus departs after passengers",
      );
      assert.equal(
        new Set(samples.map((x) => x.scrollY)).size,
        1,
        "Narrative time independent of scroll",
      );
      await page
        .getByRole("button", { name: "Tạm dừng chuyển động", exact: true })
        .click();
      const paused = await bus.evaluate((e) => getComputedStyle(e).transform);
      await page.waitForTimeout(400);
      assert.equal(
        await bus.evaluate((e) => getComputedStyle(e).transform),
        paused,
        "Pause freezes narrative",
      );
      await page
        .getByRole("button", { name: "Tiếp tục chuyển động", exact: true })
        .click();
      const initialShift = await scene.evaluate((e) =>
        e.style.getPropertyValue("--scene-shift"),
      );
      await page.mouse.wheel(0, -450);
      await page.waitForTimeout(250);
      const nextShift = await scene.evaluate((e) =>
        e.style.getPropertyValue("--scene-shift"),
      );
      if (width === 390)
        assert.equal(nextShift, "0px", "Mobile parallax disabled");
      else
        assert.notEqual(
          initialShift,
          nextShift,
          "Desktop parallax responds to wheel input",
        );
      const sceneAxe = await page.evaluate(async () => {
        const r = await window.axe.run(document.querySelector("#hanh-trinh"), {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
        });
        return {
          violations: r.violations,
          incomplete: r.incomplete.map((x) => x.id),
        };
      });
      assert.equal(
        sceneAxe.violations.length,
        0,
        JSON.stringify(sceneAxe.violations),
      );
      const frameSample = await page.evaluate(
        () =>
          new Promise((resolve) => {
            const intervals = [];
            let last = performance.now();
            const start = last;
            const tick = (now) => {
              intervals.push(now - last);
              last = now;
              if (now - start < 1000) requestAnimationFrame(tick);
              else {
                intervals.sort((a, b) => a - b);
                resolve({
                  samples: intervals.length,
                  medianMs: intervals[Math.floor(intervals.length * 0.5)],
                  p95Ms: intervals[Math.floor(intervals.length * 0.95)],
                });
              }
            };
            requestAnimationFrame(tick);
          }),
      );
      await page.mouse.wheel(0, -4000);
      await page.waitForTimeout(350);
      assert.equal(await scene.getAttribute("data-active"), "false");
      assert.equal(
        await scene.evaluate(
          (e) =>
            e
              .getAnimations({ subtree: true })
              .filter((a) => a.playState === "running").length,
        ),
        0,
        "Scene loops pause offscreen",
      );
      report.tests.push({
        width,
        sequence: samples,
        sceneAxe,
        frameSample,
        offscreen: "All scene loops paused",
      });
    }
    await context.close();
  }
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: width > 1000 ? 1000 : 844 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: "networkidle" });
    assert.equal(
      await page
        .locator(".hero-line>span")
        .first()
        .evaluate((e) => getComputedStyle(e).opacity),
      "1",
    );
    await page.screenshot({
      path: path.join(out, `${width}-reduced-hero.png`),
    });
    await wheelTo(page, page.locator("#hanh-trinh"));
    const running = await page
      .locator("#hanh-trinh")
      .evaluate(
        (e) =>
          e
            .getAnimations({ subtree: true })
            .filter((a) => a.playState === "running").length,
      );
    assert.equal(running, 0);
    assert.equal(
      await page
        .locator('[data-scene-part="passenger-1"]')
        .evaluate((e) => getComputedStyle(e).opacity),
      "1",
    );
    await page.screenshot({
      path: path.join(out, `${width}-reduced-journey.png`),
    });
    report.tests.push({
      width,
      reduced:
        "Static readable hero and parked bus/people; no running scene animations",
    });
    await context.close();
  }
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.failedAssets, []);
  report.passed = true;
} catch (error) {
  report.passed = false;
  report.failure = error.stack;
  process.exitCode = 1;
  console.error(error);
} finally {
  await fs.writeFile(
    path.join(out, "browser-results.json"),
    JSON.stringify(report, null, 2),
  );
  await browser.close();
}
console.log(`Motion revision validation: ${report.passed ? "PASS" : "FAIL"}`);
