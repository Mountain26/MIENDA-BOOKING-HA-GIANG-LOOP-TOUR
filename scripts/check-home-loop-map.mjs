import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const root=process.env.PREVIEW_URL || 'http://127.0.0.1:3103';
const dir='docs/validation/map-service-polish';
await fs.mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const errors=[], states=[];
try {
 const page=await browser.newPage();page.on('pageerror',e=>errors.push(e.message));
 for(const width of [360,390,768,1440]) for(const locale of ['vi','en']) {
  await page.setViewportSize({width,height:width>=768?1000:844});
  await page.goto(root+(locale==='vi'?'/':'/en/'),{waitUntil:'networkidle'});
  await page.locator('[data-journey-overlay]').waitFor({state:'hidden'});
  await page.evaluate(()=>document.getAnimations().forEach(a=>{if(a.effect?.getTiming().iterations!==Infinity)a.finish();else a.pause();}));
  const map=page.locator('#loop-map');await map.scrollIntoViewIfNeeded();
  const svg=map.locator('svg').first();
  assert.equal(await map.locator('button').count(),8);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  for(const button of await map.locator('button').all()) {
   const name=await button.innerText();await button.click();
   assert.equal(await button.getAttribute('aria-pressed'),'true');
   assert.equal(await map.locator('h3').innerText(),name);
   const bounds=await button.boundingBox();assert.ok(bounds.width>=44&&bounds.height>=44);
  }
  await map.getByRole('button',{name:'Quản Bạ',exact:true}).focus();
  await page.keyboard.press('Enter');assert.equal(await map.locator('h3').innerText(),'Quản Bạ');
  assert.ok((await map.locator('article a').getAttribute('href')).startsWith('https://'));
  await map.getByRole('button',{name:'Km 0',exact:true}).click();
  await map.scrollIntoViewIfNeeded();
  const geometry=await svg.evaluate(el=>{
   el.pauseAnimations();el.setCurrentTime(12);
   const path=el.querySelector('path[id$="-road"]');
   const moving=el.querySelector('animateMotion').parentElement;
   const expected=path.getPointAtLength(path.getTotalLength()*12/32), m=moving.getCTM();
   const actual=new DOMPoint(0,0).matrixTransform(m);
   const p=new DOMPoint(expected.x,expected.y).matrixTransform(path.getCTM());
   return {distance:Math.hypot(actual.x-p.x,actual.y-p.y),roadLength:path.getTotalLength()};
  });
  assert.ok(geometry.distance<1,'bike off exact road '+JSON.stringify(geometry));
  const captureOptions={style:'.travel-header { visibility:hidden !important; }',animations:'disabled'};
  if(locale==='vi')await map.screenshot({path:`${dir}/map-${width}.png`,...captureOptions});
  if(width===1440&&locale==='vi'){
   for(const time of [0,16,18,26,31]){await svg.evaluate((el,t)=>{el.pauseAnimations();el.setCurrentTime(t);},time);await map.screenshot({path:`${dir}/map-motion-${time}.png`,...captureOptions});}
   await page.setViewportSize({width:1440,height:1600});
   await page.locator('[data-review-section]').scrollIntoViewIfNeeded();
   await page.locator('[data-review-section]').screenshot({path:`${dir}/reviews-desktop.png`,...captureOptions});
   await page.setViewportSize({width:1440,height:1000});
  }
  states.push({width,locale,markers:8,keyboard:true,exactPath:geometry});
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto(root+'/',{waitUntil:'networkidle'});
 await page.locator('[data-journey-overlay]').waitFor({state:'hidden'});await page.locator('#loop-map').scrollIntoViewIfNeeded();
 assert.equal(await page.locator('#loop-map svg').first().evaluate(el=>el.animationsPaused()),true);
 assert.equal(await page.locator('#loop-map animateMotion').evaluate(el=>getComputedStyle(el.parentElement).visibility),'hidden');
 assert.deepEqual(errors,[]);
 await fs.writeFile(`${dir}/map-results.json`,JSON.stringify({date:'2026-12-13',buildId:(await fs.readFile('.next/BUILD_ID','utf8')).trim(),states,reducedMotion:true,errors},null,2)+'\n');
 console.log(JSON.stringify({states:states.length,reducedMotion:true,errors}));
} finally {await browser.close();}
