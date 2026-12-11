import {chromium} from '../temp/browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
const root=process.cwd(),out='docs/validation/phase1';process.env.TEMP=path.join(root,'temp');process.env.TMP=process.env.TEMP;
const browser=await chromium.launch({channel:'chrome',headless:true});const checks=[];
for(const viewport of [{width:1440,height:1000},{width:390,height:844}]){
 const page=await browser.newPage({viewport,reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://localhost:3101',{waitUntil:'networkidle'});
 const hero=await page.locator('.hero-photo').evaluate(e=>({loading:e.loading,priority:e.fetchPriority,complete:e.complete,width:e.naturalWidth}));assert.equal(hero.loading,'eager');assert.equal(hero.priority,'high');assert.equal(hero.complete,true);
 const icons=await page.locator('link[rel="icon"]').evaluateAll(els=>els.map(e=>e.getAttribute('href')));assert.equal(icons.some(icon=>icon.includes('favicon.ico')),false);assert.equal(icons.some(icon=>icon.includes('/icon.svg')),true);
 await page.addScriptTag({path:path.join(root,'temp/browser/node_modules/axe-core/axe.min.js')});
 const a11y=async label=>{const result=await page.evaluate(async()=>{const r=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','best-practice']}});return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:r.incomplete.map(r=>r.id),passes:r.passes.length};});checks.push({viewport,label,...result});};
 await a11y('Homepage, reduced motion');
 if(viewport.width===390){await page.getByRole('button',{name:'Mở menu',exact:true}).click();await a11y('Open mobile navigation');await page.keyboard.press('Escape');}
 await page.locator('#featured').getByRole('button',{name:'Nếp Núi House',exact:true}).click();await page.getByRole('dialog').waitFor();await a11y('Open service preview');await page.keyboard.press('Escape');
 assert.deepEqual(errors,[]);await page.close();
}
await fs.writeFile(`${out}/final-smoke.json`,JSON.stringify({checks,checkedFinalBuild:true},null,2));await browser.close();assert.equal(checks.reduce((n,r)=>n+r.violations.length,0),0,'No accessibility violations in final states');console.log('Final build icon/image and desktop/mobile accessibility checks passed.');
