import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
const root = process.cwd();
process.env.TEMP = path.join(root, "temp");
process.env.TMP = process.env.TEMP;
const base = process.env.PREVIEW_URL || "http://localhost:3100";
const iteration = process.env.VISUAL_ITERATION || "iteration-2";
const out = path.join(root, "docs/qa/evidence", iteration);
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const report = {
  base,
  iteration,
  date: new Date().toISOString(),
  states: [],
  errors: [],
  tests: [],
  accessibility: [],
};
const routes = [
  "/",
  "/tours",
  "/combos",
  "/bus-tickets",
  "/homestays",
  "/motorbike-rentals",
  "/easy-riders",
  "/transfers",
];
const future = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
async function wheel(page, target) {
  const delta = target - (await page.evaluate(() => scrollY)),
    steps = Math.ceil(Math.abs(delta) / 200);
  for (let n = 0; n < steps; n++) {
    await page.mouse.wheel(0, delta / steps);
    await page.waitForTimeout(90);
  }
  await page.waitForTimeout(900);
}
async function snap(page, width, route, state) {
  const file = `${width}-${route === "/" ? "home" : route.replaceAll("/", "_").replace(/^_/, "")}-${state}.png`;
  await page.screenshot({ path: path.join(out, file) });
  report.states.push({
    width,
    route,
    state,
    file,
    scrollY: await page.evaluate(() => scrollY),
    at: new Date().toISOString(),
  });
}
try {
  for (const width of process.env.VISUAL_WIDTHS ? process.env.VISUAL_WIDTHS.split(",").map(Number) : [1440, 390, 768]) {
    console.log(`Visual reconstruction ${width}`);
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 1000 },
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => report.errors.push(e.message));
    for (const route of width === 768
      ? ["/", "/combos", "/homestays", "/motorbike-rentals"]
      : routes) {
      await page.goto(base + route, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(180);
      await snap(page, width, route, "initial");
      await page.waitForTimeout(3700);
      await snap(page, width, route, "settled");
      assert.equal(
        await page.locator('[data-navigation="mienda-shared"]').count(),
        1,
      );
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
        `${route} ${width} overflow`,
      );
      assert.equal(
        await page
          .locator("header")
          .first()
          .innerText()
          .then((t) => t.includes("MIENDA")),
        true,
      );
      if (route !== "/") {
        const stage = page.locator("[data-service]");
        const marker = page.locator('[data-art-part="vehicle"]').first();
        const startTransform = (await marker.count())
          ? await marker.evaluate((e) => getComputedStyle(e).transform)
          : null;
        await page.waitForTimeout(4300);
        await snap(page, width, route, "story-8s");
        const laterTransform = (await marker.count())
          ? await marker.evaluate((e) => getComputedStyle(e).transform)
          : null;
        if (startTransform !== null) {
          const running=await marker.evaluate(e=>e.getAnimations().some(a=>a.playState==="running"));
          assert.ok(running,`${route} has an independent running timeline (dwell is intentional)`);
          report.tests.push({route,width,stationarySamples:{startTransform,laterTransform,dwell:startTransform===laterTransform}});
        }
        await stage
          .getByRole("button", { name: "Tạm dừng chuyển động", exact: true })
          .click();
        await page.waitForTimeout(100);
        const before = await stage.evaluate((e) =>
          e
            .getAnimations({ subtree: true })
            .map((a) => ({
              name: a.animationName,
              time: a.currentTime,
              playState: a.playState,
            })),
        );
        await page.waitForTimeout(350);
        const after = await stage.evaluate((e) =>
          e
            .getAnimations({ subtree: true })
            .map((a) => ({
              name: a.animationName,
              time: a.currentTime,
              playState: a.playState,
            })),
        );
        assert.deepEqual(before, after, "Pause freezes all scene loops");
        await stage
          .getByRole("button", { name: "Tiếp tục chuyển động", exact: true })
          .click();
        await stage
          .getByRole("button", { name: "Xem lại minh họa", exact: true })
          .click();
        assert.equal(
          await stage
            .getByRole("button", { name: "Xem lại minh họa", exact: true })
            .evaluate((e) => e === document.activeElement),
          true,
        );
        const searchTop = await page
          .locator("#service-search")
          .evaluate((e) => e.getBoundingClientRect().top + scrollY);
        await wheel(page, searchTop - 95);
        await snap(page, width, route, "search");
        const group = page.locator('[data-discovery] [role="group"]');
        if (await group.count()) {
          await group.first().getByRole("button").last().click();
          await snap(page, width, route, "alternate-mode");
        }
        const cardsTop = await page
          .locator("#catalog-title")
          .evaluate((e) => e.getBoundingClientRect().top + scrollY);
        await wheel(page, cardsTop - 135);
        await snap(page, width, route, "cards");
        if (width === 1440) {
          await page.locator("[data-product-id]").first().hover();
          await page.waitForTimeout(750);
          await snap(page, width, route, "hover");
        }
        const faq = page.locator("main details").last();
        await faq.locator("summary").click();
        await snap(page, width, route, "faq");
      } else {
        if (width < 900) {
          await page
            .getByRole("button", { name: "Mở menu", exact: true })
            .click();
          await snap(page, width, route, "menu");
          await page.keyboard.press("Escape");
        }
        await wheel(page, 650);
        assert.equal(
          await page.locator("[data-navigation]").getAttribute("data-scrolled"),
          "true",
        );
      }
      report.tests.push({
        width,
        route,
        navigation: 1,
        overflow: false,
        narrative: "Visible animated stage; controls checked where present",
      });
    }
    for (const route of [
      "/en/tours/loop-3-ngay",
      "/en/travel-guide",
      "/en/about",
      "/en/contact",
      "/en/booking-lookup",
      "/en/demo-admin",
    ]) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      assert.equal(await page.locator("[data-navigation]").count(), 1);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
      );
      await snap(page, width, route, "page");
    }
    await context.close();
  }
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto(base + "/en/bus-tickets", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Round trip", exact: true }).click();
  const form = page.locator("#service-search");
  await form.locator("input[type=date]").first().fill(future(10));
  await form.locator("input[type=date]").last().fill(future(12));
  await form.locator("input[type=number]").fill("2");
  await form.locator("button[type=submit]").click();
  await page.locator("[data-product-id] h3 a").first().click();
  await page.locator("#booking-request").waitFor();
  assert.equal(
    await page.getByLabel("Start date", { exact: true }).inputValue(),
    future(10),
  );
  assert.equal(
    await page.getByLabel("End date", { exact: true }).inputValue(),
    future(12),
  );
  assert.equal(
    await page.getByLabel("Journey type", { exact: true }).inputValue(),
    "round-trip",
  );
  report.tests.push({
    searchHandoff:
      "dates,quantity and roundtrip preserved from listing to request",
  });
  await context.close();
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 1000 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    for (const route of routes.slice(1)) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      assert.equal(
        await page
          .locator("[data-service]")
          .evaluate(
            (e) =>
              e
                .getAnimations({ subtree: true })
                .filter((a) => a.playState === "running").length,
          ),
        0,
      );
      const vehicle=page.locator('[data-art-part="vehicle"]');
      if(await vehicle.count()) {
        const geometry=await vehicle.first().evaluate(e=>{const r=e.getBoundingClientRect();const s=e.closest('[data-service]').getBoundingClientRect();return {width:r.width,height:r.height,visibleWidth:Math.max(0,Math.min(r.right,s.right)-Math.max(r.left,s.left)),visibleHeight:Math.max(0,Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top))};});
        assert.ok(geometry.visibleWidth>geometry.width*.75&&geometry.visibleHeight>geometry.height*.75,`Reduced vehicle must retain structural SVG placement ${route} ${width}`);
        report.tests.push({route,width,reducedGeometry:geometry});
      }
      await snap(page, width, route, "reduced");
    }
    await context.close();
  }
  assert.deepEqual(report.errors, []);
  report.passed = true;
} catch (error) {
  report.passed = false;
  report.failure = error.stack;
  process.exitCode = 1;
  console.error(error);
} finally {
  await fs.writeFile(
    path.join(out, "results.json"),
    JSON.stringify(report, null, 2),
  );
  await browser.close();
}
console.log(`Visual reconstruction checks ${report.passed ? "PASS" : "FAIL"}`);
