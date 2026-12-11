import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
const root = process.cwd();
process.env.TEMP = path.join(root, "temp");
process.env.TMP = process.env.TEMP;
const base = process.env.PREVIEW_URL || "http://localhost:3101";
const out = path.join(root, "docs/validation/full-site");
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const logs = [];
if (!process.env.SKIP_CAPTURE) {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 1000 },
    });
    const page = await context.newPage();
    for (const service of [
      "tours",
      "homestays",
      "motorbike-rentals",
      "combos",
    ]) {
      await page.goto(`${base}/${service}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(2000);
      const target = await page
        .locator("#catalog-title")
        .evaluate((e) => e.getBoundingClientRect().top + scrollY - 145);
      const steps = Math.ceil(target / 230);
      for (let n = 0; n < steps; n++) {
        await page.mouse.wheel(0, target / steps);
        await page.waitForTimeout(110);
      }
      await page.waitForTimeout(1200);
      const file = `${width}-${service}-results.png`;
      await page.screenshot({ path: path.join(out, file) });
      logs.push({
        width,
        path: `/${service}`,
        file,
        scrollY: await page.evaluate(() => scrollY),
      });
    }
    for (const [url, label] of [
      ["/tours/loop-3-ngay", "tour-full"],
      ["/travel-guide/lich-trinh-3-ngay", "article-full"],
    ]) {
      await page.goto(base + url, { waitUntil: "networkidle" });
      await page.waitForTimeout(500);
      await page.screenshot({
        path: path.join(out, `${width}-${label}.png`),
        fullPage: true,
      });
    }
    await context.close();
  }
  await fs.writeFile(
    path.join(out, "visual-captures.json"),
    JSON.stringify(
      { base, recordedAt: new Date().toISOString(), states: logs },
      null,
      2,
    ),
  );
}
const ref = "../../research/animation-evidence/screenshots/";
let sections = "";
for (const width of [1440, 390]) {
  const kind = width === 1440 ? "desktop" : "mobile";
  for (const [label, state, reference] of [
    ["Homepage composition", "home-vi", `home-${kind}-load-6s.png`],
    [
      "Service landscape and booking form",
      "combos",
      `combo-${kind}-load-6s.png`,
    ],
  ]) {
    const cols = [
      ["Retained audit", ref + reference],
      ...(state === "home-vi"
        ? [
            [
              "Previous scoped homepage",
              `../motion-revision/after/${width}-hero-settled.png`,
            ],
          ]
        : []),
      ["Current Booking Ha Giang Loop", `${width}-${state}.png`],
    ];
    sections += `<section id="comparison-${width}-${state}"><h2>${width}px · ${label}</h2><p>Compare hierarchy, layering and booking prominence. Original branding/artwork differs deliberately. Reference routes and local structures are not pixel replicas; these settled screenshots do not establish exact motion timing.</p><div class="grid" style="grid-template-columns:repeat(${cols.length},1fr)">${cols.map(([caption, src]) => `<figure><figcaption>${caption}</figcaption><a href="${src}"><img src="${src}" alt="${caption}: ${label} at ${width}px"></a></figure>`).join("")}</div></section>`;
  }
  sections += `<section><h2>${width}px · Local results, details and English UI</h2><div class="grid local">${["tours-results", "homestays-results", "motorbike-rentals-results", "combos-results", "tour-detail", "home-en", "lookup", "admin", "guides", "reduced-journey"].map((state) => `<figure><figcaption>${state}</figcaption><a href="${width}-${state}.png"><img loading="lazy" src="${width}-${state}.png" alt="Local ${state} ${width}px"></a></figure>`).join("")}</div><p><a href="${width}-tour-full.png">Full tour page</a> · <a href="${width}-article-full.png">Full guide article</a></p></section>`;
}
await fs.writeFile(
  path.join(out, "comparison.html"),
  `<!doctype html><html lang="en"><meta charset="utf-8"><title>Booking Ha Giang Loop — full-site comparison</title><style>*{box-sizing:border-box}body{font:15px/1.6 system-ui;background:#eeecdf;color:#183e30;padding:25px;margin:0}h1{font-size:30px}section{margin:40px 0 70px}h2{font-size:22px}p{max-width:1100px}.grid{display:grid;gap:18px}.local{grid-template-columns:repeat(3,1fr)}figure{margin:0}figcaption{font-size:12px;font-weight:700;padding:9px 0}img{display:block;width:100%;border:1px solid #bfccb2}a{color:inherit}</style><h1>Booking Ha Giang Loop · Full-site visual validation</h1><p>Retained public frontend evidence informs patterns. No reference logo, illustrations, customer content or audio is served in the application. Current screenshots are real local production captures at 1440×1000 and390×844; also see768/1920 screenshots and browser-results.json. Local inventories and requests remain synthetic.</p>${sections}</html>`,
);
const page = await browser.newPage({ viewport: { width: 1536, height: 1100 } });
await page.goto(pathToFileURL(path.join(out, "comparison.html")).href);
for (const id of [
  "comparison-1440-home-vi",
  "comparison-390-home-vi",
  "comparison-1440-combos",
  "comparison-390-combos",
]) {
  const section = page.locator(`#${id}`);
  await section
    .locator("img")
    .evaluateAll(async (images) => Promise.all(images.map((i) => i.decode())));
  await section.screenshot({ path: path.join(out, `${id}.png`) });
}
await browser.close();
console.log(
  "Saved production results/detail captures and audit comparison gallery.",
);
