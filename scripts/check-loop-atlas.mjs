import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const root=process.env.PREVIEW_URL || 'http://127.0.0.1:3103';
const dir='docs/validation/loop-atlas';await fs.mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const errors=[],states=[],routes=new Set();
try{
 const page=await browser.newPage();page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400&&!r.url().includes('favicon'))errors.push(r.status()+' '+r.url());});
 const goto=async path=>{await page.goto(root+path,{waitUntil:'networkidle'});await page.locator('[data-journey-overlay]').waitFor({state:'hidden'});await page.evaluate(()=>document.getAnimations().forEach(a=>{if(a.effect?.getTiming().iterations!==Infinity)a.finish();else a.pause();}));};
 for(const width of [1440,768,390,360])for(const locale of ['vi','en']){
  await page.setViewportSize({width,height:1000});await goto(locale==='vi'?'/':'/en/');
  const map=page.locator('#loop-map'),svg=map.locator('[data-loop-art]');await map.scrollIntoViewIfNeeded();
  const markers=map.locator('button[data-side]');assert.equal(await markers.count(),20);
  const labelBounds=await markers.evaluateAll(nodes=>nodes.map(el=>{const label=el.lastElementChild.getBoundingClientRect(),canvas=el.parentElement.getBoundingClientRect();return {name:el.lastElementChild.textContent,inside:label.left>=canvas.left&&label.right<=canvas.right};}));
  assert.ok(labelBounds.every(label=>label.inside),'labels outside canvas '+JSON.stringify(labelBounds));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'global overflow');
  for(const button of await markers.all()){
   const name=await button.locator(':scope > span').last().innerText();await button.click();
   assert.equal(await button.getAttribute('aria-pressed'),'true');assert.equal(await map.locator('h3').innerText(),name);
   const link=map.locator('a').filter({hasText:locale==='vi'?'Khám phá địa điểm':'Explore this place'});
   const href=await link.getAttribute('href');assert.ok(href.startsWith(locale==='vi'?'/travel-guide/':'/en/travel-guide/'));routes.add(href);
  }
  await markers.filter({hasText:'Phố cổ Đồng Văn'}).focus();await page.keyboard.press('Enter');assert.equal(await map.locator('h3').innerText(),'Phố cổ Đồng Văn');
  const geometry=await svg.evaluate(el=>{
   el.pauseAnimations();const path=el.querySelector('path[id$="-road"]'),vehicle=el.querySelector('[data-loop-vehicle]');const length=path.getTotalLength();const samples=[];
   for(const time of [0,9,19,31,43,57,63.8]){el.setCurrentTime(time);const point=path.getPointAtLength(length*time/64);const expected=new DOMPoint(point.x,point.y).matrixTransform(path.getCTM()),actual=new DOMPoint().matrixTransform(vehicle.getCTM());samples.push({time,distance:Math.hypot(actual.x-expected.x,actual.y-expected.y)});}
   el.setCurrentTime(3);const before=el.querySelector('[data-loop-rig]>g').transform.animVal.getItem(0).matrix.f;el.setCurrentTime(3.27);const after=el.querySelector('[data-loop-rig]>g').transform.animVal.getItem(0).matrix.f;
   return {samples,scale:el.querySelector('[data-loop-rig]').transform.baseVal.getItem(0).matrix.a,bump:Math.abs(after-before),length};
  });
  assert.ok(geometry.samples.every(s=>s.distance<1.5),'vehicle left road '+JSON.stringify(geometry));assert.ok(Math.abs(geometry.scale-.58)<.001);assert.ok(geometry.bump>1,'missing road jolt');
  await markers.first().click();
  await map.locator('details').evaluate(el=>el.open=true);assert.ok((await map.locator('details').innerText()).includes('≈ 80'));
  if(locale==='vi'){
   await svg.evaluate(el=>{el.pauseAnimations();el.setCurrentTime(19);});
   await map.screenshot({path:`${dir}/atlas-${width}.png`,animations:'disabled',style:'.travel-header,.skip-link,.travel-skip {visibility:hidden !important;}'});
   if(width===1440)for(const time of [0,9,31,43,57]){await svg.evaluate((el,t)=>{el.pauseAnimations();el.setCurrentTime(t);},time);await svg.screenshot({path:`${dir}/motion-${time}.png`,style:'.travel-header,.skip-link,.travel-skip {visibility:hidden !important;}'});}
  }
  states.push({width,locale,markers:20,keyboard:true,geometry});
 }
 for(const path of routes){const response=await fetch(root+path);assert.equal(response.status,200,path);const html=await response.text();assert.ok(html.includes('section-2'),path+' missing article sections');assert.ok(html.includes('loop-map'),path+' missing return link');}
 assert.equal(routes.size,32);
 for(const locale of ['vi','en']){
  await page.setViewportSize({width:390,height:844});await goto((locale==='vi'?'':'/en')+'/travel-guide');
  const category=page.getByRole('button',{name:locale==='vi'?'Điểm đến trên Loop':'Loop destinations',exact:true});assert.equal(await category.count(),1);await category.click();assert.ok((await page.locator('[role="status"]').first().innerText()).includes('16'));
  const title=locale==='vi'?'Sông Nho Quế: một nhánh ghé dưới chân đèo':'Nho Quế River: a separate visit below the pass';
  await page.getByRole('searchbox').fill('Nho Quế');await page.getByRole('link',{name:title,exact:true}).click();
  await page.getByRole('heading',{name:title,level:1,exact:true}).waitFor({state:'visible'});
  await page.locator('[data-journey-overlay]').waitFor({state:'hidden'});
  await page.evaluate(()=>document.getAnimations().forEach(a=>{if(a.effect?.getTiming().iterations!==Infinity)a.finish();}));
  await page.screenshot({path:`${dir}/article-${locale}-mobile.png`,fullPage:true,animations:'disabled'});
 }
 await page.emulateMedia({reducedMotion:'reduce'});await goto('/');await page.locator('#loop-map').scrollIntoViewIfNeeded();assert.equal(await page.locator('[data-loop-art]').evaluate(el=>el.animationsPaused()),true);
 assert.deepEqual(errors,[]);await fs.writeFile(`${dir}/results.json`,JSON.stringify({date:'2026-12-13',buildId:(await fs.readFile('.next/BUILD_ID','utf8')).trim(),states,articleRoutes:routes.size,reducedMotion:true,errors},null,2)+'\n');
 console.log(JSON.stringify({states:states.length,articleRoutes:routes.size,errors}));
}finally{await browser.close();}
