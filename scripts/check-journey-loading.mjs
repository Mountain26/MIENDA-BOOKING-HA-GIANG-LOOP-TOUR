import { createServer } from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
const prefix='/MIENDA-BOOKING-HA-GIANG-LOOP-TOUR';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain'};
const server=createServer(async(req,res)=>{
 try {
  const url=new URL(req.url,'http://localhost');
  if(!url.pathname.startsWith(prefix+'/')) {res.writeHead(404).end();return;}
  let file=path.resolve('out','.'+decodeURIComponent(url.pathname.slice(prefix.length)));
  if(file!==path.resolve('out')&&!file.startsWith(path.resolve('out')+path.sep)) throw Error('outside');
  const stat=await fs.stat(file);
  if(stat.isDirectory()) file=path.join(file,'index.html');
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
  res.end(await fs.readFile(file));
 }catch{res.writeHead(404).end();}
});
await new Promise(resolve=>server.listen(3198,'127.0.0.1',resolve));

let browser;
const dir='docs/validation/journey-loading';
await fs.mkdir(dir,{recursive:true});
try {
 browser=await chromium.launch({channel:'chrome',headless:true});
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const root=process.env.LOADING_LIVE_URL||'http://127.0.0.1:3198'+prefix;
 const states=[];
 for(const width of [390,768,1440])for(const locale of ['vi','en']) {
  await page.setViewportSize({width,height:width===1440?1000:844});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(root+(locale==='en'?'/en/combos/':'/combos/'),{waitUntil:'domcontentloaded'});
  const scene=page.locator('[data-journey-overlay] [data-journey-loading]').first();
  await scene.waitFor({state:'visible'});const shown=Date.now();
  assert.equal(await scene.getAttribute('lang'),locale);
  assert.ok((await scene.innerText()).includes(locale==='vi'?'Miền xanh đang đợi.':'The highlands are calling.'));
  assert.equal(await scene.getAttribute('aria-busy'),'true');
  assert.equal(await page.locator('[data-journey-content]').evaluate(el=>el.inert),true);
  const geometry=await scene.evaluate(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,overflow:document.documentElement.scrollWidth>innerWidth}));
  assert.equal(geometry.overflow,false);assert.ok(geometry.height>=844);
  const animations=await scene.evaluate(el=>el.getAnimations({subtree:true}).length);assert.equal(animations,3);
  await page.screenshot({path:dir+'/'+width+'-'+locale+'.png'});
  await scene.waitFor({state:'hidden'});const observedMs=Date.now()-shown;assert.ok(observedMs>=1200,'minimum wait: '+observedMs);
  assert.equal(await page.locator('[data-journey-content]').evaluate(el=>el.inert),false);
  states.push({width,locale,observedMs,geometry,animations});
 }
 await page.setViewportSize({width:1440,height:1000});
 await page.goto(root+'/combos/');await page.locator('[data-journey-overlay] [data-journey-loading]').waitFor({state:'hidden'});
 await page.locator('.travel-nav > a[href$="/bus-tickets/"]').click();
 await page.waitForURL('**/bus-tickets/');
 const scene=page.locator('[data-journey-overlay] [data-journey-loading]').first();await scene.waitFor({state:'visible'});const started=Date.now();
 await scene.waitFor({state:'hidden'});const transitionMs=Date.now()-started;assert.ok(transitionMs>=1200);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.reload({waitUntil:'domcontentloaded'});await scene.waitFor({state:'visible'});
 const reducedAnimations=await scene.evaluate(el=>el.getAnimations({subtree:true}).length);assert.equal(reducedAnimations,0);
 await page.screenshot({path:dir+'/reduced.png'});await scene.waitFor({state:'hidden'});
 await page.setViewportSize({width:390,height:844});
 await page.goto(root+'/combos/');await scene.waitFor({state:'hidden'});
 const rail=page.locator('[data-card-viewport]').first();assert.ok(await rail.evaluate(el=>Math.abs(el.clientWidth-el.firstElementChild.getBoundingClientRect().width)<2));
 assert.equal(await page.locator('[data-card-collection]').first().getAttribute('data-count'),'8');
 assert.deepEqual(errors,[]);
 const results={date:'2026-12-12',root,minimumWaitMs:1500,states,transitionMs,reducedAnimations,mobileOneCard:true,seededCombos:8,errors};
 await fs.writeFile(dir+(process.env.LOADING_LIVE_URL?'/live-results.json':'/results.json'),JSON.stringify(results,null,2)+'\n');
 console.log(JSON.stringify(results));
}finally{await browser?.close();await new Promise(r=>server.close(r));}
