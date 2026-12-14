const {chromium}=require("playwright"),{spawn}=require("node:child_process"),assert=require("node:assert/strict"),fs=require("node:fs");
const out="artifacts/d92",url="http://127.0.0.1:4182/";fs.mkdirSync(out,{recursive:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const server=spawn("npm",["run","preview","--","--host","127.0.0.1","--port","4182","--strictPort"],{stdio:"ignore"});let browser;
try{for(let i=0;i<60;i++){try{if((await fetch(url)).ok)break;}catch{}await sleep(500);}
browser=await chromium.launch();const summary=[];
for(const [name,width,height,reduced] of [["desktop",1440,810,false],["mobile",844,390,false],["reduced",1280,720,true]]){
 const page=await browser.newPage({viewport:{width,height},hasTouch:name==="mobile",reducedMotion:"reduce"}),errors=[];
 page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
 const id=s=>page.waitForFunction(s=>document.querySelector(".frame").dataset.slide===s,s);
 const root=()=>page.locator(".slide[data-active=true] .pre-slide");
 const phase=()=>root().getAttribute("data-pre-phase");
 const rows=()=>root().locator(".pre-rows-value span").textContent();
 const next=()=>page.keyboard.press("ArrowRight");
 const snapshot=()=>root().evaluate(r=>({phase:r.dataset.prePhase,rows:r.querySelector(".pre-rows-value span").textContent,early:[...r.querySelectorAll(".pre-step")].slice(0,3).map(e=>+getComputedStyle(e).opacity),late:[...r.querySelectorAll("[data-pre-late]")].map(e=>getComputedStyle(e).visibility),mathOpacity:+getComputedStyle(r.querySelector(".pre-math")).opacity}));
 const ready=()=>page.waitForFunction(()=>document.querySelector(".slide[data-active=true] .pre-slide")?.dataset.prePhase==="complete",null,{timeout:38000});
 try{await page.goto(url,{waitUntil:"networkidle"});await next();await page.waitForFunction(()=>document.querySelector(".frame").dataset.openingState==="complete");await next();await page.waitForFunction(()=>document.querySelector(".frame").dataset.supervisionPhase==="holding");await next();await id("team");await page.waitForFunction(()=>document.querySelector(".frame").dataset.supervision==="idle");
 for(const s of ["intro","problem","objectives","architecture","dataset"]){await next();await id(s);}
 if(!reduced)await page.emulateMedia({reducedMotion:"no-preference"});
 await next();await id("preprocessing");const entered=Date.now();
 if(reduced){await ready();assert.equal(await rows(),"2,084,722");await next();await id("features");summary.push({name,reduced:true});continue;}
 await page.waitForTimeout(5000);const held=await snapshot();assert.equal(held.phase,"waiting");assert.equal(held.rows,"2,099,976");assert.ok(held.early.every(x=>x>.98));assert.ok(held.late.every(x=>x==="hidden"));await page.screenshot({path:out+"/"+name+"-waiting.png"});
 if(name==="desktop"){await next();await next();await id("preprocessing");assert.equal(await phase(),"running");}
 else{await page.waitForFunction(()=>document.querySelector(".slide[data-active=true] .pre-slide")?.dataset.prePhase==="running",null,{timeout:31000});const elapsed=Date.now()-entered;assert.ok(elapsed>=29500&&elapsed<=31500,"fallback "+elapsed);await next();await id("preprocessing");}
 await page.waitForTimeout(1500);assert.equal(await phase(),"running");const mid=Number((await rows()).replaceAll(",",""));assert.ok(mid<2099976&&mid>2084723);await page.screenshot({path:out+"/"+name+"-running.png"});
 await ready();assert.equal(await rows(),"2,084,722");const done=await snapshot();assert.ok(done.mathOpacity>.98&&done.late.every(x=>x==="visible"));await page.screenshot({path:out+"/"+name+"-complete.png"});await next();await id("features");
 await page.keyboard.press("ArrowLeft");await id("preprocessing");assert.equal(await phase(),"waiting");assert.equal(await rows(),"2,099,976");await page.keyboard.press("ArrowLeft");await id("dataset");await next();await id("preprocessing");assert.equal(await phase(),"waiting");await next();await ready();assert.equal(await rows(),"2,084,722");await next();await id("features");assert.deepEqual(errors,[]);summary.push({name,held,mid,done,reentry:true});}finally{await page.close();}
}
console.log(JSON.stringify(summary));fs.writeFileSync(out+"/summary.json",JSON.stringify(summary,null,2));
}finally{if(browser)await browser.close();server.kill("SIGTERM");}})().catch(e=>{console.error(e);process.exitCode=1});
