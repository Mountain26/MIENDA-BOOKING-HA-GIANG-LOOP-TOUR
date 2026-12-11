import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import ts from "typescript";

const root = process.cwd();
process.env.TEMP = path.join(root, "temp");
process.env.TMP = process.env.TEMP;
const base = process.env.PREVIEW_URL || "http://localhost:3101";
const out = path.join(root, process.env.QA_OUTPUT || "docs/validation/full-site");
await fs.mkdir(out, { recursive: true });
const source = await fs.readFile(
  path.join(root, "src/lib/travel/catalog.ts"),
  "utf8",
);
const { outputText } = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
});
const { catalog, services } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);
const browser = await chromium.launch({ channel: "chrome", headless: true });
const report = {
  base,
  recordedAt: new Date().toISOString(),
  pages: [],
  flows: [],
  errors: [],
  failedAssets: [],
  externalRequests: [],
  accessibility: [],
};
const future = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const image = async (page, name) =>
  page.screenshot({ path: path.join(out, `${name}.png`) });
async function axe(page, label, selector = "#page-content") {
  await page.addScriptTag({
    path: path.join(root, "temp/browser/node_modules/axe-core/axe.min.js"),
  });
  const result = await page.evaluate(async (selector) => {
    const r = await window.axe.run(
      document.querySelector(selector) || document,
      { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] } },
    );
    return {
      violations: r.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          summary: n.failureSummary,
        })),
      })),
      incomplete: r.incomplete.map((v) => v.id),
    };
  }, selector);
  report.accessibility.push({ label, ...result });
}
async function open(page, url) {
  const response = await page.goto(base + url, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200, url);
  await page.waitForTimeout(100);
  assert.equal(await page.locator("h1").count(), 1, `One H1 ${url}`);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
    `No overflow ${url} ${page.viewportSize().width}`,
  );
  const lang = url === "/en" || url.startsWith("/en/") ? "en" : "vi";
  await page.waitForFunction(
    (lang) => document.documentElement.lang === lang,
    lang,
  );
  report.pages.push({
    url,
    width: page.viewportSize().width,
    title: await page.title(),
  });
}
try {
  for (const width of process.env.QA_WIDTHS
    ? process.env.QA_WIDTHS.split(",").map(Number)
    : [1440, 390, 768, 1920]) {
    console.log(`Full-site QA ${width}`);
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 1000 },
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => report.errors.push(e.message));
    page.on("request", (r) => {
      if (/^https?:/.test(r.url()) && !r.url().startsWith(base))
        report.externalRequests.push(r.url());
    });
    page.on("response", (r) => {
      if (
        r.status() >= 400 &&
        ["font", "image", "stylesheet", "script"].includes(
          r.request().resourceType(),
        )
      )
        report.failedAssets.push({ url: r.url(), status: r.status() });
    });
    await page.addInitScript(() => {
      window.__siteCLS = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries())
          if (!e.hadRecentInput) window.__siteCLS += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await open(page, "/");
    await page.waitForTimeout(3400);
    await image(page, `${width}-home-vi`);
    const cls = await page.evaluate(() => window.__siteCLS);
    assert.ok(cls < 0.05, `Homepage CLS ${width} = ${cls}`);
    report.flows.push({ width, homeCLS: cls });
    assert.equal(
      await page
        .locator("#booking")
        .evaluate((e) => getComputedStyle(e).opacity),
      "1",
    );
    const homeTabs = page.locator('#booking [role="tab"]');
    assert.equal(await homeTabs.count(), 6);
    for (let i = 0; i < 6; i++) {
      await homeTabs.nth(i).click();
      await page.waitForTimeout(70);
      assert.equal(await homeTabs.nth(i).getAttribute("aria-selected"), "true");
    }
    await homeTabs.nth(0).focus();
    await page.keyboard.press("End");
    await page.waitForTimeout(70);
    assert.equal(await homeTabs.last().getAttribute("aria-selected"), "true");
    await page.keyboard.press("Home");
    await page.locator('#booking input[type="date"]').first().fill(future(12));
    await page.locator('#booking button[type="submit"]').click();
    await page.locator(".search-results .product-card").first().waitFor();
    assert.equal(
      await page.locator(".search-results .product-card").count(),
      2,
    );
    await page.locator(".search-results .product-card h3 a").first().click();
    await page.waitForURL(base + "/tours/loop-3-ngay");
    await open(page, "/");
    if (width < 900) {
      await page.getByRole("button", { name: "Mở menu", exact: true }).click();
      await page.getByRole("dialog").waitFor();
      await image(page, `${width}-home-menu`);
      await page.keyboard.press("Escape");
      assert.equal(
        await page
          .getByRole("button", { name: "Mở menu", exact: true })
          .evaluate((e) => e === document.activeElement),
        true,
      );
    }
    await page
      .getByRole("link", { name: "Switch to English", exact: true })
      .click();
    await page.waitForURL(base + "/en");
    await page.waitForTimeout(3300);
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    await image(page, `${width}-home-en`);
    const routeList =
      width === 1440 || width === 390
        ? services.map((s) => `/${s.key}`)
        : ["/tours", "/combos"];
    for (const url of routeList) {
      await open(page, url);
      await page.waitForTimeout(1900);
      await image(page, `${width}-${url.slice(1)}`);
      if ((width === 1440 || width === 390) && url === "/combos")
        await axe(page, `${width}-combo-list`);
    }
    await open(page, "/en/tours");
    if (width < 900) {
      await page
        .getByRole("button", { name: "Open menu", exact: true })
        .click();
      await page
        .getByRole("dialog", { name: "Mobile navigation" })
        .getByRole("link", {
          name: services.find((s) => s.key === "bus-tickets").title.en,
          exact: true,
        })
        .click();
    } else {
      await page.locator("header details summary").click();
      await page
        .locator("header details")
        .getByRole("link", {
          name: services.find((s) => s.key === "bus-tickets").title.en,
        })
        .click();
    }
    await page.waitForURL(base + "/en/bus-tickets");
    const busSearch = page.locator("#service-search");
    const route = catalog.find((p) => p.service === "bus-tickets").schedules[0];
    await busSearch
      .getByLabel("Departure location", { exact: true })
      .selectOption(route.from);
    await busSearch
      .getByLabel("Arrival location", { exact: true })
      .selectOption(route.to);
    await busSearch.locator('button[type="submit"]').click();
    await page.waitForTimeout(100);
    assert.ok((await page.locator("[data-product-id]").count()) > 0);
    await open(page, "/en/tours");
    await page
      .locator('[aria-label="Category filters"]')
      .getByRole("button", {
        name: catalog.find((p) => p.service === "tours").category.en,
        exact: true,
      })
      .click();
    await page.waitForTimeout(100);
    assert.equal(await page.locator("[data-product-id]").count(), 1);
    await page
      .getByRole("button", { name: "Clear filters", exact: true })
      .click();
    const search = page.locator("#service-search");
    await page
      .getByLabel("Sort by", { exact: true })
      .selectOption("price-desc");
    await page.waitForTimeout(100);
    const first = await page
      .locator("[data-product-id]")
      .first()
      .getAttribute("data-product-id");
    assert.equal(
      first,
      catalog
        .filter((p) => p.service === "tours")
        .sort((a, b) => b.price - a.price)[0].id,
    );
    await search
      .getByLabel("Search name / destination", { exact: true })
      .fill("zz-no-demo-match");
    await search.locator('button[type="submit"]').click();
    await page.waitForTimeout(100);
    assert.equal(await page.locator("[data-product-id]").count(), 0);
    await image(page, `${width}-empty-search`);
    await open(page, "/en/motorbike-rentals");
    await page.getByRole("checkbox").first().check();
    await page.getByRole("checkbox").nth(1).check();
    await page
      .getByRole("heading", { name: "Compare selected bikes" })
      .waitFor();
    report.flows.push({
      width,
      catalog:
        "Sort, keyword empty state, rental comparison and six homepage tabs pass",
    });
    await open(page, "/en/tours/loop-3-ngay");
    await image(page, `${width}-tour-detail`);
    const gallery = page.getByRole("button", {
      name: "Open illustrative image 1",
      exact: true,
    });
    await gallery.click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("ArrowRight");
    await image(page, `${width}-gallery`);
    await page.keyboard.press("Escape");
    assert.equal(
      await gallery.evaluate((e) => e === document.activeElement),
      true,
    );
    const booking = page.locator("#booking-request");
    await booking.locator('button[type="submit"]').click();
    assert.ok(
      await booking
        .locator('input[type="date"]')
        .evaluate((e) => !e.checkValidity()),
      "Missing date rejected",
    );
    await booking.getByLabel("Start date", { exact: true }).fill(future(14));
    await booking.getByRole("checkbox").last().check();
    await booking
      .getByRole("button", { name: "Save demo request", exact: true })
      .click();
    await booking.locator("code").waitFor();
    const reference = await booking.locator("code").innerText();
    assert.match(reference, /^DEMO-[A-F0-9]{12}$/);
    await image(page, `${width}-saved-demo`);
    const storage = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("booking-ha-giang-loop.demo.v1")),
    );
    assert.ok(
      !JSON.stringify(storage).match(
        /"(?:email|phone|name|address|passport|note)"\s*:/i,
      ),
    );
    await booking
      .getByRole("link", { name: "Look up demo", exact: true })
      .click();
    await page.getByText(reference, { exact: true }).first().waitFor();
    await page.reload({ waitUntil: "networkidle" });
    await page.getByText(reference, { exact: true }).first().waitFor();
    await image(page, `${width}-lookup`);
    await open(page, "/en/demo-admin");
    const request = page
      .locator("article")
      .filter({ hasText: reference })
      .first();
    await request.getByRole("combobox").selectOption("reviewing");
    await request
      .getByRole("button", { name: "Apply in demo", exact: true })
      .click();
    await request
      .locator('select option[value="accepted"]')
      .waitFor({ state: "attached" });
    await request.getByRole("combobox").selectOption("accepted");
    await request
      .getByRole("button", { name: "Apply in demo", exact: true })
      .click();
    await request
      .locator('select option[value="cancelled"]')
      .waitFor({ state: "attached" });
    assert.ok((await request.innerText()).includes("Accepted in demo only"));
    await image(page, `${width}-admin`);
    await page
      .getByRole("tab", { name: "Sample products", exact: true })
      .click();
    await page.getByRole("table").waitFor();
    await page.keyboard.press("End");
    await page
      .getByRole("tab", { name: "Sample suppliers", exact: true })
      .click();
    await image(page, `${width}-suppliers`);
    report.flows.push({
      width,
      booking: reference,
      flow: "Save -> reload lookup -> reviewing -> accepted in local demo only; catalog/supplier admin tabs",
    });
    await open(page, `/en/booking-lookup?ref=${reference}`);
    await page
      .getByRole("button", { name: "Cancel demo request", exact: true })
      .click();
    await page.getByText("Cancelled in demo", { exact: true }).waitFor();
    if (width === 1440 || width === 390) {
      for (const service of services) {
        const product = catalog.find((p) => p.service === service.key);
        await open(page, `/en/${product.service}/${product.slug}`);
        const form = page.locator("#booking-request");
        await form.getByLabel("Start date", { exact: true }).fill(future(20));
        if (await form.getByLabel("End date", { exact: true }).count())
          await form.getByLabel("End date", { exact: true }).fill(future(22));
        if (product.service === "transfers") {
          await form
            .getByLabel("Journey type", { exact: true })
            .selectOption("round-trip");
          await form.getByLabel("End date", { exact: true }).fill(future(22));
        }
        if (product.service === "combos") {
          await form
            .getByLabel(catalog.find((p) => p.service === "homestays").title.en)
            .check();
          await form.getByLabel("End date", { exact: true }).fill(future(22));
        }
        await form.getByRole("checkbox").last().check();
        await form
          .getByRole("button", { name: "Save demo request", exact: true })
          .click();
        await form.locator("code").waitFor();
        report.flows.push({
          width,
          service: service.key,
          saved: await form.locator("code").innerText(),
        });
      }
      await open(page, "/en/homestays/nep-nui-house");
      await axe(page, `${width}-homestay-detail`);
      for (const url of [
        "/travel-guide",
        "/travel-guide/lich-trinh-3-ngay",
        "/about",
        "/contact",
        "/faq",
        "/privacy",
        "/terms",
        "/booking-policy",
        "/booking-lookup",
      ]) {
        await open(page, url);
        if (url === "/travel-guide") await image(page, `${width}-guides`);
      }
      await page
        .getByRole("link", { name: "Switch to English", exact: true })
        .click();
      await page.waitForURL(base + "/en/booking-lookup");
      await open(page, "/en/contact");
      await page.getByRole("button", { name: "Suggest a next step" }).click();
      await page.getByRole("link", { name: "View selected service" }).waitFor();
      await open(page, "/en/faq");
      await page.locator("main summary").first().click();
      assert.equal(
        await page
          .locator("main details")
          .first()
          .evaluate((e) => e.open),
        true,
      );
      await open(page, "/en/travel-guide");
      await page.getByRole("searchbox").fill("zz-no-story");
      await page.waitForTimeout(100);
      assert.equal(await page.locator("main article").count(), 0);
      await page.getByRole("button", { name: "Reset filters" }).click();
      await page
        .getByRole("heading", { name: "Three days along the Ha Giang Loop" })
        .waitFor();
      await open(page, "/en/demo-admin");
      await axe(page, `${width}-admin`);
    }
    if (width === 1440) {
      const sitemap = await page.request.get(base + "/sitemap.xml");
      assert.equal(sitemap.status(), 200);
      const paths = [
        ...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
      ].map((m) => new URL(m[1]).pathname);
      for (const url of paths) {
        const response = await page.request.get(base + url);
        assert.equal(response.status(), 200, `Sitemap route ${url}`);
      }
      report.sitemap = { routes: paths.length, allStatus: 200 };
      assert.ok(
        (await (await page.request.get(base + "/robots.txt")).text()).includes(
          "Disallow: /",
        ),
      );
      const missing = await page.goto(base + "/en/unknown-destination", {
        waitUntil: "networkidle",
      });
      assert.equal(missing.status(), 404);
      await image(page, "1440-not-found");
    }
    await context.close();
  }
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 1000 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await open(page, "/en");
    await image(page, `${width}-reduced-home`);
    await page.locator("#hanh-trinh").scrollIntoViewIfNeeded();
    assert.equal(
      await page
        .locator("#hanh-trinh")
        .evaluate(
          (e) =>
            e
              .getAnimations({ subtree: true })
              .filter((a) => a.playState === "running").length,
        ),
      0,
    );
    await image(page, `${width}-reduced-journey`);
    await open(page, "/en/combos");
    await image(page, `${width}-reduced-service`);
    await context.close();
  }
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.failedAssets, []);
  assert.deepEqual(report.externalRequests, []);
  assert.equal(
    report.accessibility.flatMap((r) => r.violations).length,
    0,
    JSON.stringify(report.accessibility.filter((r) => r.violations.length)),
  );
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
console.log(`Full-site validation: ${report.passed ? "PASS" : "FAIL"}`);
