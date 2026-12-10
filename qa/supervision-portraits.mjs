import {chromium} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
const manifest=JSON.parse(await readFile('../evidence/portrait-report.json','utf8'));
const profiles=[['desktop-projector',1440,810,'projector','no-preference'],['desktop-cinematic',1280,720,'cinematic','no-preference'],['mobile-projector',844,390,'projector','no-preference'],['mobile-cinematic',844,390,'cinematic','no-preference'],['desktop-reduced',1440,810,'projector','reduce'],['mobile-reduced',844,390,'cinematic','reduce']];
const browser=await chromium.launch({headless:true});const results=[];
for(const [name,width,height,mode,reduced] of profiles){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:reduced});
 await page.bringToFront();page.setDefaultTimeout(60000);
 const errors=[],issues=[];let phase='load',measure=null,timing=null;
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('requestfailed',r=>errors.push(r.url()));
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())});
 try{
 await page.goto('http://127.0.0.1:8765/?mode='+mode,{waitUntil:'load'});
 await page.locator('.frame[data-display-mode="'+mode+'"]').waitFor();
 phase='opening';await page.keyboard.press('ArrowRight');
 await page.waitForFunction(()=>document.querySelector('.frame').dataset.openingState==='complete',null,{timeout:90000});
 phase='supervision';
 await page.evaluate(()=>{
  const log=window.__supTiming={mount:null,fullyReadable:null,fade:null,release:null,team:null,earlyTeamPortraits:false};
  const tick=()=>{
   const now=performance.now(),b=document.querySelector('.supervision-bridge'),f=document.querySelector('.frame');
   if(b){
    if(log.mount===null)log.mount=now;
    const cards=[...b.querySelectorAll('.sup-card')];
    const full=cards.length===2&&cards.every(c=>{const i=c.querySelector('img');return i?.complete&&i.naturalWidth>0&&[c,c.querySelector('.sup-card-content'),c.querySelector('.sup-portrait'),c.querySelector('h3'),c.querySelector('.sup-role')].every(el=>Number(getComputedStyle(el).opacity)>=.98)})&&Number(getComputedStyle(b.querySelector('.sup-title')).opacity)>=.98;
    if(full&&log.fullyReadable===null)log.fullyReadable=now;
    if(!full&&log.fullyReadable!==null&&log.fade===null)log.fade=now;
    if(f.dataset.slide==='team'&&log.team===null)log.team=now;
    if(document.querySelector('.team-cards .cp-photo'))log.earlyTeamPortraits=true;
   }else if(log.mount!==null){
    log.release=now;if(log.fade===null)log.fade=now;if(log.team===null&&f.dataset.slide==='team')log.team=now;return;
   }
   requestAnimationFrame(tick);
  };requestAnimationFrame(tick);
 });
 await page.keyboard.press('ArrowRight');
 await page.locator('.supervision-bridge').waitFor({state:'attached'});
 await page.waitForFunction(()=>{
  const cs=[...document.querySelectorAll('.sup-card')];
  return cs.length===2&&cs.every(c=>{const i=c.querySelector('img');return i?.complete&&i.naturalWidth>0&&['.sup-portrait','h3','.sup-role'].every(s=>Number(getComputedStyle(c.querySelector(s)).opacity)>.9)&&Number(getComputedStyle(c).opacity)>.9&&Number(getComputedStyle(c.querySelector('.sup-card-content')).opacity)>.9});
 },null,{timeout:15000,polling:'raf'});
 measure=await page.locator('.supervision-bridge').evaluate(b=>{
 const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,w:r.width,h:r.height}};
 const fr=rect(b.closest('.frame'));const title=rect(b.querySelector('.sup-title'));
 const cards=[...b.querySelectorAll('.sup-card')].map(c=>{const i=c.querySelector('img'),n=c.querySelector('h3'),r=c.querySelector('.sup-role'),p=c.querySelector('.sup-portrait');return {color:c.dataset.color,name:n.textContent,role:r.textContent,src:i.currentSrc,width:i.naturalWidth,height:i.naturalHeight,fit:getComputedStyle(i).objectFit,position:getComputedStyle(i).objectPosition,imageRect:rect(i),card:rect(c),portrait:rect(p),nameRect:rect(n),roleRect:rect(r),overflow:n.scrollWidth>n.clientWidth+2||r.scrollWidth>r.clientWidth+2}});
 return {frame:fr,title,cards};
 });
 await page.screenshot({path:'../evidence/'+name+'-supervision.png'});
 const check=(ok,msg)=>{if(!ok)issues.push(msg)};
 check(measure.cards.length===2,'two portraits');
 for(const [index,c] of measure.cards.entries()){
  const m=manifest[index];check(c.name===m.name,'name '+index);
  check(c.role===(index===0?'Project Supervisor':'Teaching Assistant'),'role '+index);
  check(c.src.includes(m.file.replace('.webp','')),'asset '+index);
  check(c.width===m.width&&c.height===m.height,'full oriented resolution '+index);
  check(c.fit==='cover'&&c.position==='50% 30%'&&!c.overflow,'cover/focal point/no text overflow '+index);
  check(Math.abs(c.portrait.w/c.portrait.h-1.25)<.035,'5:4 crop '+index);
  check(Math.abs(c.imageRect.w-c.portrait.w)<1&&Math.abs(c.imageRect.h-c.portrait.h)<1,'image fills viewport '+index);
  check(c.card.x>=measure.frame.x-1&&c.card.right<=measure.frame.right+1&&c.card.bottom<=measure.frame.bottom+1,'card contained '+index);
  check(c.portrait.bottom<=c.nameRect.y+1&&c.nameRect.bottom<=c.roleRect.y+1&&c.roleRect.bottom<=c.card.bottom+1,'portrait/name/role clearance '+index);
  check(measure.title.bottom<=c.card.y+1,'title clearance '+index);
 }
 check(measure.cards[0].card.right<=measure.cards[1].card.x,'cards separated');
 check(Math.abs(measure.cards[0].portrait.w-measure.cards[1].portrait.w)<1&&Math.abs(measure.cards[0].portrait.h-measure.cards[1].portrait.h)<1,'equal portrait viewports');
 phase='readable hold';
 await page.waitForFunction(()=>window.__supTiming.fullyReadable!==null,null,{timeout:10000});
 await page.waitForTimeout(reduced==='reduce'?4500:5000);
 check(await page.evaluate(()=>!!document.querySelector('.supervision-bridge')&&window.__supTiming.fade===null),'still fully readable at late hold');
 await page.screenshot({path:'../evidence/'+name+'-late-hold.png'});
 phase='team handoff';await page.waitForFunction(()=>{const f=document.querySelector('.frame');return f.dataset.slide==='team'&&f.dataset.supervision==='idle'},null,{timeout:20000});
 await page.waitForFunction(()=>window.__supTiming.release!==null,null,{timeout:10000});
 timing=await page.evaluate(()=>{const t=window.__supTiming;return {...t,entryMs:t.fullyReadable-t.mount,holdMs:t.fade-t.fullyReadable,releaseMs:t.release-t.mount,transitionMs:t.release-t.fade};});
 check(timing.fullyReadable!==null&&timing.holdMs>=5650&&timing.holdMs<=6500,'six-second readable hold');
 check(!timing.earlyTeamPortraits,'no team portraits before release');
 if(reduced==='reduce')check(timing.releaseMs>=5650&&timing.releaseMs<=6500,'reduced static release');
 else{
  check(timing.entryMs>=2100&&timing.entryMs<=2750,'entry near 2.5 seconds');
  check(timing.releaseMs>=9750&&timing.releaseMs<=10600,'release near 10.1 seconds');
  check(timing.transitionMs>=1200&&timing.transitionMs<=1900,'handoff near 1.6 seconds');
 }
 await page.waitForFunction(()=>document.querySelectorAll('.team-cards li').length===5&&document.querySelectorAll('.team-cards .cp-photo').length===5,null,{timeout:15000});
 await page.waitForTimeout(reduced==='reduce'?300:3000);
 await page.screenshot({path:'../evidence/'+name+'-team.png'});
 }catch(e){issues.push(phase+': '+String(e));await page.screenshot({path:'../evidence/'+name+'-failure.png'}).catch(()=>{});}
 finally{await page.close()}
 results.push({name,phase,measure,timing,errors,issues,pass:!errors.length&&!issues.length});
}
await browser.close();
await writeFile('../evidence/browser-report.json',JSON.stringify(results,null,2));
for(const r of results)console.log('SUPERVISION_QA '+JSON.stringify(r));
if(results.length!==6||results.some(r=>!r.pass))process.exitCode=1;
