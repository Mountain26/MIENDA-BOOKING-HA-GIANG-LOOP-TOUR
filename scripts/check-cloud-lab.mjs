import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';

const base = process.env.PREVIEW_URL || 'http://localhost:3102';
const out = process.env.CLOUD_OUTPUT || 'docs/validation/cloud-lab';
const sourceClouds = path.relative(out, 'docs/research/local-clouds').split(path.sep).join('/');
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const records = [];
const times = [0, 1, 2, 3.2, 5];
for (const width of [1440, 390, 768, 1920]) {
  const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 1000 } });
  await context.addInitScript(() => {
    window.cloudCLS = 0;
    new PerformanceObserver(list => list.getEntries().forEach(e => { if (!e.hadRecentInput) window.cloudCLS += e.value; })).observe({ type: 'layout-shift', buffered: true });
  });
  const page = await context.newPage();
  const errors = [], failed = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) failed.push([r.status(), r.url()]); });
  const record = { width, errors, failed, samples: [] };
  records.push(record);
  await page.goto(`${base}/cloud-lab`);
  await page.evaluate(() => document.fonts.ready);
  await page.locator('[data-lab-scene="effects"] img').evaluate(img => img.decode());
  for (const time of times) {
    await page.getByRole('button', { name: `${time}s`, exact: true }).click();
    const measured = await page.locator('[data-lab-scene="effects"]').evaluate(el => ({
      animations: el.getAnimations({ subtree: true }).map(a => ({ name: a.animationName, time: a.currentTime, state: a.playState })),
      curtain: [...el.querySelectorAll('[data-curtain]')].map(c => ({ layer: c.dataset.curtain, opacity: getComputedStyle(c).opacity, visibility: getComputedStyle(c).visibility, transform: getComputedStyle(c).transform })),
    }));
    assert(measured.animations.every(a => a.state === 'paused' && Math.abs(a.time - time * 1000) < 1));
    if (time === 5) assert(measured.curtain.every(c => c.visibility === 'hidden'));
    record.samples.push({ time, ...measured });
    if ([1440, 390].includes(width)) await page.locator('[data-lab-scene="effects"]').screenshot({ path: path.join(out, `${width}-${time}s.png`) });
  }
  await page.getByRole('button', { name: 'So sánh / Compare', exact: true }).click();
  assert.equal(await page.locator('[data-lab-scene="plain"]').count(), 1);
  await page.getByRole('button', { name: '5s', exact: true }).click();
  if ([1440, 390].includes(width)) await page.screenshot({ path: path.join(out, `${width}-comparison.png`), fullPage: true });
  await page.getByRole('button', { name: 'Phát lại / Replay', exact: true }).click();
  assert(await page.getByRole('button', { name: 'Phát lại / Replay', exact: true }).evaluate(el => el === document.activeElement));
  await page.waitForTimeout(3600);
  const clouds = () => page.locator('[data-cloud-ambient]').evaluate(el => [...el.children].map(c => ({ x: c.getBoundingClientRect().x, y: c.firstElementChild.getBoundingClientRect().y, transform: getComputedStyle(c).transform, bob: getComputedStyle(c.firstElementChild).transform })));
  record.stationaryA = await clouds();
  if ([1440, 390].includes(width)) await page.locator('[data-lab-scene="effects"]').screenshot({ path: path.join(out, `${width}-stationary-a.png`) });
  await page.waitForTimeout(1800);
  record.stationaryB = await clouds();
  assert.notDeepEqual(record.stationaryA, record.stationaryB);
  if ([1440, 390].includes(width)) await page.locator('[data-lab-scene="effects"]').screenshot({ path: path.join(out, `${width}-stationary-b.png`) });
  await page.getByRole('button', { name: 'Tạm dừng / Pause', exact: true }).click();
  const frozen = await clouds();
  await page.waitForTimeout(300);
  assert.deepEqual(await clouds(), frozen);
  record.labOverflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  assert.equal(record.labOverflow, false);

  // Real home controls stay usable even at the beginning of the curtain animation.
  await page.goto(base);
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.hero').evaluate(el => el.getAnimations({ subtree: true }).forEach(a => { a.pause(); a.currentTime = 0; }));
  const tab = page.locator('#booking [role="tab"]').nth(1);
  await tab.click();
  assert.equal(await tab.getAttribute('aria-selected'), 'true');
  await tab.press('Home');
  assert.equal(await page.locator('#booking [role="tab"]').first().getAttribute('aria-selected'), 'true');
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator('.hero [data-cloud-curtain]').evaluate(el => el.getAnimations({ subtree: true }).forEach(a => { a.pause(); a.currentTime = 5000; }));
  await page.locator('.hero').evaluate(el => el.getAnimations({ subtree: true }).filter(a => !a.effect.target.closest('[data-cloud-curtain]')).forEach(a => { a.pause(); a.currentTime = 5000; }));
  if ([1440, 390].includes(width)) await page.screenshot({ path: path.join(out, `${width}-home.png`) });
  record.home = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth > innerWidth, cls: window.cloudCLS,
    curtain: [...document.querySelectorAll('[data-curtain]')].map(el => ({ opacity: getComputedStyle(el).opacity, visibility: getComputedStyle(el).visibility, pointerEvents: getComputedStyle(el).pointerEvents })),
    navigation: document.querySelectorAll('header nav a').length,
  }));
  assert.equal(record.home.overflow, false);
  assert(record.home.curtain.every(c => c.visibility === 'hidden' && c.pointerEvents === 'none'));
  assert(record.home.navigation > 0);
  // Ordinary click on the hero CTA verifies decorative layers do not intercept it.
  await page.locator('.hero-cta').click();
  assert.equal(new URL(page.url()).hash, '#booking');
  if (width <= 768) {
    await page.getByRole('button', { name: 'Mở menu', exact: true }).click();
    await page.getByRole('dialog', { name: 'Điều hướng di động' }).waitFor({ state: 'visible' });
    await page.keyboard.press('Escape');
    assert(await page.getByRole('button', { name: 'Mở menu', exact: true }).evaluate(el => document.activeElement === el));
  } else {
    await page.getByRole('navigation', { name: 'Điều hướng chính', exact: true }).locator('summary').filter({ hasText: 'Cẩm nang' }).click();
    await page.getByRole('navigation', { name: 'Điều hướng chính', exact: true }).getByRole('link', { name: 'Cẩm nang Hà Giang', exact: true }).click();
    await page.waitForURL('**/travel-guide');
    assert.equal(new URL(page.url()).pathname, '/travel-guide');
  }
  await page.goto(`${base}/en`);
  assert.equal(await page.locator('[data-cloud-curtain]').count(), 1);
  await context.close();

  const reduced = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
  const rp = await reduced.newPage();
  for (const route of ['/cloud-lab', '/']) {
    await rp.goto(`${base}${route}`);
    assert.equal(await rp.locator('[data-cloud-curtain]').evaluate(el => getComputedStyle(el).display), 'none');
    assert.equal(await rp.locator('[data-cloud-ambient]').evaluate(el => el.getAnimations({ subtree: true }).filter(a => a.playState === 'running').length), 0);
    if (route === '/cloud-lab') {
      await rp.getByRole('button', { name: 'Phát lại / Replay', exact: true }).click();
      assert.equal(await rp.locator('[data-cloud-ambient]').evaluate(el => el.getAnimations({ subtree: true }).length), 0);
      if ([1440, 390].includes(width)) await rp.locator('[data-lab-scene="effects"]').screenshot({ path: path.join(out, `${width}-reduced.png`) });
    }
  }
  record.reducedMotion = 'pass';
  assert.deepEqual(errors, []);
  assert.deepEqual(failed, []);
  await reduced.close();
  console.log(`PASS ${width}`);
}
await browser.close();
await fs.writeFile(path.join(out, 'results.json'), JSON.stringify({ base, captured: new Date().toISOString(), method: 'WAAPI currentTime frozen samples; stationary samples use real time at fixed scroll', records }, null, 2));
await fs.writeFile(path.join(out, 'comparison.html'), `<!doctype html><meta charset="utf-8"><title>Cloud lab evidence</title><style>body{margin:24px;background:#f7f6ee;color:#163e2e;font:16px system-ui}section{display:flex;gap:16px;flex-wrap:wrap}figure{margin:0 0 24px;width:min(46%,720px)}img{width:100%}a{color:inherit}</style><h1>Cloud lab — frozen timeline samples</h1><p>Same authorized Ha Giang image, original gradients. Samples use paused animation currentTime, not elapsed screenshot time. Stationary A/B show real-time drift without scroll. <a href="results.json">Measurements</a></p>${[1440,390].map(width=>`<h2>${width}px</h2><section>${[...times.map(t=>`${t}s`),'stationary-a','stationary-b','comparison','home','reduced'].map(label=>`<figure><figcaption>${width} — ${label}</figcaption><a href="${width}-${label}.png"><img loading="lazy" src="${width}-${label}.png"></a></figure>`).join('')}</section>`).join('')}`);
await fs.appendFile(path.join(out, 'comparison.html'), `<h2>Saved HTML cloud study / original implementation</h2><p>Research-only source clouds isolated on the same authorized Ha Giang photo; no source hero image or branding. Source stage and lab have different heights and overlays, so compare softness and opening shape, not pixel alignment.</p>${[1440,390].map(width => times.map(time => `<h3>${width}px · ${time}s</h3><section><figure><figcaption>Saved HTML cloud layers</figcaption><img loading="lazy" src="${sourceClouds}/${width}-source-clouds-${time}s.png"></figure><figure><figcaption>Original Ha Giang implementation</figcaption><img loading="lazy" src="${width}-${time}s.png"></figure></section>`).join('')).join('')}`);
console.log('Cloud lab captures and checks complete.');
