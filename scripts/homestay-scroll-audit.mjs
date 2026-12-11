import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd(),dir=path.join(root,'docs/research/animation-evidence');process.env.TEMP=path.join(root,'temp');process.env.TMP=process.env.TEMP;
const context=await chromium.launchPersistentContext(path.join(root,'temp/audit-bottom-profile'),{channel:'chrome',headless:true,permissions:[]});
await context.route('**/*',r=>r.request().method()!=='GET'||/\/api(?:\/|$)|\/tai-khoan|\/tra-cuu|\/gop-y|\/admin|google-analytics|facebook\.com/.test(r.request().url())?r.abort():r.continue());
const page=context.pages()[0];const records=[];
for(const viewport of [{width:1440,height:1000,name:'desktop'},{width:390,height:844,name:'mobile'}]){
 await page.setViewportSize(viewport);const record={viewport,url:'https://taxuabooking.com/homestay',samples:[]};records.push(record);const res=await page.goto(record.url,{waitUntil:'domcontentloaded',timeout:45000});record.status=res?.status();
 if(record.status===429||await page.getByText('You are being rate limited',{exact:false}).count()){record.limitation='Rate limited; stopped without retry';break;}
 await page.waitForTimeout(3000);console.log(`Adaptive homestay scroll ${viewport.name}`);
 async function snap(label){const state=await page.evaluate(()=>({scrollY,height:document.documentElement.scrollHeight,width:innerWidth,viewportHeight:innerHeight,headings:[...document.querySelectorAll('h1,h2')].map(e=>({text:e.textContent.trim().slice(0,100),y:e.getBoundingClientRect().top+scrollY})),overflow:document.documentElement.scrollWidth>innerWidth}));const screenshot=`screenshots/homestay-adaptive-${viewport.name}-${label}.png`;await page.screenshot({path:path.join(dir,screenshot)});record.samples.push({label,screenshot,...state});await fs.writeFile(path.join(dir,'adaptive-scroll.json'),JSON.stringify(records,null,2));}
 await snap('top');let next=600,stable=0;
 for(let i=0;i<350;i++){
  const atEnd=await page.evaluate(()=>scrollY+innerHeight>=document.documentElement.scrollHeight-3);
  if(atEnd){await page.waitForTimeout(800);stable++;if(stable>=3)break;}else stable=0;
  await page.mouse.wheel(0,220);await page.waitForTimeout(230);const y=await page.evaluate(()=>scrollY);
  if(y>=next){await snap(`y-${Math.round(y)}`);next=y+Math.round(viewport.height*.9);}
 }
 await snap('bottom');const last=record.samples.at(-1);record.reachedBottom=last.scrollY+last.viewportHeight>=last.height-3;
 // Reverse through late explanatory sections so lazy height does not hide them.
 const lastSections=last.headings.filter(h=>h.y>last.height*.5).slice(-4).reverse();
 for(const [i,h] of lastSections.entries()){let delta=h.y-110-(await page.evaluate(()=>scrollY));for(let j=0;j<Math.ceil(Math.abs(delta)/240);j++){await page.mouse.wheel(0,Math.sign(delta)*240);await page.waitForTimeout(160);}await snap(`reverse-${i}`);}
 await fs.writeFile(path.join(dir,'adaptive-scroll.json'),JSON.stringify(records,null,2));await page.waitForTimeout(8000);
}
await fs.writeFile(path.join(dir,'adaptive-scroll.json'),JSON.stringify(records,null,2));await context.close();console.log('Adaptive listing coverage saved.');
