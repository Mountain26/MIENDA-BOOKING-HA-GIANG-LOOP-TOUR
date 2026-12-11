import fs from "node:fs/promises";
import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";
const out = "docs/research/cabin-local";
await fs.mkdir(out, { recursive: true });
const file = (await fs.readdir("materials_frombase")).find(
  (name) => name.startsWith("Xe cabin") && name.endsWith(".html"),
);
const html = await fs.readFile(`materials_frombase/${file}`, "utf8");
const browser = await chromium.launch({ channel: "chrome", headless: true });
const results = [];
for (const width of [1440, 390]) {
  const page = await browser.newPage({
    viewport: { width, height: 1000 },
    javaScriptEnabled: false,
  });
  await page.route("**/*", (route) => route.abort());
  await page.setContent(html, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => {
    document
      .querySelectorAll('footer, a[href^="tel:"], a[href^="mailto:"]')
      .forEach((el) => {
        el.style.visibility = "hidden";
      });
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    while (walker.nextNode()) {
      if (walker.currentNode.parentElement?.closest("script, style")) continue;
      walker.currentNode.textContent = walker.currentNode.textContent
        .replace(/(?:\+84|0)(?:[\s.-]?\d){8,10}\b/g, "[contact omitted]")
        .replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, "[contact omitted]");
    }
    document.getAnimations().forEach((animation) => {
      animation.pause();
      animation.currentTime = 6000;
    });
  });
  results.push(
    await page.evaluate(
      (width) => ({
        width,
        text: document.body.innerText,
        headings: [...document.querySelectorAll("h1,h2,h3")].map((e) => ({
          tag: e.tagName,
          text: e.textContent,
        })),
        controls: [...document.querySelectorAll("input,button,select")].map(
          (e) => ({
            tag: e.tagName,
            type: e.type,
            label: e.getAttribute("aria-label"),
            text: e.textContent,
            placeholder: e.getAttribute("placeholder"),
          }),
        ),
        animations: document
          .getAnimations()
          .map((a) => ({
            name: a.animationName,
            timing: a.effect.getTiming(),
          })),
      }),
      width,
    ),
  );
  await page.screenshot({ path: `${out}/${width}-top.png` });
  await page.screenshot({ path: `${out}/${width}-full.png`, fullPage: true });
  await page.close();
}
await browser.close();
await fs.writeFile(
  `${out}/observations.json`,
  JSON.stringify(results, null, 2),
);
console.log(results[0].text.slice(0, 13000));
