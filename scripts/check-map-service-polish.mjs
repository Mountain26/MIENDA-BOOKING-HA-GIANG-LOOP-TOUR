import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';

const root=process.env.PREVIEW_URL || 'http://127.0.0.1:3103';
const dir='docs/validation/map-service-polish';
await fs.mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const errors=[];
const results={date:'2026-12-13',root,buildId:(await fs.readFile('.next/BUILD_ID','utf8')).trim(),states:[],errors};
try {
 const page=await browser.newPage({viewport:{width:390,height:844}});
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400 && !r.url().includes('favicon')) errors.push(r.status()+' '+r.url());});
 const navigate=async(path)=>{await page.goto(root+path,{waitUntil:'networkidle'});await page.locator('[data-journey-overlay]').waitFor({state:'hidden'});};
 const freeze=async(ms)=>{await page.evaluate(ms=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=ms;}),ms);};
 for(const locale of ['vi','en']) for(const width of [390,1440]) {
  await page.setViewportSize({width,height:width===390?844:1000});
  for(const service of ['combos','bus-tickets','homestays','motorbike-rentals','easy-riders','transfers']) {
   await navigate((locale==='en'?'/en':'')+'/'+service+'/');
   await freeze(10000);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),service+' overflow');
   const scene=page.locator('[data-mist-scene]');
   assert.equal(await scene.count(),1);
   const moon=await scene.locator('[data-scene-part="rising-moon"]>circle:last-child').evaluate(el=>{
    const r=el.getBoundingClientRect(), svg=el.ownerSVGElement.getBoundingClientRect();
    return {x:r.x,y:r.y,width:r.width,height:r.height,visible:r.x>=svg.x&&r.right<=svg.right&&r.y>=svg.y&&r.bottom<=svg.bottom};
   });
   assert.ok(moon.visible,service+' cropped moon '+JSON.stringify(moon));
   assert.equal(await scene.locator('[data-bird]').count(),7);
   assert.equal(await page.getByRole('button',{name:/Pause automatic|Play automatic|Dừng tự chuyển|Bật tự chuyển|Tạm dừng/}).count(),0);
   const list=page.locator('[data-card-collection]').first();
   assert.equal(await list.getAttribute('data-count'),'8');
   if(width===390){
    assert.ok(await list.locator('[data-card-viewport]').evaluate(el=>Math.abs(el.clientWidth-el.children[0].getBoundingClientRect().width)<2));
   } else {
    assert.equal(await list.locator('[data-card-item]:visible').count(),6);
    await list.getByRole('button',{name:locale==='vi'?'Tiếp':'Next',exact:true}).click();
    assert.equal(await list.locator('[data-card-item]:visible').count(),2);
   }
   assert.equal(await page.locator('[data-review-source="fictional-seed"]').count(),6);
   assert.ok((await page.locator('[data-review-section]').innerText()).includes(locale==='vi'?'hư cấu':'fictional'));
   await page.evaluate(()=>window.scrollTo(0,0));
   if(locale==='vi') await page.screenshot({path:`${dir}/${width}-${service}.png`});
   results.states.push({locale,width,service,moon,oneCardOrSixPaging:true});
  }
 }
 await page.setViewportSize({width:390,height:844});
 await navigate('/transfers/');
 const samples=[];
 await freeze(10000);
 for(const ms of [0,2200,10000]) {
  await page.locator('[data-mist-scene]').evaluate((el,ms)=>el.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=ms;}),ms);
  samples.push({ms,transform:await page.locator('[data-scene-part="rising-moon"]').evaluate(el=>getComputedStyle(el).transform)});
  await page.screenshot({path:`${dir}/moon-${ms}.png`});
 }
 results.moonRise=samples;
 await navigate('/combos/');
 const list=page.locator('[data-card-collection]').first(), rail=list.locator('[data-card-viewport]');
 await list.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
 await page.waitForTimeout(3600);
 assert.ok(await rail.evaluate(el=>el.scrollLeft>el.clientWidth*.8),'3s autoplay');
 await rail.dispatchEvent('pointerdown',{pointerId:42,pointerType:'touch'});
 await page.waitForTimeout(500);const held=await rail.evaluate(el=>el.scrollLeft);
 await page.waitForTimeout(3300);
 assert.ok(Math.abs((await rail.evaluate(el=>el.scrollLeft))-held)<2,'held rail moved');
 await page.locator('body').dispatchEvent('pointerup',{pointerId:42,pointerType:'touch'});
 await page.waitForTimeout(3600);
 assert.ok(Math.abs((await rail.evaluate(el=>el.scrollLeft))-held)>50,'release outside did not resume');
 await rail.dispatchEvent('pointerdown',{pointerId:43,pointerType:'touch'});
 await page.locator('body').dispatchEvent('pointercancel',{pointerId:43,pointerType:'touch'});
 await page.waitForTimeout(500);const cancelled=await rail.evaluate(el=>el.scrollLeft);
 await page.waitForTimeout(3600);
 assert.ok(Math.abs((await rail.evaluate(el=>el.scrollLeft))-cancelled)>50,'cancel did not resume');
 results.autoplay={threeSeconds:true,hold:true,outsideRelease:true,cancel:true};
 await page.locator('[data-review-section]').scrollIntoViewIfNeeded();
 await page.screenshot({path:`${dir}/reviews-mobile.png`});
 await page.emulateMedia({reducedMotion:'reduce'});
 await navigate('/combos/');await page.locator('[data-card-collection]').first().scrollIntoViewIfNeeded();
 await page.waitForTimeout(3400);
 assert.equal(await page.locator('[data-card-viewport]').first().evaluate(el=>el.scrollLeft),0);
 assert.equal(await page.locator('[data-mist-scene]').evaluate(el=>el.getAnimations({subtree:true}).filter(a=>a.playState==='running').length),0);
 results.reducedMotion=true;
 assert.deepEqual(errors,[]);
 await fs.writeFile(`${dir}/results.json`,JSON.stringify(results,null,2)+'\n');
 console.log(JSON.stringify({states:results.states.length,autoplay:results.autoplay,reducedMotion:true,errors}));
} finally {await browser.close();}
