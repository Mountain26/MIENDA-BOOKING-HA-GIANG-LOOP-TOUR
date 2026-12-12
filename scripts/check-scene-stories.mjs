import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
const prefix='/MIENDA-BOOKING-HA-GIANG-LOOP-TOUR';
const dir='docs/validation/scene-stories';
await fs.mkdir(dir,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{
 const url=new URL(req.url,'http://localhost');
 if(!url.pathname.startsWith(prefix+'/')){res.writeHead(404).end();return;}
 let file=path.resolve('out','.'+decodeURIComponent(url.pathname.slice(prefix.length)));
 if(file!==path.resolve('out')&&!file.startsWith(path.resolve('out')+path.sep))throw Error('outside');
 if((await fs.stat(file)).isDirectory())file=path.join(file,'index.html');
 res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');res.end(await fs.readFile(file));
}catch{res.writeHead(404).end();}});
await new Promise(r=>server.listen(3199,'127.0.0.1',r));
const root='http://127.0.0.1:3199'+prefix;
let browser;
try{
 browser=await chromium.launch({channel:'chrome',headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
 const freeze=ms=>page.evaluate(ms=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=ms}),ms);
 const states=[];const services=['combos','bus-tickets','homestays','motorbike-rentals','easy-riders','transfers'];
 let sky;
 for(const locale of ['vi','en'])for(const width of [1440,390,768,1920]){
  await page.setViewportSize({width,height:1000});
  for(const service of services){
   await page.goto(`${root}/${locale==='en'?'en/':''}${service}/`,{waitUntil:'networkidle'});
   await freeze(6000);
   const scene=page.locator('[data-mist-scene]');assert.equal(await scene.getAttribute('data-mist-scene'),service);
   assert.equal(await scene.locator('[data-cycle-seconds]').getAttribute('data-cycle-seconds'),'14');
   const colors=await scene.locator('linearGradient').first().locator('stop').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('stop-color')));
   sky??=colors;assert.deepEqual(colors,sky);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${service} ${width}: overflow`);
   const main=await page.locator('main').innerText();assert.ok(!/\b(?:demo|sample|synthetic)\b|dữ liệu mẫu|ảnh minh họa AI|MÔ PHỎNG/i.test(main),`${locale} ${service}: leftover presentation label`);
   if(service==='combos') assert.equal(await page.locator('#combo-title').evaluate(el=>getComputedStyle(el.parentElement).textAlign),'left');
   if(service==='bus-tickets') assert.equal(await scene.locator('[data-scene-part="handheld-flag"]').count(),0);
   if(service==='easy-riders') assert.equal(await scene.locator('[data-scene-part="seated-passenger"]').count(),2);
   if(locale==='vi'&&[1440,390].includes(width))await page.screenshot({path:`${dir}/${width}-${service}-handoff.png`});
   states.push({locale,width,service,sharedSky:true,cycle:14,noOverflow:true,cleanLabels:true});
  }
 }
 console.log(`PASS: ${states.length} bilingual service/viewport states`);
 await page.setViewportSize({width:1440,height:1000});
 const phases=[];
 for(const service of ['motorbike-rentals','easy-riders','transfers','bus-tickets','combos']){
  await page.goto(`${root}/${service}/`,{waitUntil:'networkidle'});
  for(const ms of [1000,3500,6000,9000,11500,15000]){
   await freeze(ms);
   const pose=await page.locator('[data-scene-part="service-vehicle"]').evaluate(el=>({transform:getComputedStyle(el).transform,animation:getComputedStyle(el).animationDuration}));
   assert.equal(pose.animation,'14s');
   if(ms===9000){
    if(service==='motorbike-rentals')assert.equal(await page.locator('[data-scene-part="waiting-renter"]').evaluate(el=>getComputedStyle(el).opacity),'0');
    if(service==='easy-riders')for(const el of await page.locator('[data-scene-part="seated-passenger"]').all()) assert.equal(await el.evaluate(el=>getComputedStyle(el.parentElement).opacity),'1');
    if(service==='transfers'){
     assert.equal(await page.locator('[data-scene-part="boarding-car"]').evaluate(el=>getComputedStyle(el).opacity),'0');
     assert.equal(await page.locator('[data-scene-part="car-passenger"]').evaluate(el=>getComputedStyle(el).opacity),'1');
    }
   }
   await page.screenshot({path:`${dir}/${service}-${ms}.png`});phases.push({service,ms,...pose});
  }
  await freeze(3000);const x1=await page.locator('[data-bird="0"]').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).e);
  await freeze(10000);const x2=await page.locator('[data-bird="0"]').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).e);assert.ok(x2>x1);
  await page.locator('footer').scrollIntoViewIfNeeded();await page.waitForFunction(()=>document.querySelector('[data-mist-scene]').dataset.active==='false');
  assert.equal(await page.locator('[data-scene-part="service-vehicle"]').evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
 }
 const home=[];
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:1000});await page.goto(root+'/',{waitUntil:'networkidle'});
  await page.locator('[aria-labelledby="journey-title"]').scrollIntoViewIfNeeded();
  await page.getByRole('button',{name:'Chiều về',exact:true}).click();
  assert.equal(await page.locator('[data-facing="left"]').count(),1);
  const bus=page.locator('svg[data-scene-part="bus"]');
  await freeze(1000);const start=await bus.evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).e);
  await freeze(11000);const end=await bus.evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).e);assert.ok(end<start);
  assert.equal(await bus.evaluate(el=>getComputedStyle(el).animationDirection),'normal');
  await freeze(6000);await page.screenshot({path:`${dir}/${width}-home-return.png`});
  await page.getByRole('button',{name:'Chiều đi',exact:true}).click();assert.equal(await page.locator('[data-facing="right"]').count(),1);
  home.push({width,returnFacesLeft:true,travelsRightToLeft:true,normalTimeline:true,outboundFacesRight:true});
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const service of services){await page.goto(`${root}/${service}/`,{waitUntil:'networkidle'});assert.equal(await page.locator('[data-mist-scene]').evaluate(el=>el.getAnimations({subtree:true}).length),0);}
 await page.goto(root+'/',{waitUntil:'networkidle'});
 assert.equal(await page.locator('svg[data-scene-part="bus"]').evaluate(el=>getComputedStyle(el).animationName),'none');
 assert.equal(await page.locator('[aria-labelledby="journey-title"]').evaluate(el=>el.getAnimations({subtree:true}).length),0);
 await page.goto(root+'/motorbike-rentals/honda-wave/',{waitUntil:'networkidle'});
 assert.equal(await page.locator('input[type="email"], input[type="tel"], input[type="password"]').count(),0);
 const future=offset=>{const date=new Date();date.setDate(date.getDate()+offset);return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;};
 await page.getByLabel('Ngày bắt đầu',{exact:true}).fill(future(14));
 await page.getByLabel('Ngày kết thúc',{exact:true}).fill(future(16));
 await page.getByRole('checkbox').check();
 await page.getByRole('button',{name:'Lưu yêu cầu',exact:true}).click();
 await page.getByRole('heading',{name:'Đã lưu kế hoạch trên thiết bị này',exact:true}).waitFor();
 const reference=await page.locator('code').innerText();
 assert.match(reference,/^DEMO-[A-F0-9]{12}$/);
 assert.ok((await page.locator('a[href*="?ref="]').getAttribute('href')).startsWith(prefix+'/booking-lookup'));
 await page.locator('a[href*="?ref="]').click();
 await page.waitForURL(url=>url.pathname.replace(/\/$/,'').endsWith('/booking-lookup'));
 await page.reload();
 await page.getByText(reference,{exact:true}).first().waitFor();
 assert.deepEqual(errors,[]);
 const result={date:'2026-12-12',target:'Pages static export',states,phases,home,reducedMotion:true,offscreenPause:true,birdsFlyLeftToRight:true,planSavedAndReloaded:true,noPersonalContactInputs:true,errors};
 await fs.writeFile(`${dir}/results.json`,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({states:states.length,phases:phases.length,home,reducedMotion:true,errors}));
}finally{await browser?.close();await new Promise(r=>server.close(r));}
