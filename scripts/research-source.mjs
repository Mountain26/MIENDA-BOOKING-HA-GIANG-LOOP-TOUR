import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const dir='docs/research/taxua';
await fs.mkdir(`${dir}/screenshots`,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'no-preference'});
await context.route('**/*',route=> /\/api\/(?!i18n)|\/admin|google-analytics|facebook|\/gop-y/.test(route.request().url())?route.abort():route.continue());
const page=await context.newPage();
const observations=[];
const inspect=async(label)=>{
  const data=await page.evaluate(()=>({url:location.href,title:document.title,headings:[...document.querySelectorAll('h1,h2,h3')].map(e=>({text:e.textContent.trim().slice(0,150),font:getComputedStyle(e).font,color:getComputedStyle(e).color})),links:[...document.querySelectorAll('header a,nav a,footer a')].map(e=>({text:e.textContent.trim().slice(0,80),href:e.getAttribute('href')})),controls:[...document.querySelectorAll('button,input,select')].slice(0,65).map(e=>({tag:e.tagName,text:e.textContent.trim().slice(0,80),type:e.getAttribute('type'),role:e.getAttribute('role')})),motion:[...document.querySelectorAll('*')].filter(e=>{const s=getComputedStyle(e);return s.animationName!=='none'||(s.transform!=='none'&&e.getBoundingClientRect().width>40)}).slice(0,35).map(e=>({tag:e.tagName,cls:e.className,animation:getComputedStyle(e).animation,transform:getComputedStyle(e).transform})),images:[...document.querySelectorAll('main img')].slice(0,15).map(e=>({src:e.currentSrc,alt:e.alt,width:e.naturalWidth,height:e.naturalHeight})),bodyFont:getComputedStyle(document.body).font,overflow:document.documentElement.scrollWidth>innerWidth}));
  observations.push({label,...data});
  await page.screenshot({path:`${dir}/screenshots/${label}.png`});
  await fs.writeFile(`${dir}/browser-observations.json`,JSON.stringify(observations,null,2));
};
await page.goto('https://taxuabooking.com/',{waitUntil:'domcontentloaded',timeout:60000});
await page.waitForTimeout(2500);
await inspect('home-desktop-1440-top');
await page.waitForTimeout(2500);await inspect('home-desktop-1440-time-5s');
for(let i=1;i<=4;i++){await page.mouse.wheel(0,650);await page.waitForTimeout(750);if(i<=3)await inspect(`home-desktop-scroll-${i}`);}
await page.mouse.wheel(0,-3000);await page.waitForTimeout(800);
const tabs=page.getByRole('button',{name:/^(Combo|Xe cabin|Homestay|Thuê xe máy|Xe ôm|Taxi)$/});
for(let i=0;i<await tabs.count();i++){await tabs.nth(i).click();await page.waitForTimeout(250);await inspect(`booking-tab-${i}`);}
await page.setViewportSize({width:390,height:844});await page.goto('https://taxuabooking.com/',{waitUntil:'domcontentloaded'});await page.waitForTimeout(1800);await inspect('home-mobile-390-top');
const buttons=await page.locator('header button').all();
for(const button of buttons){const name=await button.getAttribute('aria-label');if(/menu|mở/i.test(name||'')){await button.click();await inspect('home-mobile-menu');break;}}
await page.mouse.wheel(0,700);await page.waitForTimeout(700);await inspect('home-mobile-scroll-1');
await page.setViewportSize({width:1440,height:1000});
const links=observations[0].links.filter(x=>x.href?.startsWith('/')&&!/gop-y|tra-cuu|dang-nhap|login|auth|tien-ich|hop-tac|en\/|zh\/|ko\//.test(x.href));
const unique=[...new Set(links.map(x=>x.href.split('#')[0]))].filter(x=>x!=='/').slice(0,30);
for(const [i,url] of unique.entries()){
 try{await page.goto('https://taxuabooking.com'+url,{waitUntil:'domcontentloaded',timeout:25000});await page.waitForTimeout(500);await inspect(`nav-${String(i).padStart(2,'0')}-desktop`);if(i<6){await page.setViewportSize({width:390,height:844});await inspect(`nav-${i}-mobile`);await page.setViewportSize({width:1440,height:1000});}}catch(e){observations.push({url,error:e.message});}
}
await fs.writeFile(`${dir}/browser-observations.json`,JSON.stringify(observations,null,2));await browser.close();console.log(`Saved ${observations.length} browser observations`);
