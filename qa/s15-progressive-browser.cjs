const {chromium}=require("playwright");
const {spawn}=require("node:child_process");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const port=4173,baseURL="http://127.0.0.1:"+port+"/";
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
async function runProfile(browser,profile){
  const context=await browser.newContext({viewport:{width:profile.width,height:profile.height},deviceScaleFactor:1,reducedMotion:profile.reduced?"reduce":"no-preference"});
  const page=await context.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
  try{
    await page.goto(baseURL,{waitUntil:"networkidle"});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.openingState==="complete",null,{timeout:8000});
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.slide==="team",null,{timeout:12000});
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.supervision==="idle",null,{timeout:12000});
    await page.emulateMedia({reducedMotion:profile.reduced?"reduce":"no-preference"});
    for(let i=0;i<13;i++){await page.keyboard.press("ArrowRight");await page.waitForTimeout(35)}
    await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.slide==="comparison",null,{timeout:15000});
    await page.waitForFunction(()=>[...document.querySelectorAll(".mc-stage")].every(e=>Number.parseFloat(getComputedStyle(e).opacity)>.98),null,{timeout:10000});
    const timing=await page.evaluate(()=>{
      const delay=e=>Number.parseFloat(getComputedStyle(e).animationDelay);
      const name=e=>getComputedStyle(e).animationName;
      const keys=["accuracy","precisionMacro","recallMacro","f1Macro"];
      return {
        reducedMotion:matchMedia("(prefers-reduced-motion: reduce)").matches,
        context:delay(document.querySelector(".mc-context")),
        modelHeading:delay(document.querySelector(".mc-table thead th:first-child")),
        modelRows:[...document.querySelectorAll(".mc-table tbody th")].map(delay),
        metricHeaders:keys.map(k=>delay(document.querySelector('th[data-metric="'+k+'"]'))),
        metricCells:keys.map(k=>delay(document.querySelector('td[data-metric="'+k+'"]'))),
        insight:delay(document.querySelector(".mc-insight")),
        animations:[...document.querySelectorAll(".mc-stage")].map(name),
      };
    });
    if(profile.reduced){
      assert.equal(timing.reducedMotion,true);
      assert.ok(timing.animations.every(name=>name==="none"),"reduced motion must settle without staged animation");
    }else{
      assert.equal(timing.reducedMotion,false);
      assert.ok(timing.animations.every(name=>name==="mc-reveal"),"normal mode must use the staged reveal");
      assert.ok(timing.context<timing.modelHeading,"context precedes the table");
      assert.ok(timing.modelHeading<Math.min(...timing.modelRows),"Model heading precedes model names");
      assert.ok(Math.max(...timing.modelRows)<Math.min(...timing.metricHeaders),"all model names precede metric columns");
      for(let i=0;i<4;i++){
        assert.ok(timing.metricHeaders[i]<timing.metricCells[i],"each metric heading precedes its values");
        if(i<3)assert.ok(timing.metricCells[i]<timing.metricHeaders[i+1],"metric columns reveal in sequence");
      }
      assert.ok(Math.max(...timing.metricCells)<timing.insight,"takeaway appears after the comparison");
    }
    const metrics=await page.evaluate(()=>{
      const rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height}};
      const frame=document.querySelector(".frame"),title=document.querySelector(".mc-slide .deck-title"),figure=document.querySelector(".mc-slide .slide-figure"),context=document.querySelector(".mc-context"),table=document.querySelector(".mc-table"),content=document.querySelector(".mc-content"),insight=document.querySelector(".mc-insight"),footer=document.querySelector(".comparison-canvas .deck-bar");
      const cells=[...table.querySelectorAll("tbody td")];
      return {
        slide:frame.dataset.slide,number:document.querySelector(".comparison-canvas .deck-bar time strong")?.textContent?.trim(),
        denominator:document.querySelector(".comparison-canvas .deck-bar time span")?.textContent?.trim(),
        verified:document.querySelector(".mc-slide")?.dataset.verified,integrationVerified:document.querySelector(".mc-slide")?.dataset.integrationVerified,
        status:document.querySelector(".mc-status")?.textContent?.trim(),
        models:[...table.querySelectorAll("tbody th")].map(e=>e.textContent.trim()),
        headers:[...table.querySelectorAll("thead th")].map(e=>e.textContent.trim()),
        cells:cells.map(e=>({metric:e.dataset.metric,model:e.dataset.model,value:e.textContent.trim(),pending:e.dataset.pending,best:e.dataset.best})),
        pendingCount:cells.filter(e=>e.dataset.pending==="true"&&e.textContent.trim()==="Pending").length,
        bestCount:table.querySelectorAll(".mc-best").length,integratedCount:table.querySelectorAll(".mc-integrated").length,
        f1Focus:table.querySelector('th[data-metric="f1Macro"]')?.classList.contains("mc-f1-col"),
        frame:rect(frame),title:rect(title),figure:rect(figure),context:rect(context),content:rect(content),table:rect(table),insight:rect(insight),footer:rect(footer),
        stageOpacities:[...document.querySelectorAll(".mc-stage")].map(e=>Number.parseFloat(getComputedStyle(e).opacity)),
        frameOverflow:[frame.scrollWidth-frame.clientWidth,frame.scrollHeight-frame.clientHeight],
        documentOverflow:[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight],
      };
    });
    const filename="s15-"+profile.name+".png";
    await page.screenshot({path:path.join(output,filename),fullPage:false,animations:"allow"});
    await fs.promises.writeFile(path.join(output,"s15-"+profile.name+".json"),JSON.stringify({profile,metrics,timing,errors},null,2));
    process.stdout.write("S15 METRICS "+profile.name+" "+JSON.stringify({frameOverflow:metrics.frameOverflow,documentOverflow:metrics.documentOverflow,frame:metrics.frame,content:metrics.content,table:metrics.table,insight:metrics.insight,footer:metrics.footer,timing})+"\\n");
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
    assert.ok(inside(metrics.title,metrics.frame),"title must remain inside the slide frame");
    assert.ok(inside(metrics.figure,metrics.frame),"figure marker must remain inside the slide frame");
    assert.ok(inside(metrics.context,metrics.frame),"evaluation context must remain inside the slide frame");
    assert.ok(inside(metrics.content,metrics.frame),"content must remain inside the slide frame");
    assert.ok(inside(metrics.table,metrics.frame),"comparison table must remain inside the frame");
    assert.ok(metrics.table.bottom<metrics.insight.top,"table must clear the takeaway");
    assert.ok(metrics.insight.bottom<metrics.footer.top,"takeaway must clear navigation footer");
    assert.ok(metrics.footer.top-metrics.insight.bottom>=20,"footer clearance must remain at least 20 CSS px");
    assert.deepEqual(metrics.documentOverflow,[0,0],"document must not overflow");
    assert.deepEqual(errors,[],"no console or page errors");
    return {profile:profile.name,slide:metrics.slide,number:metrics.number,pending:metrics.pendingCount,footerClearance:Math.round((metrics.footer.top-metrics.insight.bottom)*100)/100,reducedMotion:timing.reducedMotion,noOverflow:true,errors:errors.length};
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
