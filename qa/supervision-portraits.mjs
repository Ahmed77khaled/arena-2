import {chromium} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
const manifest=JSON.parse(await readFile('../evidence/portrait-report.json','utf8'));
const profiles=[['desktop-projector',1440,810,'projector','no-preference'],['desktop-cinematic',1280,720,'cinematic','no-preference'],['mobile-projector',844,390,'projector','no-preference'],['mobile-cinematic',844,390,'cinematic','no-preference'],['desktop-reduced',1440,810,'projector','reduce'],['mobile-reduced',844,390,'cinematic','reduce']];
const browser=await chromium.launch({headless:true});const results=[];
for(const [name,width,height,mode,reduced] of profiles){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:reduced});
 await page.bringToFront();page.setDefaultTimeout(60000);
 const errors=[],issues=[];let phase='load',measure=null;
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('requestfailed',r=>errors.push(r.url()));
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())});
 try{
 await page.goto('http://127.0.0.1:8765/?mode='+mode,{waitUntil:'load'});
 await page.locator('.frame[data-display-mode="'+mode+'"]').waitFor();
 phase='opening';await page.keyboard.press('ArrowRight');
 await page.waitForFunction(()=>document.querySelector('.frame').dataset.openingState==='complete',null,{timeout:90000});
 phase='supervision';await page.keyboard.press('ArrowRight');
 await page.locator('.supervision-bridge').waitFor({state:'attached'});
 await page.waitForFunction(()=>{
  const cs=[...document.querySelectorAll('.sup-card')];
  return cs.length===2&&cs.every(c=>{const i=c.querySelector('img');return i?.complete&&i.naturalWidth>0&&['.sup-portrait','h3','.sup-role'].every(s=>Number(getComputedStyle(c.querySelector(s)).opacity)>.9)&&Number(getComputedStyle(c).opacity)>.9&&Number(getComputedStyle(c.querySelector('.sup-card-content')).opacity)>.9});
 },null,{timeout:15000,polling:'raf'});
 measure=await page.locator('.supervision-bridge').evaluate(b=>{
 const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,w:r.width,h:r.height}};
 const fr=rect(b.closest('.frame'));const title=rect(b.querySelector('.sup-title'));
 const cards=[...b.querySelectorAll('.sup-card')].map(c=>{const i=c.querySelector('img'),n=c.querySelector('h3'),r=c.querySelector('.sup-role'),p=c.querySelector('.sup-portrait');return {color:c.dataset.color,name:n.textContent,role:r.textContent,src:i.currentSrc,width:i.naturalWidth,height:i.naturalHeight,fit:getComputedStyle(i).objectFit,card:rect(c),portrait:rect(p),nameRect:rect(n),roleRect:rect(r),overflow:n.scrollWidth>n.clientWidth+2||r.scrollWidth>r.clientWidth+2}});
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
  check(c.fit==='contain'&&!c.overflow,'contain/no text overflow '+index);
  check(c.card.x>=measure.frame.x-1&&c.card.right<=measure.frame.right+1&&c.card.bottom<=measure.frame.bottom+1,'card contained '+index);
  check(c.portrait.bottom<=c.nameRect.y+1&&c.nameRect.bottom<=c.roleRect.y+1&&c.roleRect.bottom<=c.card.bottom+1,'portrait/name/role clearance '+index);
  check(measure.title.bottom<=c.card.y+1,'title clearance '+index);
 }
 check(measure.cards[0].card.right<=measure.cards[1].card.x,'cards separated');
 phase='team handoff';await page.waitForFunction(()=>{const f=document.querySelector('.frame');return f.dataset.slide==='team'&&f.dataset.supervision==='idle'},null,{timeout:20000});
 await page.waitForFunction(()=>document.querySelectorAll('.team-cards li').length===5&&document.querySelectorAll('.team-cards .cp-photo').length===5,null,{timeout:15000});
 await page.waitForTimeout(reduced==='reduce'?300:3000);
 await page.screenshot({path:'../evidence/'+name+'-team.png'});
 }catch(e){issues.push(phase+': '+String(e));await page.screenshot({path:'../evidence/'+name+'-failure.png'}).catch(()=>{});}
 finally{await page.close()}
 results.push({name,phase,measure,errors,issues,pass:!errors.length&&!issues.length});
}
await browser.close();
await writeFile('../evidence/browser-report.json',JSON.stringify(results,null,2));
for(const r of results)console.log('SUPERVISION_QA '+JSON.stringify(r));
if(results.length!==6||results.some(r=>!r.pass))process.exitCode=1;
