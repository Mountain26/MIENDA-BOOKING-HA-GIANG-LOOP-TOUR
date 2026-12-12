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
await new Promise(resolve=>server.listen(3197,'127.0.0.1',resolve));
let browser;
try{
 const root='http://127.0.0.1:3197';
 const sitemap=await fs.readFile('out/sitemap.xml','utf8');
 const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
 for(const url of urls){assert.ok(url.startsWith(prefix+'/'));assert.equal((await fetch(root+url+(url.endsWith('/')?'':'/'))).status,200,url);}
 browser=await chromium.launch({channel:'chrome',headless:true});
 const page=await browser.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`);});
 const routes=['/','/combos/','/en/combos/','/en/','/en/bus-tickets/','/bus-tickets/cabin-ha-noi/','/booking-lookup/','/demo-admin/'];
 for(const route of routes){
  assert.equal((await page.goto(root+prefix+route)).status(),200);
  await page.locator('[data-journey-overlay]').waitFor({state:'hidden'});
  await page.locator('img').evaluateAll(imgs=>imgs.forEach(img=>img.loading='eager'));
  await page.waitForFunction(()=>[...document.images].every(img=>img.complete&&img.naturalWidth>0));
  const bad=await page.locator('a[href]').evaluateAll((links,prefix)=>links.map(a=>a.getAttribute('href')).filter(h=>h.startsWith('/')&&!h.startsWith(prefix+'/')),prefix);
  assert.deepEqual(bad,[],route);
  if(['/combos/','/en/combos/','/en/bus-tickets/'].includes(route)) {
   assert.equal(await page.locator('.travel-nav > a[aria-current="page"]').getAttribute('href'),prefix+route,route);
  }
 }
 await page.goto(root+prefix+'/');
 await page.locator(`a[href="${prefix}/combos/"]`).first().click();
 await page.waitForURL('**/combos/');
 await page.reload();
 await page.locator('[data-journey-overlay]').waitFor({state:'hidden'});
 assert.ok(await page.locator('h1').innerText());
 const mobileNavigation=[];
 for(const locale of ['vi','en']) {
  await page.goto(root+prefix+(locale==='en'?'/en/combos/':'/combos/'));
  const desktopLinks=await page.locator('.travel-nav > a').evaluateAll(links=>links.map(a=>({label:a.textContent.trim(),href:a.getAttribute('href')})));
  const desktopGroups=await page.locator('.travel-nav details').evaluateAll(groups=>groups.map(g=>({label:g.querySelector('summary').textContent.trim(),links:[...g.querySelectorAll('a')].map(a=>({label:a.textContent.trim(),href:a.getAttribute('href')}))})));
  for(const width of [360,390,768,1100]) {
   await page.setViewportSize({width,height:844});
   await page.locator('.travel-menu').click();
   const menu=page.locator('.travel-mobile-menu');
   const mobileLinks=await menu.locator('nav > a').evaluateAll(links=>links.slice(0,6).map(a=>({label:a.textContent.trim(),href:a.getAttribute('href')})));
   assert.deepEqual(mobileLinks,desktopLinks,`${locale} ${width}: primary links`);
   const mobileGroups=await menu.locator('details').evaluateAll(groups=>groups.map(g=>({label:g.querySelector('summary').textContent.trim(),links:[...g.querySelectorAll('a')].map(a=>({label:a.textContent.trim(),href:a.getAttribute('href')}))})));
   assert.deepEqual(mobileGroups,desktopGroups,`${locale} ${width}: grouped links`);
   assert.equal(await menu.locator('nav > a[aria-current="page"]').count(),1);
   await menu.locator('details summary').first().click();
   assert.ok(await menu.locator('details a').first().isVisible());
   assert.ok(await menu.evaluate(el=>el.scrollWidth<=el.clientWidth));
   await menu.locator('details summary').first().click();
   await page.keyboard.press('Escape');
   assert.equal(await menu.evaluate(el=>el.open),false);
   mobileNavigation.push({locale,width,linksMatch:true,groupsMatch:true,activeLink:true,noOverflow:true,escapeCloses:true});
  }
  await page.locator('.travel-menu').click();
  await page.locator('.travel-mobile-menu nav > a').nth(2).click();
  await page.waitForURL('**/homestays/');
  assert.equal(await page.locator('.travel-mobile-menu').evaluate(el=>el.open),false);
 }
 assert.deepEqual(errors,[]);
 const result={date:'2026-12-12',sitemapRoutes:urls.length,browserRoutes:routes,clientNavigation:true,nestedReload:true,imagesLoaded:true,mobileNavigation,errors};
 await fs.mkdir('docs/validation/github-pages',{recursive:true});
 await fs.writeFile('docs/validation/github-pages/results.json',JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify(result));
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
