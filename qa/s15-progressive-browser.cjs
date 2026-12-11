const {chromium}=require("playwright");
const {spawn}=require("node:child_process");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");

const port=4173,baseURL=`http://127.0.0.1:${port}/`;
const output=path.resolve("artifacts/s15");
fs.mkdirSync(output,{recursive:true});
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));

async function waitForServer(server){
  for(let i=0;i<60;i++){
    if(server.exitCode!==null)throw new Error("Vite preview exited before becoming ready");
    try{if((await fetch(baseURL)).ok)return}catch{}
    await sleep(500);
  }
  throw new Error("Vite preview did not become ready");
}
async function readStages(page){
  return page.evaluate(()=>{
    const opacity=selector=>{const e=document.querySelector(selector);return e?Number.parseFloat(getComputedStyle(e).opacity):null};
    const many=selector=>[...document.querySelectorAll(selector)].map(e=>Number.parseFloat(getComputedStyle(e).opacity));
    return {
      context:opacity(".mc-context"),
      modelHeading:opacity(".mc-table thead th:first-child"),
      modelRows:many(".mc-table tbody th"),
      accuracy:many('td[data-metric="accuracy"]'),
      precision:many('td[data-metric="precisionMacro"]'),
      recall:many('td[data-metric="recallMacro"]'),
      f1Header:opacity('th[data-metric="f1Macro"]'),
      f1:many('td[data-metric="f1Macro"]'),
      reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      delays:[...document.querySelectorAll(".mc-stage")].slice(0,8).map(e=>({className:e.className,delay:getComputedStyle(e).animationDelay,animation:getComputedStyle(e).animationName,opacity:getComputedStyle(e).opacity})),
    };
  });
}
async function runProfile(browser,profile){
  const context=await browser.newContext({
    viewport:{width:profile.width,height:profile.height},
    deviceScaleFactor:1,
    reducedMotion:profile.reduced?"reduce":"no-preference",
  });
  const page=await context.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
  try{
    await page.goto(baseURL,{waitUntil:"networkidle"});
    // Complete the opening deterministically, then restore the profile's motion mode.
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.openingState==="complete",null,{timeout:8000});
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.slide==="team",null,{timeout:12000});
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.supervision==="idle",null,{timeout:12000});
    await page.emulateMedia({reducedMotion:profile.reduced?"reduce":"no-preference"});
    for(let i=0;i<13;i++){
      await page.keyboard.press("ArrowRight");
      await page.waitForTimeout(35);
    }
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.slide==="comparison",null,{timeout:15000});

    let progression=null;
    if(!profile.reduced){
      await page.waitForTimeout(2150);
      const modelFirst=await readStages(page);
      await page.screenshot({path:path.join(output,`s15-${profile.name}-early.png`),fullPage:false});
      process.stdout.write("S15 EARLY "+profile.name+" "+JSON.stringify(modelFirst)+"\\n");
      assert.ok(modelFirst.context>.98,"context must appear first");
      assert.ok(modelFirst.modelHeading>.98,"Model heading must appear before metric columns");
      assert.ok(modelFirst.modelRows.every(v=>v>.9),"model names must appear before metric values");
      assert.ok(modelFirst.accuracy.every(v=>v<.05),"metric values must wait until after model names");
      assert.ok(modelFirst.f1.every(v=>v<.05),"Macro F1 must remain staged until its turn");
      await page.waitForTimeout(1400);
      const metricsMiddle=await readStages(page);
      assert.ok(metricsMiddle.accuracy.every(v=>v>.98),"Accuracy column must appear first");
      assert.ok(metricsMiddle.precision.every(v=>v>.98),"Macro Precision must follow Accuracy");
      assert.ok(metricsMiddle.recall.every(v=>v<.05),"Macro Recall must wait for its turn");
      assert.ok(metricsMiddle.f1.every(v=>v<.05),"Macro F1 must remain the final metric column");
      progression={modelFirst,metricsMiddle};
      await page.waitForTimeout(2300);
    }else{
      await page.waitForFunction(()=>[...document.querySelectorAll(".mc-stage")].every(e=>Number.parseFloat(getComputedStyle(e).opacity)>.98),null,{timeout:4000});
    }
    await page.waitForFunction(()=>[...document.querySelectorAll(".mc-stage")].every(e=>Number.parseFloat(getComputedStyle(e).opacity)>.98),null,{timeout:6000});
    const metrics=await page.evaluate(()=>{
      const rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height}};
      const frame=document.querySelector(".frame"),table=document.querySelector(".mc-table"),content=document.querySelector(".mc-content"),insight=document.querySelector(".mc-insight"),footer=document.querySelector(".comparison-canvas .deck-bar");
      const cells=[...table.querySelectorAll("tbody td")];
      return {
        slide:frame.dataset.slide,number:document.querySelector(".comparison-canvas .deck-bar time strong")?.textContent?.trim(),
        denominator:document.querySelector(".comparison-canvas .deck-bar time span")?.textContent?.trim(),
        verified:document.querySelector(".mc-slide")?.dataset.verified,
        integrationVerified:document.querySelector(".mc-slide")?.dataset.integrationVerified,
        status:document.querySelector(".mc-status")?.textContent?.trim(),
        models:[...table.querySelectorAll("tbody th")].map(e=>e.textContent.trim()),
        headers:[...table.querySelectorAll("thead th")].map(e=>e.textContent.trim()),
        cells:cells.map(e=>({metric:e.dataset.metric,model:e.dataset.model,value:e.textContent.trim(),pending:e.dataset.pending,best:e.dataset.best})),
        pendingCount:cells.filter(e=>e.dataset.pending==="true"&&e.textContent.trim()==="Pending").length,
        bestCount:table.querySelectorAll(".mc-best").length,
        integratedCount:table.querySelectorAll(".mc-integrated").length,
        f1Focus:table.querySelector('th[data-metric="f1Macro"]')?.classList.contains("mc-f1-col"),
        frame:rect(frame),content:rect(content),table:rect(table),insight:rect(insight),footer:rect(footer),
        stageOpacities:[...document.querySelectorAll(".mc-stage")].map(e=>Number.parseFloat(getComputedStyle(e).opacity)),
        frameOverflow:[frame.scrollWidth-frame.clientWidth,frame.scrollHeight-frame.clientHeight],
        documentOverflow:[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight],
      };
    });
    const inside=(a,b,t=1)=>a.left>=b.left-t&&a.top>=b.top-t&&a.right<=b.right+t&&a.bottom<=b.bottom+t;
    assert.equal(metrics.slide,"comparison");
    assert.equal(metrics.number,"15");
    assert.equal(metrics.denominator,"/ 24");
    assert.deepEqual(metrics.models,["Decision Tree","Random Forest","XGBoost"]);
    assert.deepEqual(metrics.headers,["Model","Accuracy","Macro Precision","Macro Recall","Macro F1"]);
    assert.equal(metrics.verified,"false");
    assert.equal(metrics.integrationVerified,"false");
    assert.equal(metrics.status,"DRAFT · RESULTS PENDING");
    assert.equal(metrics.pendingCount,12);
    assert.equal(metrics.bestCount,0);
    assert.equal(metrics.integratedCount,0);
    assert.equal(metrics.f1Focus,true);
    assert.ok(metrics.stageOpacities.every(v=>v>.98),"all stages must settle visibly");
    assert.ok(inside(metrics.content,metrics.frame),"content must remain inside the slide frame");
    assert.ok(inside(metrics.table,metrics.frame),"comparison table must remain inside the frame");
    assert.ok(metrics.table.bottom<metrics.insight.top,"table must clear the takeaway");
    assert.ok(metrics.insight.bottom<metrics.footer.top,"takeaway must clear navigation footer");
    assert.ok(metrics.footer.top-metrics.insight.bottom>=20,"footer clearance must remain at least 20 CSS px");
    assert.deepEqual(metrics.documentOverflow,[0,0],"document must not overflow");
    assert.deepEqual(metrics.frameOverflow,[0,0],"slide frame must not scroll");
    assert.deepEqual(errors,[],"no console or page errors");
    const filename=`s15-${profile.name}.png`;
    await page.screenshot({path:path.join(output,filename),fullPage:false,animations:"allow"});
    await fs.promises.writeFile(path.join(output,`s15-${profile.name}.json`),JSON.stringify({profile,metrics,progression,errors},null,2));
    return {profile:profile.name,slide:metrics.slide,number:metrics.number,pending:metrics.pendingCount,footerClearance:Math.round((metrics.footer.top-metrics.insight.bottom)*100)/100,noOverflow:true,errors:errors.length};
  }finally{await context.close()}
}
(async()=>{
  const server=spawn("npm",["run","preview","--","--host","127.0.0.1","--port",String(port),"--strictPort"],{stdio:"ignore",env:{...process.env}});
  let browser;
  try{
    await waitForServer(server);
    browser=await chromium.launch({headless:true});
    const profiles=[
      {name:"projector-1440x810-normal",width:1440,height:810,reduced:false},
      {name:"cinematic-1280x720-normal",width:1280,height:720,reduced:false},
      {name:"projector-1440x810-reduced",width:1440,height:810,reduced:true},
      {name:"cinematic-1280x720-reduced",width:1280,height:720,reduced:true},
    ];
    const results=[];
    for(const profile of profiles)results.push(await runProfile(browser,profile));
    await fs.promises.writeFile(path.join(output,"summary.json"),JSON.stringify(results,null,2));
    process.stdout.write(JSON.stringify(results,null,2)+"\n");
  }finally{if(browser)await browser.close();server.kill("SIGTERM")}
})().catch(error=>{process.stderr.write(error.stack||String(error));process.exitCode=1});
