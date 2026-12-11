import fs from "node:fs/promises";
import assert from "node:assert/strict";
import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";

const base = process.env.PREVIEW_URL || "http://localhost:3103";
const out = "docs/validation/materials-completion";
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const records = [];
const axe = await fs.readFile("temp/browser/node_modules/axe-core/axe.min.js", "utf8");
for (const width of [1440, 390, 768, 1920]) {
  const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 1000 } });
  const record = { width, errors: [], failed: [], states: [], accessibility: [] };
  records.push(record);
  page.on("pageerror", error => record.errors.push(error.message));
  page.on("response", response => { if (response.status() >= 400) record.failed.push([response.status(), response.url()]); });
  for (const locale of ["vi", "en"]) {
    for (const route of ["homestays", "bus-tickets", "motorbike-rentals"]) {
      const url = `${base}/${locale === "en" ? "en/" : ""}${route}`;
      await page.goto(url);
      await page.locator("h1").waitFor({ state: "visible" });
      await page.evaluate(() => document.fonts.ready);
      await page.locator("main").evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => { animation.pause(); animation.currentTime = 6000; }));
      assert.equal(await page.locator("[data-product-id]").count(), 2);
      assert.equal(await page.locator('[data-product-id] img[src*="generated"]').count(), 2);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      assert.equal(overflow, false);
      record.states.push({ locale, route, overflow, cards: 2 });
      if ([1440, 390].includes(width) && locale === "vi") {
        await page.screenshot({ path: `${out}/${width}-${route}-top.png` });
        const cards = page.locator("[data-product-id]");
        await cards.first().scrollIntoViewIfNeeded();
        await cards.first().locator("img").evaluate(img => img.decode());
        await page.screenshot({ path: `${out}/${width}-${route}-results.png` });
        await page.screenshot({ path: `${out}/${width}-${route}-full.png`, fullPage: true });
        await page.addScriptTag({ content: axe });
        const audit = await page.evaluate(async () => {
          const result = await window.axe.run(document.querySelector("main"));
          return { violations: result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })), incomplete: result.incomplete.map(v => v.id) };
        });
        record.accessibility.push({ route, ...audit });
        assert.deepEqual(audit.violations, [], `${route}: scoped accessibility findings`);
      }
    }
  }
  // A selected room survives navigation; unsupported option IDs are ignored.
  await page.goto(`${base}/homestays/nep-nui-house?option=family`);
  const room = page.getByLabel("Loại phòng / xe / gói", { exact: true });
  await room.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.querySelector('select[aria-label="Loại phòng / xe / gói"]').value === "family");
  assert.equal(await room.inputValue(), "family");
  await page.goto(`${base}/homestays/nep-nui-house?option=unknown-room`);
  await room.waitFor({ state: "visible" });
  assert.equal(await room.inputValue(), "double");
  await page.goto(base);
  await page.locator(".hero").waitFor({ state: "visible" });
  assert.equal(await page.locator("[data-cloud-edge]").count(), 1);
  assert.equal(await page.locator(".travel-brand small").innerText(), "HÀ GIANG, VIỆT NAM");
  await page.locator('#booking [role="tab"]').nth(2).click();
  assert.equal(await page.locator('#booking [role="tab"]').nth(2).getAttribute("aria-selected"), "true");
  assert.deepEqual(record.errors, []);
  assert.deepEqual(record.failed, []);
  await page.close();
  console.log(`PASS materials ${width}`);
}
const request = await browser.newContext();
const sitemap = await request.request.get(`${base}/sitemap.xml`);
assert.equal(sitemap.status(), 200);
const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
for (const url of urls) assert.equal((await request.request.get(`${base}${url}`)).status(), 200, url);
const manifest = JSON.parse(await fs.readFile("public/sites/hagiang/generated/manifest.json", "utf8"));
for (const asset of manifest.assets) assert.equal((await request.request.get(`${base}/sites/hagiang/generated/${asset.file}`)).status(), 200);
await browser.close();
await fs.writeFile(`${out}/results.json`, JSON.stringify({ base, captured: new Date().toISOString(), sitemapUrls: urls.length, generatedAssets: manifest.assets.length, records }, null, 2));
const sources = { homestays: "stay-local", "bus-tickets": "cabin-local", "motorbike-rentals": "rental-local" };
await fs.writeFile(`${out}/comparison.html`, `<!doctype html><meta charset="utf-8"><title>New materials / Ha Giang pages</title><style>body{background:#f7f6ee;color:#183f32;font:15px system-ui;margin:24px}.pair{display:grid;grid-template-columns:1fr 1fr;gap:18px}img{width:100%}figure{margin:0 0 24px}h2{margin-top:40px}@media(max-width:700px){.pair{display:block}}</style><h1>New HTML materials / original Ha Giang adaptation</h1><p>Saved-source scripts and network blocked; contact details omitted. Source imagery/branding/inventory never imported as products. Six fictional AI placeholder images are marked and replaceable. <a href="results.json">Actual checks</a> · <a href="../../../public/sites/hagiang/generated/manifest.json">Image prompts and replacement filenames</a></p>${[1440,390].map(width => Object.entries(sources).map(([route,source]) => `<h2>${width}px · ${route}</h2><div class="pair"><figure><figcaption>Saved HTML reference</figcaption><img loading="lazy" src="../../research/${source}/${width}-top.png"></figure><figure><figcaption>Ha Giang adaptation</figcaption><img loading="lazy" src="${width}-${route}-top.png"></figure></div><p><a href="${width}-${route}-full.png">Full page</a></p><img loading="lazy" src="${width}-${route}-results.png">`).join('')).join('')}`);
