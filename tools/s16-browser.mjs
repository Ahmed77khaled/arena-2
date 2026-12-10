import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { mkdir, writeFile } from "node:fs/promises";
const profiles=[[1440,810,"projector","no-preference"],[1280,720,"cinematic","no-preference"],[1440,810,"projector","reduce"],[1280,720,"cinematic","reduce"]];
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
await mkdir("evidence",{recursive:true});
const active='.slide[data-active="true"]';
async function check([width,height,mode,reducedMotion]){
 const name=[width,height,mode,reducedMotion].join("-");
 const ctx=await browser.newContext({viewport:{width,height},reducedMotion});
 const p=await ctx.newPage();
 const errors=[];
 p.on("pageerror",e=>errors.push(String(e)));p.on("console",m=>{if(m.type()==="error")errors.push(m.text())});p.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url())});p.on("requestfailed",r=>errors.push(r.url()+" "+r.failure()?.errorText));
 try{
  await p.goto("http://127.0.0.1:8790/?mode="+mode);
  await p.locator('.frame[data-opening-state="waiting"]').waitFor();
  await p.keyboard.press("ArrowRight");
  await p.locator('.frame[data-opening-state="complete"]').waitFor({timeout:35000});
  await p.keyboard.press("ArrowRight");
  await p.locator('.frame[data-slide="team"]').waitFor({timeout:25000});
  await p.locator(".supervision-bridge").waitFor({state:"detached",timeout:25000});
  await p.keyboard.press("End");
  await p.locator('.frame[data-slide="confusion"]').waitFor();
  const settle=()=>p.waitForFunction(()=>{const s=document.querySelector('.slide[data-active="true"]');return s?.querySelector(".cm-take")&&[...s.querySelectorAll(".cm-stage")].every(e=>+getComputedStyle(e).opacity>=.99)&&document.querySelector(".frame").dataset.motion!=="transition";},null,{timeout:15000});
  await settle();
  const data=await p.evaluate(()=>{const s=document.querySelector('.slide[data-active="true"]');const f=document.querySelector(".frame");const box=e=>{const b=e.getBoundingClientRect();return {left:b.left,right:b.right,top:b.top,bottom:b.bottom,width:b.width,height:b.height}};return {status:s.querySelector(".cm-badge").textContent,pending:s.querySelector(".cm-empty strong").textContent,grid:s.querySelectorAll(".cm-grid rect").length,cards:[...s.querySelectorAll(".cm-pending")].map(e=>e.textContent.trim()),foot:box(s.querySelector(".deck-bar")),content:box(s.querySelector(".cm-body")),frame:box(f),overflow:[...s.querySelectorAll(".cm-top,.cm-card,.cm-legend,.cm-empty,.cm-take")].filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.textContent),number:s.querySelector("time").textContent.trim(),scroll:document.documentElement.scrollWidth>innerWidth+1};});
  assert.equal(data.pending,"Matrix pending");assert.equal(data.grid,0);assert.equal(data.cards.length,2);assert.ok(data.cards.every(v=>v.startsWith("Pending")));assert.match(data.status,/DRAFT/);assert.match(data.number,/16\s*\/\s*24/);assert.equal(data.overflow.length,0);assert.ok(data.content.bottom<data.foot.top,"content/footer collision");assert.ok(data.content.left>=data.frame.left&&data.content.right<=data.frame.right);assert.equal(data.scroll,false);
  assert.ok(await p.locator(active).getByRole("button",{name:"Next slide"}).isDisabled());
  await p.screenshot({path:"evidence/"+name+"-final.png"});
  const mesh=await p.locator(".network-mesh").elementHandle();
  await p.keyboard.press("ArrowLeft");await p.locator('.frame[data-slide="comparison"]').waitFor();
  await p.keyboard.press("ArrowRight");await p.locator('.frame[data-slide="confusion"]').waitFor();
  const early=await p.locator(active+" .cm-take").evaluate(e=>+getComputedStyle(e).opacity);
  assert.ok(reducedMotion==="reduce"?early>.95:early<.2,"replay state");
  await settle();
  assert.ok(await p.evaluate(e=>e===document.querySelector(".network-mesh"),mesh));
  await p.screenshot({path:"evidence/"+name+"-replay.png"});
  assert.deepEqual(errors,[]);
  return {name,status:"passed",clearance:data.foot.top-data.content.bottom,early,errors,data};
 }catch(e){await p.screenshot({path:"evidence/"+name+"-failure.png"}).catch(()=>{});return {name,status:"failed",error:String(e),errors};}
 finally{await ctx.close();}
}
try{const results=await Promise.all(profiles.map(check));await writeFile("evidence/s16-results.json",JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));assert.ok(results.every(r=>r.status==="passed"))}finally{await browser.close()}
