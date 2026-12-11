import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd(),dir=path.join(root,'docs/research/animation-evidence');
process.env.TEMP=path.join(root,'temp');process.env.TMP=process.env.TEMP;
await fs.mkdir(dir,{recursive:true});
const context=await chromium.launchPersistentContext(path.join(root,'temp/audit-detail-profile'),{channel:'chrome',headless:true,viewport:{width:1440,height:1000},permissions:[]});
await context.route('**/*',r=>r.request().method()!=='GET'||/\/api(?:\/|$)|\/tai-khoan|\/tra-cuu|\/gop-y|\/admin|\/hop-tac|google-analytics|facebook\.com/.test(r.request().url())?r.abort():r.continue());
const page=context.pages()[0];const records=[];
async function sample(label){
 const data=await page.evaluate(()=>{
  const style=e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return{tag:e.tagName,cls:e.getAttribute('class'),style:e.getAttribute('style'),rect:{x:r.x,y:r.y,width:r.width,height:r.height},transform:s.transform,translate:s.translate,scale:s.scale,opacity:s.opacity,filter:s.filter,clipPath:s.clipPath,background:s.backgroundImage,transition:s.transition,animation:s.animation,position:s.position,origin:s.transformOrigin,src:e instanceof HTMLImageElement?e.currentSrc:undefined,parent:e.parentElement?.getAttribute('class')}};
  const visible=e=>{let r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.top<innerHeight&&r.bottom>0&&!e.closest('[data-audit-private-content]');};
  const nodes=[...document.querySelectorAll('body *')].filter(e=>visible(e)&&(e.hasAttribute('style')||e.tagName.toLowerCase()==='svg'||/cloud|curtain|bus|scene|mountain|road|wheel|sun|bird|passenger|homestay|hero|moon|fog|mist|headlight/.test(e.getAttribute('class')||''))).slice(0,220).map(style);
  const rules=[];const keyframes=[];
  function walk(list){for(const rule of list){if(rule.type===CSSRule.KEYFRAMES_RULE){keyframes.push({name:rule.name,frames:[...rule.cssRules].map(f=>({at:f.keyText,style:f.style.cssText}))});}else if(rule.cssRules){walk(rule.cssRules);}else if(rule.selectorText&&/tx-|\.is-in|\[data-reveal|home-in|parallax|scene|\[data-motion/.test(rule.selectorText)){rules.push({selector:rule.selectorText,style:rule.style.cssText});}}}
  for(const sheet of document.styleSheets){try{walk(sheet.cssRules);}catch{}}
  return{scrollY,viewport:{width:innerWidth,height:innerHeight},nodes,rules,keyframes,media:[...document.querySelectorAll('video,canvas,lottie-player,dot-lottie,lottie-wc')].filter(visible).map(style),svg:[...document.querySelectorAll('svg')].filter(visible).map(e=>({viewBox:e.getAttribute('viewBox'),class:e.getAttribute('class'),children:[...e.children].map(c=>c.tagName).slice(0,20),parent:e.parentElement?.getAttribute('class')}))};
 });
 const file=`detail-${records.at(-1).id}-${label}.png`;await page.screenshot({path:path.join(dir,'screenshots',file),mask:[page.locator('[data-audit-private-content]')],maskColor:'#dce2db'});records.at(-1).samples.push({label,screenshot:`screenshots/${file}`,...data});await fs.writeFile(path.join(dir,'detail-observations.json'),JSON.stringify(records,null,2));
}
for(const [id,url] of [['combo','/combo'],['home','/']]){
 records.push({id,url:`https://taxuabooking.com${url}`,samples:[],notes:[]});
 const response=await page.goto(`https://taxuabooking.com${url}`,{waitUntil:'domcontentloaded',timeout:45000});records.at(-1).status=response?.status();
 if(response?.status()===429||await page.getByText('You are being rate limited',{exact:false}).count()){records.at(-1).notes.push('Rate limited: stopped, no retry.');break;}
 await page.evaluate(()=>{for(const h of document.querySelectorAll('h2,h3'))if(/Mọi người nói gì|Góp ý|đánh giá của khách|trải nghiệm thật/i.test(h.textContent||''))h.closest('section')?.setAttribute('data-audit-private-content','');});
 console.log(`Detailed motion ${id}`);
 await sample('initial');
 for(const [label,delay] of [['after-1s',1000],['after-3s',2000],['after-6s',3000],['after-10s',4000]]){await page.waitForTimeout(delay);await sample(label);}
 // Two stationary samples separate time motion from scroll response.
 await page.mouse.wheel(0,200);await page.waitForTimeout(80);await sample('scroll-200');await page.waitForTimeout(1000);await sample('scroll-200-stationary');
 await page.mouse.wheel(0,-200);await page.waitForTimeout(500);await sample('reverse-top');
 if(id==='combo'){
  const morning=page.getByRole('button',{name:/Chuyến sáng/}).filter({visible:true}).first();if(await morning.count()){await sample('trip-mode-before');await morning.click();await page.waitForTimeout(200);await sample('trip-mode-200ms');await page.waitForTimeout(1000);await sample('trip-mode-settled');}
 }
 if(id==='home'){
  await page.mouse.wheel(0,1200);await page.waitForTimeout(1000);await sample('cabin-section');await page.waitForTimeout(1800);await sample('cabin-stationary');
  await page.emulateMedia({reducedMotion:'reduce'});await sample('reduced-motion');
  await page.setViewportSize({width:390,height:844});await page.mouse.wheel(0,-1500);await page.waitForTimeout(1500);await sample('mobile-reduced-motion');
  await page.emulateMedia({reducedMotion:'no-preference'});
  const open=page.getByRole('button',{name:'Mở menu',exact:true});
  if(await open.count()){await sample('mobile-menu-before');await open.click();await page.waitForTimeout(120);await sample('mobile-menu-open-120ms');await page.waitForTimeout(700);await sample('mobile-menu-open-settled');const close=page.getByRole('button',{name:'Đóng menu',exact:true});if(await close.count()){await close.click();await page.waitForTimeout(650);await sample('mobile-menu-closed');}}
  const firstTab=page.getByRole('button',{name:'Combo',exact:true}).first();
  if(await firstTab.count()){
   const box=await firstTab.boundingBox();if(box){const y=await page.evaluate(()=>scrollY);await page.mouse.wheel(0,y+box.y-200-y);await page.waitForTimeout(500);}
   for(const name of ['Combo','Xe cabin','Homestay','Thuê xe máy','Xe ôm','Taxi']){const tab=page.getByRole('button',{name,exact:true}).first();if(await tab.count()){await tab.click({timeout:6000});await page.waitForTimeout(350);await sample(`mobile-tab-${name.replaceAll(' ','-')}`);}}
  }
 }
 await page.waitForTimeout(10000);
}
await fs.writeFile(path.join(dir,'detail-observations.json'),JSON.stringify(records,null,2));await context.close();console.log('Detailed motion samples saved.');
