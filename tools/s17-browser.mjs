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
  await p.locator('.frame[data-slide="importance"]').waitFor();
  const settle=()=>p.waitForFunction(()=>{const s=document.querySelector('.slide[data-active="true"]');return s?.querySelector(".fi-take")&&[...s.querySelectorAll(".fi-stage")].every(e=>+getComputedStyle(e).opacity>=.99)&&document.querySelector(".frame").dataset.motion!=="transition";},null,{timeout:15000});
  await settle();
  const data=await p.evaluate(()=>{const s=document.querySelector('.slide[data-active="true"]');const f=document.querySelector(".frame");const box=e=>{const b=e.getBoundingClientRect();return {left:b.left,right:b.right,top:b.top,bottom:b.bottom,width:b.width,height:b.height}};return {status:s.querySelector(".fi-status").textContent,pending:[...s.querySelectorAll(".fi-score")].map(e=>e.textContent.trim()),bars:s.querySelectorAll(".fi-bar").length,labels:[...s.querySelectorAll(".fi-row-title strong")].map(e=>e.textContent.trim()),chart:box(s.querySelector(".fi-chart")),notes:box(s.querySelector(".fi-notes")),foot:box(s.querySelector(".deck-bar")),content:box(s.querySelector(".fi-body")),frame:box(f),overflow:[...s.querySelectorAll(".fi-context,.fi-row-title,.fi-row,.fi-axis,.fi-note,.fi-take")].filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.textContent),number:s.querySelector("time").textContent.trim(),scroll:document.documentElement.scrollWidth>innerWidth+1};});
  assert.equal(data.pending.length,4);assert.ok(data.pending.every(v=>v==="Pending"));assert.equal(data.bars,0);assert.ok(data.labels.every(v=>v==="Feature pending"));assert.ok(data.chart.right<data.notes.left,"column collision");assert.ok(Math.max(data.chart.bottom,data.notes.bottom)<data.foot.top,"actual content overlaps footer");assert.match(data.status,/DRAFT/);assert.match(data.number,/17\s*\/\s*24/);assert.equal(data.overflow.length,0);assert.ok(data.content.bottom<data.foot.top,"content/footer collision");assert.ok(data.content.left>=data.frame.left&&data.content.right<=data.frame.right);assert.equal(data.scroll,false);
  assert.ok(await p.locator(active).getByRole("button",{name:"Next slide"}).isDisabled());
  await p.screenshot({path:"evidence/"+name+"-final.png"});
  const mesh=await p.locator(".network-mesh").elementHandle();
  await p.keyboard.press("ArrowLeft");await p.locator('.frame[data-slide="confusion"]').waitFor();
  await p.keyboard.press("ArrowRight");await p.locator('.frame[data-slide="importance"]').waitFor();
  const early=await p.locator(active+" .fi-take").evaluate(e=>+getComputedStyle(e).opacity);
  assert.ok(reducedMotion==="reduce"?early>.95:early<.2,"replay state");
  await settle();
  assert.ok(await p.evaluate(e=>e===document.querySelector(".network-mesh"),mesh));
  await p.screenshot({path:"evidence/"+name+"-replay.png"});
  assert.deepEqual(errors,[]);
  return {name,status:"passed",clearance:data.foot.top-data.content.bottom,early,errors,data};
 }catch(e){await p.screenshot({path:"evidence/"+name+"-failure.png"}).catch(()=>{});return {name,status:"failed",error:String(e),errors};}
 finally{await ctx.close();}
}
try{const results=await Promise.all(profiles.map(check));await writeFile("evidence/s17-results.json",JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));assert.ok(results.every(r=>r.status==="passed"))}finally{await browser.close()}
