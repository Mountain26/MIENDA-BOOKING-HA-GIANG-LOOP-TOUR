import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';

const out = 'docs/research/local-clouds';
await fs.mkdir(out, { recursive: true });
const html = await fs.readFile('materials_frombase/clone-taxuabooking.com.html', 'utf8');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = [];
const photo = `data:image/jpeg;base64,${(await fs.readFile('public/sites/hagiang/panorama.jpg')).toString('base64')}`;
for (const width of [1440, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 1000 }, javaScriptEnabled: false });
  // Render the saved DOM/CSS only. No scripts, source images, API or external resources.
  await page.route('**/*', route => route.abort());
  await page.setContent(html, { waitUntil: 'domcontentloaded' });
  results.push(await page.evaluate((width) => {
    const selectors = ['.tx-curtain-l', '.tx-curtain-r', '.tx-curtain-c', '.tx-cloud-drift', '.tx-cloud-bob'];
    return { width, layers: selectors.flatMap(selector => [...document.querySelectorAll(selector)].map(el => {
      const s = getComputedStyle(el), r = el.getBoundingClientRect();
      return { selector, tag: el.tagName, class: el.className, inline: el.getAttribute('style'), parent: el.parentElement.className,
        rect: { x: r.x, y: r.y, width: r.width, height: r.height },
        computed: Object.fromEntries(['position','top','left','right','width','height','filter','opacity','backgroundImage','pointerEvents','animationName','animationDuration','animationDelay','animationTimingFunction'].map(k => [k, s[k]])),
        children: [...el.children].map(c => ({ tag: c.tagName, class: c.className, inline: c.getAttribute('style'), background: getComputedStyle(c).backgroundImage })),
      };
    })) };
  }, width));
  // Research-only cloud isolation: same authorized Ha Giang photo, no source
  // image/branding/content. Source DOM/styles never enter the application.
  await page.evaluate(({ photo, width }) => {
    const curtains = document.querySelector('.tx-curtain-l').parentElement;
    const ambient = document.querySelector('.tx-cloud-drift').parentElement;
    const stage = document.createElement('main');
    stage.id = 'cloud-study';
    stage.style.cssText = `position:relative;isolation:isolate;overflow:hidden;width:100%;height:${width === 390 ? 650 : 770}px;background:#254d40 url("${photo}") 54% 48%/cover`;
    stage.append(ambient, curtains);
    document.body.replaceChildren(stage);
    document.body.style.cssText = 'margin:0;padding:0';
  }, { photo, width });
  for (const time of [0, 1, 2, 3.2, 5]) {
    await page.evaluate(time => document.getAnimations().forEach(a => { a.pause(); a.currentTime = time * 1000; }), time);
    await page.locator('#cloud-study').screenshot({ path: path.join(out, `${width}-source-clouds-${time}s.png`) });
  }
  await page.close();
}
await fs.writeFile(path.join(out, 'rendered-dom.json'), JSON.stringify(results, null, 2));
await browser.close();
console.log(results.map(r => ({ width: r.width, counts: Object.fromEntries(['.tx-curtain-l','.tx-curtain-r','.tx-curtain-c','.tx-cloud-drift','.tx-cloud-bob'].map(s => [s,r.layers.filter(l=>l.selector===s).length])) })));
