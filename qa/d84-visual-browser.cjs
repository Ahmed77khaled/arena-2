const {chromium}=require("playwright"),{spawn}=require("node:child_process"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const out=path.resolve("artifacts/d84"),url="http://127.0.0.1:4174/";fs.mkdirSync(out,{recursive:true});
const profiles=[
  {name:"desktop-normal",width:1440,height:810,touch:false,reduced:false},
  {name:"desktop-reduced",width:1280,height:720,touch:false,reduced:true},
  {name:"touch-reduced",width:844,height:390,touch:true,reduced:true}
];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function ready(){for(let i=0;i<60;i++){try{if((await fetch(url)).ok)return}catch{}await sleep(500)}throw Error("preview unavailable")}
const ids=["team","intro","problem","objectives","architecture","dataset","preprocessing","features","imbalance","ml","dt","rf","xgb","comparison","confusion","importance","integration","api","dashboard","demo","limitations","future-work","conclusion"];
const targets=new Set(["dt","rf","confusion","integration","api","dashboard","demo","future-work"]);
async function profile(browser,p){
 const ctx=await browser.newContext({viewport:{width:p.width,height:p.height},deviceScaleFactor:1,reducedMotion:"reduce",hasTouch:p.touch}),page=await ctx.newPage(),errors=[],checks=[];
 page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
 const slide=id=>page.waitForFunction(id=>document.querySelector(".frame")?.dataset.slide===id,id,{timeout:15000});
 const shot=s=>page.screenshot({path:path.join(out,p.name+"-"+s+".png")});
 try{
  await page.goto(url,{waitUntil:"networkidle"});
  await page.keyboard.press("ArrowRight");await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.openingState==="complete",null,{timeout:8000});
  await page.keyboard.press("ArrowRight");await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.supervisionPhase==="holding");await page.keyboard.press("ArrowRight");await slide("team");
  await page.waitForFunction(()=>document.querySelector(".frame")?.dataset.supervision==="idle",null,{timeout:12000});
  for(let i=0;i<ids.length;i++){
   const id=ids[i];
   if(i>0){
    if(["preprocessing","dt","confusion"].includes(id)&&!p.reduced)await page.emulateMedia({reducedMotion:"no-preference"});
    await page.keyboard.press("ArrowRight");await slide(id);
   }
   if(id==="preprocessing"){
    if(!p.reduced){
      await page.waitForTimeout(5000);
      const waiting=await page.locator(".slide[data-active=true] .pre-slide").evaluate(r=>({phase:r.dataset.prePhase,rows:r.querySelector(".pre-rows-value span").textContent,late:[...r.querySelectorAll("[data-pre-late]")].every(e=>getComputedStyle(e).visibility==="hidden")}));
      assert.deepEqual(waiting,{phase:"waiting",rows:"2,099,976",late:true});await shot("preprocessing-waiting");
      await page.evaluate(()=>{window.__d92Cue=performance.now()});
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("ArrowRight");await slide("preprocessing");
    }
    const timing=await page.evaluate(async reduced=>{
     const root=document.querySelector(".slide[data-active=true] .pre-slide"),node=root.querySelector(".pre-rows-value span");
     const start=reduced?performance.now():window.__d92Cue,samples=[];let last="",first=null,duplicatesDone=null,final=null;
     while(performance.now()-start<12000){
      const val=node.textContent.trim(),ms=performance.now()-start;
      if(val!==last){samples.push({val,ms});last=val}
      if(!reduced&&val!=="2,099,976"&&first===null)first=ms;
      if(val==="2,084,723"&&duplicatesDone===null)duplicatesDone=ms;
      if(val==="2,084,722"&&final===null)final=ms;
      if(final!==null&&getComputedStyle(root.querySelector(".pre-math")).opacity>.98&&getComputedStyle(root.closest(".slide")).visibility==="visible")break;
      await new Promise(requestAnimationFrame);
     }
     return {first,duplicatesDone,final,initial:samples[0]?.val,last,samples:samples.length,equation:root.querySelector(".pre-math").textContent};
    },p.reduced);
    assert.equal(timing.last,"2,084,722");assert.match(timing.equation,/2,099,976.*15,253.*1.*2,084,722/s);
    if(!p.reduced){assert.ok(Number(timing.initial.replaceAll(",",""))<=2099976 && Number(timing.initial.replaceAll(",",""))>2084723);assert.ok(timing.first>=0&&timing.first<=500,JSON.stringify(timing));assert.ok(timing.duplicatesDone-timing.first>=2500&&timing.duplicatesDone-timing.first<=3250,JSON.stringify(timing));assert.ok(timing.final>timing.duplicatesDone);assert.ok(timing.samples>30)}
    console.log("D92 PREPROCESSING",p.name,JSON.stringify(timing));await page.waitForFunction(()=>document.querySelector(".slide[data-active=true] .pre-slide").dataset.prePhase==="complete");await shot("preprocessing-final");await page.emulateMedia({reducedMotion:"reduce"});
   }
   if(id==="dt"&&!p.reduced){
    const dt=await page.evaluate(async()=>{
      const root=document.querySelector(".slide[data-active=true] .dt-slide"),q=root.querySelector(".dt-question"),start=performance.now();
      let rate=null,settled=null;while(performance.now()-start<8500){
       const anim=q.getAnimations().find(a=>"animationName" in a);
       if(anim)rate=anim.playbackRate;
       if(getComputedStyle(q).opacity>.98&&getComputedStyle(root.closest(".slide")).visibility==="visible"){settled=performance.now()-start;break}
       await new Promise(requestAnimationFrame);
      }return {rate,settled};
    });
    assert.equal(dt.rate,1.75);assert.ok(dt.settled>=4800&&dt.settled<=6900,JSON.stringify(dt));console.log("D87 DECISION TREE",JSON.stringify(dt));await shot("decision-tree-final");await page.emulateMedia({reducedMotion:"reduce"});
   }
   if(id==="confusion"){
    const m=await page.evaluate(()=>{const r=document.querySelector(".slide[data-active=true] .cm-slide");const d=[...r.querySelectorAll(".cm-diagonal .cm-cell")],e=[...r.querySelectorAll(".cm-offdiag .cm-cell")];return {diagonal:d.length,errors:e.length,delays:d.map(x=>getComputedStyle(x).animationDelay),errorDelays:e.map(x=>getComputedStyle(x).animationDelay),axis:r.querySelector(".cm-grid")?.getAttribute("aria-label"),text:r.textContent}});
    assert.equal(m.diagonal,27);assert.ok(m.errors>1);assert.match(m.axis,/rows actual, columns predicted, 27 classes/);assert.match(m.text,/SAVED V4 · 419,996 FLOWS/);
    if(!p.reduced){
     assert.equal(new Set(m.delays).size,27);assert.ok(new Set(m.errorDelays).size>1);
     await page.waitForFunction(()=>{let a=[...document.querySelectorAll(".slide[data-active=true] .cm-diagonal .cm-cell")];let k=a.filter(e=>+getComputedStyle(e).opacity>.05).length;return k>0&&k<a.length},null,{timeout:8000});
     await shot("matrix-diagonal-progress");
     await page.waitForFunction(()=>{let a=[...document.querySelectorAll(".slide[data-active=true] .cm-offdiag .cm-cell")];let k=a.filter(e=>+getComputedStyle(e).opacity>.05).length;return k>0&&k<a.length},null,{timeout:8000});
     await shot("matrix-errors-progress");
    }
    await page.waitForFunction(()=>[...document.querySelectorAll(".slide[data-active=true] .cm-cell,.slide[data-active=true] .cm-stage")].every(x=>+getComputedStyle(x).opacity>.98),null,{timeout:10000});
    // Wait for the visible parent, not just its already-settled children in reduced motion.
    await page.waitForFunction(()=>{const s=document.querySelector(".slide[data-active=true]");return s&&getComputedStyle(s).visibility==="visible"&&+getComputedStyle(s).opacity>.98},null,{timeout:5000});
    const matrixAudit=async()=>page.evaluate(()=>{const s=document.querySelector(".slide[data-active=true]"),r=s.querySelector(".cm-slide"),rect=e=>e.getBoundingClientRect().toJSON(),nodes=[".cm-top",".cm-grid",".cm-axis-x",".cm-axis-y",".cm-legend",".cm-scale",".cm-summary",".cm-example",".cm-rare",".cm-take"];return {totals:[...r.querySelectorAll("[data-total]")].map(e=>e.innerText),example:r.querySelector(".cm-example").innerText,rare:r.querySelector(".cm-rare").innerText,heading:rect(r.querySelector(".deck-title")),body:rect(r.querySelector(".cm-body")),footer:rect(s.querySelector(".deck-bar")),boxes:nodes.map(k=>({k,...rect(r.querySelector(k))})),frame:rect(r),visible:nodes.every(k=>{const e=r.querySelector(k);return getComputedStyle(e).visibility==="visible"&&+getComputedStyle(e).opacity>.98}),cells:[...r.querySelectorAll(".cm-diagonal .cm-cell,.cm-offdiag .cm-cell")].map(e=>({value:e.querySelector("title").textContent,opacity:Number(e.getAttribute("fill-opacity"))})),grid:r.querySelectorAll('rect[fill="none"][stroke="#28475c"]').length}});
    const verifyMatrix=m=>{assert.deepEqual(m.totals,["419,629","367"]);assert.match(m.example,/Portscan[\s\S]*Infiltration - Portscan[\s\S]*142/);assert.match(m.rare,/Infiltration: 0\/7 correctly classified/);assert.equal(m.grid,729);assert.ok(m.visible);assert.ok(m.body.top>=m.heading.bottom+2,"Title clearance "+(m.body.top-m.heading.bottom)+"px");assert.ok(m.body.bottom<=m.footer.top+1,JSON.stringify(m));for(const b of m.boxes){assert.ok(b.left>=m.frame.left-1&&b.right<=m.frame.right+1&&b.top>=m.heading.bottom-1&&b.bottom<=m.footer.top+1&&b.width>0&&b.height>0,b.k+" "+JSON.stringify(b))}const boxes=Object.fromEntries(m.boxes.map(b=>[b.k,b]));assert.ok(boxes[".cm-grid"].width>=m.frame.height*.39,JSON.stringify(boxes));for(const [a,b] of [[".cm-top",".cm-axis-x"],[".cm-axis-x",".cm-grid"],[".cm-grid",".cm-legend"],[".cm-legend",".cm-scale"],[".cm-summary",".cm-example"],[".cm-example",".cm-rare"],[".cm-rare",".cm-take"]])assert.ok(boxes[a].bottom<=boxes[b].top+1,a+" overlaps "+b);assert.ok(m.cells.every(c=>c.opacity>=0&&c.opacity<=1));assert.equal(m.cells.slice(0,27).reduce((sum,c)=>sum+Number(c.value.split(": ").at(-1)),0),419629);assert.equal(m.cells.slice(27).reduce((sum,c)=>sum+Number(c.value.split(": ").at(-1)),0),367)};
    const audit=await matrixAudit();verifyMatrix(audit);console.log("D89 MATRIX",p.name,JSON.stringify({...audit,cells:undefined}));fs.writeFileSync(path.join(out,p.name+"-matrix-audit.json"),JSON.stringify(audit,null,2));
    await shot("matrix-final");await page.emulateMedia({reducedMotion:"reduce"});
    await page.keyboard.press("ArrowRight");await slide("importance");await page.keyboard.press("ArrowLeft");await slide("confusion");
    await page.waitForFunction(()=>{const s=document.querySelector(".slide[data-active=true]");return s&&getComputedStyle(s).visibility==="visible"&&+getComputedStyle(s).opacity>.98&&[...s.querySelectorAll(".cm-stage,.cm-cell")].every(x=>+getComputedStyle(x).opacity>.98)},null,{timeout:8000});
    verifyMatrix(await matrixAudit());await shot("matrix-replay");
   }
   // D85: wait for the visible progress rail and its exact active segment, not the hidden counter.
   await page.waitForFunction(expected=>{const s=document.querySelector(".slide[data-active=true]"),rail=s?.querySelector(".deck-progress"),active=rail?.querySelector("[data-state=current]");if(!s||!rail||!active)return false;const css=getComputedStyle(rail),r=rail.getBoundingClientRect();return getComputedStyle(s).visibility==="visible"&&+getComputedStyle(s).opacity>.98&&css.visibility==="visible"&&css.display!=="none"&&r.width>0&&r.height>0&&[...rail.children].indexOf(active)===expected-1},i+2,{timeout:5000});
   const m=await page.evaluate(()=>{const f=document.querySelector(".frame"),s=document.querySelector(".slide[data-active=true]"),b=s.querySelector(".deck-bar"),rail=b.querySelector(".deck-progress"),rc=e=>{const r=e.getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height}};const notes=[...s.querySelectorAll(".dt-question,.rf-question,.ml-summary-band,.mi-take,.api-take,.portal-take,.cm-take,.fw-takeaway")].map(e=>({className:e.className,rect:rc(e)}));return {frame:rc(f),footer:rc(b),rail:rc(rail),counter:b.querySelector("time")?.textContent,hidden:[...b.querySelectorAll(":scope > .nav,:scope > .seq,:scope > time,:scope > .full")].map(e=>({visibility:getComputedStyle(e).visibility,pointerEvents:getComputedStyle(e).pointerEvents})),activeIndex:[...rail.children].findIndex(e=>e.dataset.state==="current"),rule:getComputedStyle(b).borderTopWidth,nav:[...b.querySelectorAll(".nav")].map(e=>getComputedStyle(e).display),segments:rail.children.length,current:rail.querySelectorAll("[data-state=current]").length,notes,overflow:[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight]}});
   assert.equal(m.rule,"0px",id+" footer border");assert.equal(m.segments,24);assert.equal(m.current,1);assert.equal(m.counter.replace(/\s/g,""),String(i+2).padStart(2,"0")+"/24");
   assert.ok(m.rail.bottom<=m.frame.bottom+1&&m.frame.bottom-m.rail.bottom<m.frame.height*.045,id+" progress position");
   assert.equal(m.hidden.length,5,id+" footer chrome count");assert.ok(m.hidden.every(x=>x.visibility==="hidden"&&x.pointerEvents==="none"),id+" hidden footer chrome");assert.equal(m.activeIndex,i+1,id+" correct active progress segment");
   for(const note of m.notes){assert.ok(note.rect.bottom<=m.footer.top+1,id+" footer collision "+JSON.stringify(note));assert.ok(note.rect.left>=m.frame.left-1&&note.rect.right<=m.frame.right+1,id+" text overflow")}
   assert.deepEqual(m.overflow,[0,0]);checks.push({id,m});
   if(targets.has(id)&&id!=="confusion")await shot(id);
  }
  await page.keyboard.press("ArrowLeft");await slide("future-work");await page.keyboard.press("ArrowRight");await slide("conclusion");
  if(!p.touch){await page.keyboard.press("f");await page.waitForFunction(()=>!!document.fullscreenElement,null,{timeout:5000});await page.keyboard.press("f");await page.waitForFunction(()=>!document.fullscreenElement,null,{timeout:5000})}
  assert.deepEqual(errors,[]);return {profile:p.name,slides:checks.length,checks,errors};
 }catch(error){
  const diagnostic=await page.evaluate(()=>{const f=document.querySelector(".frame"),s=document.querySelector(".slide[data-active=true]"),b=s?.querySelector(".deck-bar"),t=b?.querySelector("time");const info=e=>e?{text:e.innerText,domText:e.textContent,visibility:getComputedStyle(e).visibility,display:getComputedStyle(e).display,opacity:getComputedStyle(e).opacity,rect:e.getBoundingClientRect().toJSON()}:null;return {slide:f?.dataset.slide,supervision:f?.dataset.supervision,slideStyle:info(s),footer:info(b),counter:info(t)}}).catch(e=>({captureError:String(e)}));
  fs.writeFileSync(path.join(out,p.name+"-failure.json"),JSON.stringify({error:String(error),diagnostic,completed:checks,errors},null,2));
  await shot("failure").catch(()=>{});
  throw error;
 }finally{await ctx.close()}
}
(async()=>{const server=spawn("node",["node_modules/vite/bin/vite.js","preview","--host","127.0.0.1","--port","4174","--strictPort"],{stdio:"ignore"});let b;try{await ready();b=await chromium.launch({headless:true});const results=[];for(const p of profiles){const r=await profile(b,p);results.push(r);fs.writeFileSync(path.join(out,"summary.json"),JSON.stringify(results,null,2));console.log("D84 profile passed",p.name,r.slides)} }finally{if(b)await b.close();server.kill()}})().catch(e=>{console.error(e);process.exitCode=1});
