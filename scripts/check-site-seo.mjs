import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
const root = process.cwd();
process.env.TEMP = path.join(root, "temp");
process.env.TMP = process.env.TEMP;
const base = process.env.PREVIEW_URL || "http://localhost:3101";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
const report = { base, pages: [], passed: false };
try {
  for (const url of [
    "/",
    "/en",
    "/tours/loop-3-ngay",
    "/en/travel-guide/lich-trinh-3-ngay",
  ]) {
    await page.goto(base + url, { waitUntil: "networkidle" });
    const data = await page.evaluate(() => ({
      title: document.title,
      canonical: document
        .querySelector("link[rel=canonical]")
        ?.getAttribute("href"),
      alternates: [
        ...document.querySelectorAll("link[rel=alternate][hreflang]"),
      ].map((e) => ({
        lang: e.getAttribute("hreflang"),
        href: e.getAttribute("href"),
      })),
      robots: document.querySelector("meta[name=robots]")?.content,
      og: document.querySelector('meta[property="og:image"]')?.content,
      structured: [
        ...document.querySelectorAll('script[type="application/ld+json"]'),
      ].map((e) => JSON.parse(e.textContent)["@type"]),
    }));
    assert.ok(data.title.includes("MIENDA"));
    assert.equal(new URL(data.canonical).pathname, url);
    assert.equal(data.alternates.length, 2);
    assert.ok(data.robots.includes("noindex"));
    assert.ok(data.og);
    if (url.includes("/travel-guide/"))
      assert.ok(data.structured.includes("Article"));
    report.pages.push({ url, ...data });
  }
  const og = await page.request.get(base + "/opengraph-image");
  assert.equal(og.status(), 200);
  assert.match(og.headers()["content-type"], /image\/png/);
  report.ogStatus = og.status();
  report.passed = true;
} catch (error) {
  report.failure = error.stack;
  process.exitCode = 1;
  console.error(error);
} finally {
  await fs.writeFile(
    path.join(root, process.env.QA_OUTPUT || "docs/validation/full-site", "seo-results.json"),
    JSON.stringify(report, null, 2),
  );
  await browser.close();
}
console.log(
  `SEO metadata/alternates/noindex/structured data/OG image: ${report.passed ? "PASS" : "FAIL"}`,
);
