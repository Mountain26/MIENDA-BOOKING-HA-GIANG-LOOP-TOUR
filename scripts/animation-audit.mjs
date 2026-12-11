import { chromium } from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';

// Read-only public UI inspection. No form submission, account access or API calls.
const root=process.cwd();
const out=path.join(root,'docs/research/animation-evidence');
await fs.mkdir(path.join(out,'screenshots'),{recursive:true});
process.env.TEMP=path.join(root,'temp');process.env.TMP=process.env.TEMP;
const context=await chromium.launchPersistentContext(path.join(root,'temp/audit-browser-profile'),{channel:'chrome',headless:true,viewport:{width:1440,height:1000},reducedMotion:'no-preference',permissions:[]});
const blocked=[];const results=[];
await context.route('**/*',async route=>{
  const req=route.request();const url=new URL(req.url());
  if(req.method()!=='GET'||/\/api(?:\/|$)|\/admin|\/tai-khoan|\/tra-cuu|\/gop-y|google-analytics|googletagmanager|facebook\.com|\/hop-tac/.test(url.pathname+url.hostname)){if(!blocked.includes(url.pathname))blocked.push(url.pathname);return route.abort();}
  return route.continue();
});
const page=context.pages()[0]||await context.newPage();
let active;let isLimited=false;
const persist=async()=>fs.writeFile(path.join(out,'observations.json'),JSON.stringify({recordedAt:new Date().toISOString(),policy:'GET public UI only; all /api paths and account/order/feedback destinations blocked; customer review sections masked in screenshots',results,blockedPaths:blocked},null,2));
const privacyMask=async()=>{
  await page.evaluate(()=>{
    for(const h of document.querySelectorAll('h2,h3')){
      if(/Mọi người nói gì|Góp ý|đánh giá của khách|trải nghiệm thật/i.test(h.textContent||'')){
        const section=h.closest('section');if(section)section.setAttribute('data-audit-private-content','');
      }
    }
  });
};
async function snapshot(label){
  await privacyMask();
  const filename=`${active.id}-${label}.png`;
  await page.screenshot({path:path.join(out,'screenshots',filename),mask:[page.locator('[data-audit-private-content]')],maskColor:'#dce2db',animations:'allow'});
  const sample=await page.evaluate(()=>{
    const privateNode=e=>Boolean(e.closest('[data-audit-private-content]'));
    const sig=e=>({tag:e.tagName,id:e.id,class:typeof e.className==='string'?e.className:(e.getAttribute('class')||''),name:e.getAttribute('data-framer-name')});
    const style=e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return {...sig(e),rect:{x:+r.x.toFixed(1),y:+r.y.toFixed(1),width:+r.width.toFixed(1),height:+r.height.toFixed(1)},opacity:s.opacity,transform:s.transform,filter:s.filter,background:s.backgroundColor,position:s.position,transition:s.transition,animation:s.animation,zIndex:s.zIndex};};
    const visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&r.bottom>=0&&r.top<=innerHeight&&!privateNode(e);};
    const animations=document.getAnimations().filter(a=>a.effect?.target instanceof Element&&!privateNode(a.effect.target)).map(a=>{const t=a.effect.target;const timing=a.effect.getTiming();return {kind:a.constructor.name,name:a.animationName||a.transitionProperty||null,playState:a.playState,currentTime:Math.round(Number(a.currentTime)||0),timing:{duration:timing.duration,delay:timing.delay,iterations:Number.isFinite(timing.iterations)?timing.iterations:'infinite',easing:timing.easing},target:style(t),keyframes:a.effect.getKeyframes().slice(0,5).map(k=>({offset:k.offset,easing:k.easing,transform:k.transform,opacity:k.opacity,filter:k.filter,left:k.left,backgroundPosition:k.backgroundPosition}))};}).slice(0,100);
    const headings=[...document.querySelectorAll('main h1,main h2')].filter(e=>!privateNode(e)).map(e=>({text:e.textContent.trim().slice(0,100),font:getComputedStyle(e).font,...style(e)}));
    const layers=[...document.querySelectorAll('main section:first-of-type img,main section:first-of-type svg,main [class*="cloud"],main [class*="hero"],header')].filter(e=>!privateNode(e)).slice(0,60).map(e=>({...style(e),src:e instanceof HTMLImageElement?e.currentSrc:undefined,objectFit:getComputedStyle(e).objectFit,objectPosition:getComputedStyle(e).objectPosition}));
    return {scrollY,viewport:{width:innerWidth,height:innerHeight},height:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth>innerWidth,animations,headings,layers,visibleControls:[...document.querySelectorAll('button,summary,select,input')].filter(visible).slice(0,50).map(e=>({...style(e),role:e.getAttribute('role'),type:e.getAttribute('type'),label:(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,90),expanded:e.getAttribute('aria-expanded'),selected:e.getAttribute('aria-selected')})),media:{videos:[...document.querySelectorAll('video')].filter(e=>!privateNode(e)).map(e=>({src:e.currentSrc,poster:e.poster,autoplay:e.autoplay,muted:e.muted,loop:e.loop,...style(e)})),audio:[...document.querySelectorAll('audio')].map(e=>({src:e.currentSrc,autoplay:e.autoplay,paused:e.paused})),canvas:[...document.querySelectorAll('canvas')].filter(e=>!privateNode(e)).map(style),svgCount:document.querySelectorAll('svg').length,lottieNodes:[...document.querySelectorAll('lottie-player,dot-lottie,lottie-wc,[class*="lottie"],[data-animation-type="lottie"]')].map(sig)},libraries:{htmlClass:document.documentElement.className,hasLenis:typeof window.lenis!=='undefined',hasGsap:typeof window.gsap!=='undefined',hasScrollTrigger:typeof window.ScrollTrigger!=='undefined',scripts:[...document.scripts].map(e=>e.src).filter(Boolean).filter(s=>/lottie|gsap|lenis|framer|motion/i.test(s))}};
  });
  active.samples.push({label,screenshot:`screenshots/${filename}`,at:new Date().toISOString(),...sample});
  await persist();
}
async function wheelTo(y){
  const current=await page.evaluate(()=>scrollY);const delta=y-current;
  if(!delta)return;const steps=Math.ceil(Math.abs(delta)/220);
  for(let i=0;i<steps;i++){await page.mouse.wheel(0,delta/steps);await page.waitForTimeout(160);}
  await page.waitForTimeout(350);
}
async function interact(locator,label){
  if(!await locator.count())return;
  const target=locator.first();if(!await target.isVisible())return;
  const box=await target.boundingBox();if(box&&(box.y<100||box.y>800)){await wheelTo((await page.evaluate(()=>scrollY))+box.y-300);}
  await snapshot(`${label}-before`);
  await target.click({timeout:5000});await page.waitForTimeout(120);await snapshot(`${label}-120ms`);await page.waitForTimeout(680);await snapshot(`${label}-800ms`);
}
for(const viewport of [{width:1440,height:1000,name:'desktop'},{width:390,height:844,name:'mobile'}]){
  await page.setViewportSize({width:viewport.width,height:viewport.height});
  for(const [routeName,routePath] of [['home','/'],['combo','/combo'],['cabin','/xe-cabin'],['homestay','/homestay'],['motorbike','/thue-xe-may'],['driver','/xe-om'],['taxi','/taxi']]){
    active={id:`${routeName}-${viewport.name}`,url:`https://taxuabooking.com${routePath}`,samples:[],notes:[]};results.push(active);console.log(`Inspecting ${active.id}`);
    try{
      const response=await page.goto(active.url,{waitUntil:'domcontentloaded',timeout:45000});active.status=response?.status();
      if(active.status===429||await page.getByText('You are being rate limited',{exact:false}).count()){
        active.notes.push('Cloudflare rate limit; audit stopped without retry or bypass.');await page.screenshot({path:path.join(out,`${active.id}-rate-limit.png`)});isLimited=true;await persist();break;
      }
      await page.waitForTimeout(700);await snapshot('load-700ms');await page.waitForTimeout(2300);await snapshot('load-3s');await page.waitForTimeout(3000);await snapshot('load-6s');
      // Decline optional location access; no browser geolocation permission granted.
      const later=page.getByRole('button',{name:'Để sau',exact:true});if(await later.isVisible().catch(()=>false)){await interact(later,'location-decline');}
      const sections=await page.evaluate(()=>[...document.querySelectorAll('main>section,main>div>section')].filter(e=>!e.hasAttribute('data-audit-private-content')).map((e,i)=>({index:i,y:e.getBoundingClientRect().top+scrollY,height:e.getBoundingClientRect().height,heading:e.querySelector('h1,h2')?.textContent.trim().slice(0,100)||null})));active.sections=sections;
      let nextShot=450;let n=0;
      while((await page.evaluate(()=>scrollY+innerHeight<document.documentElement.scrollHeight-2))&&n<300){
        await page.mouse.wheel(0,190);await page.waitForTimeout(260);n++;
        const y=await page.evaluate(()=>scrollY);
        if(y>=nextShot){await snapshot(`scroll-${Math.round(y)}`);nextShot=y+Math.max(600,viewport.height*.8);}
      }
      await snapshot('bottom');
      // Reverse scrolling, with intermediate views to detect replay and pin release.
      const checkpoints=sections.filter(s=>s.height>150).slice(0,7).reverse();
      for(const s of checkpoints){await wheelTo(Math.max(0,s.y-100));await snapshot(`reverse-section-${s.index}`);}
      await wheelTo(0);await snapshot('returned-top');
      if(routeName==='home'){
        const hero=await page.locator('main section').first().boundingBox();if(hero){await page.mouse.wheel(0,250);await page.waitForTimeout(100);await snapshot('hero-wheel-100ms');await page.waitForTimeout(1100);await snapshot('hero-wheel-settled');await wheelTo(0);}
        if(viewport.name==='desktop'){
          const menu=page.getByRole('button',{name:/^Cẩm nang/}).filter({visible:true}).first();if(await menu.count()){await menu.hover();await page.waitForTimeout(350);await snapshot('nav-hover');await interact(menu,'nav-click');await page.keyboard.press('Escape');await page.mouse.click(700,220);}
        }else{
          await interact(page.getByRole('button',{name:'Mở menu',exact:true}),'mobile-menu-open');
          await interact(page.getByRole('button',{name:'Đóng menu',exact:true}),'mobile-menu-close');
        }
        for(const label of ['Combo','Xe cabin','Homestay','Thuê xe máy','Xe ôm','Taxi']){
          const button=page.getByRole('button',{name:label,exact:true}).filter({visible:true});await interact(button,`booking-${label.replaceAll(' ','-')}`);
        }
        await interact(page.getByRole('button',{name:'Chiều về',exact:true}).filter({visible:true}),'journey-return');
        await interact(page.getByRole('button',{name:'Chiều đi',exact:true}).filter({visible:true}),'journey-outbound');
        const heading=page.getByRole('heading',{name:'Homestay & dịch vụ nổi bật'});if(await heading.count()){
          const region=heading.locator('xpath=ancestor::section[1]');
          for(const label of ['Thuê xe máy','Homestay','Tất cả'])await interact(region.getByRole('button',{name:label,exact:true}),`service-filter-${label.replaceAll(' ','-')}`);
          const card=region.locator('a[href^="/homestay/"]').first();if(await card.count()&&await card.isVisible()){const box=await card.boundingBox();await wheelTo((await page.evaluate(()=>scrollY))+box.y-200);await snapshot('service-card-before-hover');await card.hover();await page.waitForTimeout(100);await snapshot('service-card-hover-100ms');await page.waitForTimeout(500);await snapshot('service-card-hover-600ms');}
        }
      }else{
        // Only harmless on-page tabs, direction and accordion controls. Never submit search/booking.
        const controls=page.locator('main button,[role="tab"],main summary').filter({visible:true});
        const safe=[];for(const c of await controls.all()){const text=(await c.innerText()).trim();if(/^(Chiều đi|Chiều về|Chuyến tối|Chuyến sáng|Tất cả|Xe số|Xe ga|4 chỗ|7 chỗ)$/.test(text))safe.push({locator:c,text});}
        for(const [i,c] of safe.slice(0,4).entries())await interact(c.locator,`control-${i}`);
        const summary=page.locator('main details>summary').first();await interact(summary,'accordion');
        const card=page.locator('main a[href^="/homestay/"],main a[href^="/thue-xe-may/"]').first();if(await card.count()&&await card.isVisible()){const b=await card.boundingBox();await wheelTo((await page.evaluate(()=>scrollY))+b.y-180);await snapshot('card-before-hover');await card.hover();await page.waitForTimeout(300);await snapshot('card-hover-300ms');}
      }
      active.notes.push('Completed downward/reverse wheel pass; inspect bottom geometry for lazy-height changes; no forms submitted.');await persist();
    }catch(error){active.notes.push(error.message);console.log(`Audit limitation: ${error.message.slice(0,160)}`);await persist();}
    await page.waitForTimeout(7000);
  }
  if(isLimited)break;
}
await persist();await context.close();console.log(`Saved audit evidence for ${results.length} viewport/route combinations.`);
