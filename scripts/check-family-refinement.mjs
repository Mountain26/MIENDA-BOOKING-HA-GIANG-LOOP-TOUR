import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
const prefix='/MIENDA-BOOKING-HA-GIANG-LOOP-TOUR';
const dir='docs/validation/family-refinement';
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
 browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 const freeze=ms=>page.evaluate(ms=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=ms}),ms);
 const services=['combos','bus-tickets','homestays','motorbike-rentals','easy-riders','transfers'];const states=[];
 for(const locale of ['vi','en'])for(const width of [1440,390,768,1920]){await page.setViewportSize({width,height:1000});for(const service of services){await page.goto(root+'/'+(locale==='en'?'en/':'')+service+'/',{waitUntil:'networkidle'});await freeze(4500);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal(await page.locator('a[href]').evaluateAll(as=>as.filter(a=>/\/(?:en\/)?tours(?:\/|$)/.test(new URL(a.href).pathname)).length),0);assert.equal(await page.locator('#credits,#image-credits,.travel-attribution,a[href*="#credits"],a[href*="#image-credits"]').count(),0);
 const birds=await page.locator('[data-bird]').evaluateAll(ns=>ns.map(n=>({height:parseFloat(n.style.getPropertyValue('--flight-height')),duration:n.style.getPropertyValue('--flight-duration'),delay:n.style.animationDelay})));assert.equal(birds.length,7);assert.ok(Math.max(...birds.map(b=>b.height))-Math.min(...birds.map(b=>b.height))>200);assert.equal(new Set(birds.map(b=>b.duration)).size,7);
 if(service==='easy-riders'||service==='transfers'){const gap=await page.locator('[data-mist-scene]').evaluate(el=>({svg:el.getBoundingClientRect().bottom,section:el.closest('section').getBoundingClientRect().bottom,matrix:getComputedStyle(el.parentElement).transform}));assert.ok(Math.abs(gap.svg-gap.section)<1);assert.ok(gap.matrix==='none'||gap.matrix==='matrix(1, 0, 0, 1, 0, 0)');const label=page.locator('p').filter({hasText:service==='easy-riders'?(locale==='vi'?'Bạn ngắm cảnh. Người địa phương cầm lái.':'You take in the view. A local takes the road.'):(locale==='vi'?'Đúng điểm hẹn. Nhẹ nhàng từng chặng.':'Your meeting point. Your own pace.')});if(width>=768)assert.equal(await label.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(25, 62, 56)');}
 if(locale==='vi'&&[1440,390].includes(width))await page.screenshot({path:dir+'/'+width+'-'+service+'.png'});states.push({locale,width,service,noOverflow:true,separateBirds:true,noTourLinks:true,noCreditUI:true});}}
 console.log('PASS: '+states.length+' responsive service states');
 await page.setViewportSize({width:1440,height:1000});await page.goto(root+'/homestays/',{waitUntil:'networkidle'});assert.equal(await page.locator('[data-family]').count(),4);assert.equal(await page.locator('[data-scene-part="service-vehicle"]').count(),0);const family=[];
 for(const ms of [0,2000,3500,4500,6500,8000,9500,11000,12800,14100]){await freeze(ms);const pose=await page.locator('[data-family]').evaluateAll(ns=>ns.map(n=>({role:n.dataset.family,opacity:getComputedStyle(n).opacity,x:new DOMMatrix(getComputedStyle(n).transform).e,y:new DOMMatrix(getComputedStyle(n).transform).f})));const light=await page.locator('[data-lodge-light="windows"]').evaluate(el=>getComputedStyle(el).fill);family.push({ms,pose,light});await page.screenshot({path:dir+'/family-'+ms+'.png'});if(ms===0||ms===4500||ms===14100)assert.equal(light,'rgb(72, 90, 80)');if(ms===3500)assert.ok(pose.find(p=>p.role==='child').x>pose.find(p=>p.role==='father').x+30);if(ms===11000||ms===12800){assert.equal(light,'rgb(246, 213, 140)');assert.ok(pose.filter(p=>p.role!=='host').every(p=>p.opacity==='0'));}if(ms===12800){assert.equal(pose.find(p=>p.role==='host').opacity,'1');assert.ok(Math.abs(pose.find(p=>p.role==='host').x-968)<1);}}
 await freeze(1000);const moonStart=await page.locator('[data-scene-part="rising-moon"]').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).f);await freeze(9000);const moonEnd=await page.locator('[data-scene-part="rising-moon"]').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).f);assert.ok(moonStart>moonEnd+200);assert.equal(await page.locator('[data-family] circle[cx="5"][cy="-49"]').count(),0);
 await freeze(1000);const left=await page.locator('[data-bird]').evaluateAll(ns=>ns.map(n=>new DOMMatrix(getComputedStyle(n).transform).e));await freeze(1500);const right=await page.locator('[data-bird]').evaluateAll(ns=>ns.map(n=>new DOMMatrix(getComputedStyle(n).transform).e));assert.ok(right.every((x,i)=>x>left[i]));
 for(const route of ['/','/en/','/about/','/en/about/','/terms/','/cloud-lab/']){await page.goto(root+route,{waitUntil:'networkidle'});assert.ok(!/Nguồn (?:hình ảnh|ảnh)|Credits & licenses|CC BY-SA|Wikimedia|Image credits|Photography & illustration credits/.test(await page.locator('body').innerText()));assert.equal(await page.locator('a[href*="creativecommons"],a[href*="wikimedia"],a[href*="#credits"],a[href*="#image-credits"]').count(),0);assert.equal(await page.locator('link[rel="license"]').getAttribute('href'),prefix+'/sites/hagiang/credits.json');}
 const xml=await fs.readFile('out/sitemap.xml','utf8');const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);assert.ok(urls.every(p=>!p.includes('/tours')));for(const u of urls)assert.equal((await fetch('http://127.0.0.1:3199'+u+(u.endsWith('/')?'':'/'))).status,200);
 for(const route of ['/tours/','/tours/loop-3-ngay/','/tours/loop-4-ngay/','/en/tours/','/en/tours/loop-3-ngay/','/en/tours/loop-4-ngay/'])assert.equal((await fetch(root+route)).status,404);
 await page.emulateMedia({reducedMotion:'reduce'});for(const service of services){await page.goto(root+'/'+service+'/',{waitUntil:'networkidle'});assert.equal(await page.locator('[data-mist-scene]').evaluate(el=>el.getAnimations({subtree:true}).length),0);}
 assert.deepEqual(errors,[]);const result={date:'2026-12-12',states,family,sitemapRoutes:urls.length,retiredTourRoutes:6,moonRisesBehindMountains:true,facesHaveNoEyeDetails:true,birdsIndependentlyMoving:true,creditsUIAbsent:true,licenseMetadataRetained:true,reducedMotion:true,errors};await fs.writeFile(dir+'/results.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({states:states.length,sitemapRoutes:urls.length,familyPhases:family.length,errors}));
}finally{await browser?.close();await new Promise(r=>server.close(r));}
