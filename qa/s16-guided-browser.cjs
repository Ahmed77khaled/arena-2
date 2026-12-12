const {chromium}=require("playwright");
const {spawn,spawnSync}=require("node:child_process");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");
const port=4173,baseURL="http://127.0.0.1:"+port+"/";
const output=path.resolve("artifacts/s16");
fs.mkdirSync(output,{recursive:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function waitForServer(server){for(let i=0;i<60;i++){if(server.exitCode!==null)throw Error("Preview exited");try{if((await fetch(baseURL)).ok)return}catch{}await sleep(500)}throw Error("Preview not ready")}
async function profile(browser,p,fixture){
  const context=await browser.newContext({viewport:{width:p.width,height:p.height},deviceScaleFactor:1,reducedMotion:p.reduced?"reduce":"no-preference"});
  const page=await context.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
  const file=(fixture?"synthetic-qa-":"pending-")+p.name;
  const settle=()=>page.waitForFunction(()=>[...document.querySelectorAll(".cm-stage")].every(e=>Number.parseFloat(getComputedStyle(e).opacity)>.98),null,{timeout:12000});
  try{
    await page.goto(baseURL,{waitUntil:"networkidle"});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.openingState==="complete",null,{timeout:8000});
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.slide==="team",null,{timeout:12000});
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.supervision==="idle",null,{timeout:12000});
    await page.emulateMedia({reducedMotion:p.reduced?"reduce":"no-preference"});
    for(let i=0;i<14;i++){await page.keyboard.press("ArrowRight");await page.waitForTimeout(35)}
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.slide==="confusion",null,{timeout:15000});
    await settle();
    const m=await page.evaluate(()=>{
      const rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height}};
      const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
      const frame=q(".frame"),footer=q(".confusion-canvas .deck-bar");
      const stages=all(".cm-stage").map(e=>({name:e.getAttribute("class"),delay:parseFloat(getComputedStyle(e).animationDelay),animation:getComputedStyle(e).animationName,opacity:parseFloat(getComputedStyle(e).opacity)}));
      return {slide:frame.dataset.slide,number:q(".confusion-canvas .deck-bar time strong")?.textContent?.trim(),verified:q(".cm-slide").dataset.verified,badge:q(".cm-badge").textContent,empty:!!q(".cm-empty"),grid:!!q(".cm-grid"),focus:!!q(".cm-error-focus"),example:q(".cm-example").textContent,frame:rect(frame),footer:rect(footer),matrix:rect(q(".cm-matrix")),analysis:rect(q(".cm-analysis")),elements:all(".cm-top,.cm-plot,.cm-legend,.cm-scale,.cm-card,.cm-take").map(rect),cards:all(".cm-card,.cm-take").map(rect),stages,documentOverflow:[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight]};
    });
    await page.screenshot({path:path.join(output,file+".png"),animations:"allow"});
    await fs.promises.writeFile(path.join(output,file+".json"),JSON.stringify({p,fixture,m,errors},null,2));
    assert.equal(m.slide,"confusion");assert.equal(m.number,"16");
    assert.equal(m.verified,String(fixture));assert.equal(m.empty,!fixture);assert.equal(m.grid,fixture);assert.equal(m.focus,fixture);
    assert.equal(m.badge,fixture?"VERIFIED COUNTS":"DRAFT · DATA PENDING");
    assert.equal(m.example.includes("pending"),!fixture);
    assert.ok(m.stages.every(s=>s.opacity>.98&&s.animation===(p.reduced?"none":"cm-reveal")));
    if(!p.reduced){const delay=k=>m.stages.find(s=>s.name?.split(" ").includes(k)).delay;assert.ok(delay("cm-axis-x")<delay(fixture?"cm-diagonal":"cm-cross"));assert.ok(delay(fixture?"cm-diagonal":"cm-cross")<delay("cm-example"));assert.ok(delay("cm-example")<delay("cm-take"))}
    assert.ok(m.matrix.right<=m.analysis.left+1,"columns overlap");
    for(const r of m.elements){assert.ok(r.left>=m.frame.left-1&&r.right<=m.frame.right+1&&r.top>=m.frame.top-1&&r.bottom<=m.footer.top+1,"element outside content area "+JSON.stringify(r))}
    for(let i=1;i<m.cards.length;i++)assert.ok(m.cards[i-1].bottom<=m.cards[i].top+1,"cards overlap");
    assert.deepEqual(m.documentOverflow,[0,0]);assert.deepEqual(errors,[]);
    await page.keyboard.press("ArrowLeft");await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.slide==="comparison");
    await page.keyboard.press("ArrowRight");await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.slide==="confusion");await settle();
    if(!p.reduced){await page.keyboard.press("f");await page.waitForFunction(()=>!!document.fullscreenElement,null,{timeout:5000});await settle();await page.screenshot({path:path.join(output,file+"-fullscreen.png")});await page.keyboard.press("f");await page.waitForFunction(()=>!document.fullscreenElement,null,{timeout:5000})}
    assert.deepEqual(errors,[]);
    const result={profile:p.name,fixture,footerClearance:Math.min(...m.elements.map(r=>m.footer.top-r.bottom)),errors:errors.length,replay:true,fullscreen:!p.reduced};console.log("S16 RESULT",JSON.stringify(result));return result;
  }finally{await context.close()}
}
function build(){const result=spawnSync("npm",["run","build"],{stdio:"inherit"});assert.equal(result.status,0,"fixture build")}
function fixtureManifest(){
  const n=27,labels=Array.from({length:n},(_,i)=>"QA class "+String(i+1).padStart(2,"0")+(i%3===0?" - Synthetic Attempted":""));
  const counts=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?10+i:j===(i+1)%n?1+i%3:0));
  let total=0,correct=0,precision=0,recall=0,f1=0;
  for(let i=0;i<n;i++){const tp=counts[i][i],support=counts[i].reduce((a,b)=>a+b,0),pred=counts.reduce((a,r)=>a+r[i],0);total+=support;correct+=tp;precision+=tp/pred;recall+=tp/support;f1+=2*tp/(support+pred)}
  const metrics={accuracy:correct/total,precisionMacro:precision/n,recallMacro:recall/n,f1Macro:f1/n};
  return {schemaVersion:1,status:"verified",provenance:{repository:"synthetic-qa-only",commit:"a".repeat(40),runId:"fixture",datasetSha256:"b".repeat(64),testSplitSha256:"c".repeat(64)},dataset:{rawRows:total+100,cleanedRows:total+100,featureCount:2,classCount:n,trainRows:100,testRows:total},comparison:{dt:metrics,rf:metrics,xgb:metrics},integratedModel:null,confusionMatrix:{modelId:"dt",testSplitSha256:"c".repeat(64),labels,counts},featureImportance:null,integration:null};
}
(async()=>{
  const profiles=[{name:"desktop-1440-normal",width:1440,height:810,reduced:false},{name:"desktop-1280-reduced",width:1280,height:720,reduced:true},{name:"mobile-landscape-normal",width:844,height:390,reduced:false},{name:"mobile-landscape-reduced",width:844,height:390,reduced:true}];
  const manifestPath=path.resolve("src/shared/data/projectResults.ts"),original=fs.readFileSync(manifestPath,"utf8");
  const all=[];let browser;
  async function run(fixture){const server=spawn("npm",["run","preview","--","--host","127.0.0.1","--port",String(port),"--strictPort"],{stdio:"ignore"});try{await waitForServer(server);for(const p of profiles)all.push(await profile(browser,p,fixture))}finally{server.kill("SIGTERM");await new Promise(r=>setTimeout(r,1000))}}
  try{browser=await chromium.launch({headless:true});await run(false);
    // Ephemeral QA-only build; never commit or deploy the synthetic manifest.
    const start="export const projectResults: ResultsManifest = {",end="\n};";
    const i=original.indexOf(start),j=original.indexOf(end,i);assert.ok(i>=0&&j>i);
    const synthetic=original.slice(0,i)+ "export const projectResults: ResultsManifest = "+JSON.stringify(fixtureManifest())+";"+original.slice(j+end.length);
    try{fs.writeFileSync(manifestPath,synthetic);build();await run(true)}finally{fs.writeFileSync(manifestPath,original);build()}
    await fs.promises.writeFile(path.join(output,"summary.json"),JSON.stringify(all,null,2));
  }finally{if(browser)await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
