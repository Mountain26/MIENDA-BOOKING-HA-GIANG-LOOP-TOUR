import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
process.env.TEMP = path.join(root, "temp");
process.env.TMP = process.env.TEMP;
const out = path.join(root, "docs/validation/motion-revision");
const ref = "../../research/animation-evidence/screenshots/";
const panels = [];
for (const width of [1440, 390]) {
  const kind = width === 1440 ? "desktop" : "mobile";
  const states = [
    [
      "Hero entrance",
      width === 1440
        ? "home-desktop-load-700ms.png"
        : "home-mobile-load-6s.png",
      "hero-early",
    ],
    ["Hero settled", `home-${kind}-load-6s.png`, "hero-settled"],
    [
      "Illustrated arrival",
      width === 1440 ? "detail-combo-after-3s.png" : "combo-mobile-load-6s.png",
      "journey-arrival",
    ],
    [
      "Passengers / stop",
      width === 1440 ? "combo-desktop-load-6s.png" : "combo-mobile-load-6s.png",
      "journey-stop",
    ],
    [
      "Departure",
      width === 1440
        ? "detail-combo-after-10s.png"
        : "combo-mobile-load-6s.png",
      "journey-departure",
    ],
  ];
  for (const [title, reference, state] of states) {
    for (const file of [
      path.join(
        root,
        "docs/research/animation-evidence/screenshots",
        reference,
      ),
      path.join(out, "before", `${width}-${state}.png`),
      path.join(out, "after", `${width}-${state}.png`),
    ])
      await fs.access(file);
    panels.push(
      `<section id="${width}-${state}"><h2>${width}px · ${title}</h2><p>${width === 390 ? "Mobile reference uses its retained settled state; it is not evidence of the same narrative phase. " : ""}Different routes/compositions are compared as visual-pattern references, not pixel-identical replicas. Local journey frames follow an original 24s clock. See captures.json for screenshot timestamps and scroll offsets.</p><div class="grid ${width === 390 ? "mobile" : ""}">${[
        ["Retained audit reference", ref + reference],
        ["Local before", `before/${width}-${state}.png`],
        ["Local after", `after/${width}-${state}.png`],
      ]
        .map(
          ([label, src]) =>
            `<figure><figcaption>${label}</figcaption><a href="${src}"><img src="${src}" alt="${label}: ${title}, ${width}px" /></a></figure>`,
        )
        .join("")}</div></section>`,
    );
  }
}
await fs.writeFile(
  path.join(out, "comparison.html"),
  `<!doctype html><html lang="en"><meta charset="utf-8"><title>Miền Đá — scoped motion revision</title><style>*{box-sizing:border-box}body{background:#ebe9de;color:#173d32;margin:0;padding:30px;font:15px/1.6 system-ui}h1{font-size:30px}h2{margin-bottom:5px}section{margin:35px 0 60px}p{max-width:1100px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.mobile{max-width:1218px}figure{margin:0}figcaption{font-weight:700;padding:10px 0}img{display:block;width:100%;height:auto;border:1px solid #bbc6b1}a:focus-visible{outline:3px solid #a74724}</style><h1>Miền Đá: hero and illustrated journey</h1><p>Research-only reference screenshots are retained audit evidence; no source artwork is served in the application. Before/after captures use 1440×1000 and 390×844 Chromium viewports. Requested wait times are nominal; screenshot encoding adds time. Reduced-motion screenshots and browser-results.json are adjacent.</p>${panels.join("")}</html>`,
);
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1536, height: 1100 } });
await page.goto(pathToFileURL(path.join(out, "comparison.html")).href);
await page
  .locator("img")
  .evaluateAll(async (imgs) => Promise.all(imgs.map((i) => i.decode())));
for (const id of [
  "1440-hero-settled",
  "390-hero-settled",
  "1440-journey-stop",
  "390-journey-stop",
]) {
  await page
    .locator(`[id="${id}"]`)
    .screenshot({ path: path.join(out, `comparison-${id}.png`) });
}
await browser.close();
console.log(
  "Saved reference / before / after gallery and four comparison screenshots.",
);
