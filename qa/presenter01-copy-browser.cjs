const {chromium}=require("playwright"),{spawn}=require("node:child_process"),fs=require("node:fs"),assert=require("node:assert/strict");
const port = process.env.PREVIEW_PORT ?? "4173";
const previewUrl = "http://127.0.0.1:" + port + "/";
const out="artifacts/presenter01-s04-s05";fs.mkdirSync(out,{recursive:true});
(async()=>{const server=spawn("npm",["run","preview","--","--host","127.0.0.1","--port",port,"--strictPort"],{stdio:"ignore"});let b;try{
for(let i=0;i<60;i++){try{if((await fetch(previewUrl)).ok)break}catch{}await new Promise(r=>setTimeout(r,500));}
b=await chromium.launch();const summary=[];
for(const [width,height] of [[1440,810],[1280,720],[844,390]])for(const mode of ["no-preference","reduce"]){
const p=await b.newPage({viewport:{width,height},reducedMotion:"no-preference"}),errors=[],trace=[];let phase="load";const name=width+"x"+height+"-"+mode;
p.on("pageerror",e=>errors.push(e.message));p.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
await p.addInitScript(()=>{const trace=[];window.__presenterTrace=trace;const snapshot=()=>{const f=document.querySelector(".frame");return {at:Math.round(performance.now()),slide:f?.dataset.slide,opening:f?.dataset.openingState,supervision:f?.dataset.supervision,motion:f?.dataset.motion,morph:f?.dataset.architectureMorph,bridge:document.querySelector(".supervision-bridge h3")?.textContent,focus:document.activeElement?.tagName}};document.addEventListener("keydown",e=>trace.push({event:"keydown",key:e.key,...snapshot()}),true);let prior="";const observer=new MutationObserver(()=>{const s=snapshot(),key=JSON.stringify([s.slide,s.opening,s.supervision,s.motion,s.morph,s.bridge]);if(key!==prior){prior=key;trace.push({event:"state",...s});}});observer.observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:["data-slide","data-opening-state","data-supervision","data-motion","data-architecture-morph"]});});
const capture=async(label)=>{const state=await p.evaluate(()=>({events:window.__presenterTrace,frame:document.querySelector(".frame")?.dataset?{...document.querySelector(".frame").dataset}:null,bridge:document.querySelector(".supervision-bridge h3")?.textContent,activeElement:document.activeElement?.outerHTML?.slice(0,300)}));trace.push({label,state,errors:[...errors]});fs.writeFileSync(out+"/"+name+"-trace.json",JSON.stringify(trace,null,2));};
const mark=async(label)=>{phase=label;await capture(label);};
try{await p.goto(previewUrl,{waitUntil:"networkidle"});await mark("loaded");
const go=async id=>{await mark("before-"+id);await p.keyboard.press("ArrowRight");await p.waitForFunction(id=>document.querySelector(".frame")?.dataset.slide===id,id);await mark("entered-"+id);};
const settle=()=>p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(resolve,100)))));
await mark("start-opening");await p.keyboard.press("ArrowRight");await p.waitForFunction(()=>document.querySelector(".frame")?.dataset.openingState==="complete");await settle();await mark("opening-complete");assert.equal(await p.locator(".opening-supervisor-name").textContent(),"Dr. Lamiaa Elmenshawy");await p.keyboard.press("ArrowRight");await mark("second-arrow-dispatched");phase="wait-supervision";await p.waitForFunction(()=>document.querySelector(".supervision-bridge h3")?.textContent==="Dr. Lamiaa Elmenshawy");await p.waitForFunction(()=>{const e=document.querySelector(".supervision-bridge h3");return e&&e.getBoundingClientRect().width>0&&Number(getComputedStyle(e).opacity)>.98});await mark("supervisor-visible");await p.screenshot({path:out+"/"+name+"-supervisor.png"});phase="wait-team-idle";await p.waitForFunction(()=>document.querySelector(".frame")?.dataset.slide==="team"&&document.querySelector(".frame")?.dataset.supervision==="idle");await settle();await go("intro");phase="wait-intro-visible";await p.waitForFunction(()=>Number(getComputedStyle(document.querySelector(".intro-points li:first-child")).opacity)>.98);await p.emulateMedia({reducedMotion:mode});await settle();await go("problem");phase="wait-problem-counter";await p.waitForFunction(()=>document.querySelector(".problem-slide .benign .stat-value span")?.textContent==="75.4");await p.waitForTimeout(mode==="reduce"?300:3300);
const check = async (selector, children, textSelectors) => {
  const measured = await p.evaluate(({ selector, children, textSelectors }) => {
    const section = document.querySelector(selector);
    const frame = document.querySelector(".frame").getBoundingClientRect();
    const footer = section.closest(".slide").querySelector(".deck-bar");
    const footerBounds = footer.getBoundingClientRect();
    const boxes = [...section.querySelectorAll(children)].map(element => {
      const bounds = element.getBoundingClientRect();
      const clearance = Math.min(bounds.left - frame.left, frame.right - bounds.right,
        bounds.top - frame.top, frame.bottom - bounds.bottom);
      return { text: element.textContent, contained: clearance >= -1, clearance,
        footerClearance: footerBounds.top - bounds.bottom,
        overflow: element.scrollWidth > element.clientWidth + 1 && element.clientWidth > 0 };
    });
    const text = [...section.querySelectorAll(textSelectors)].map(element => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const bounds = range.getBoundingClientRect();
      const parent = element.closest(".traffic-panel,.challenge,.obj-stage,.obj-takeaway,.arch-flow-card,.arch-flow-lane");
      const container = parent.getBoundingClientRect();
      return { text: element.textContent, clearance: Math.min(bounds.left - container.left,
        container.right - bounds.right, bounds.top - container.top, container.bottom - bounds.bottom),
        lineBoxes: range.getClientRects().length,
        opacity: Number(getComputedStyle(element.closest(".reveal")).opacity) *
          Number(getComputedStyle(section.closest(".slide")).opacity) };
    });
    return { boxes, text, footerClearance: Math.min(...boxes.map(box => box.footerClearance)),
      footerNumber: footer.querySelector("time").textContent.replace(/\s+/g, ""),
      overflow: [document.documentElement.scrollWidth - innerWidth,
        document.documentElement.scrollHeight - innerHeight] };
  }, { selector, children, textSelectors });
  assert.ok(measured.footerClearance > 0, JSON.stringify(measured));
  assert.ok(measured.text.length && measured.text.every(line => line.clearance >= -1 && line.opacity > .98),
    JSON.stringify(measured.text));
  assert.equal(measured.footerNumber, { ".problem-slide": "04/24", ".obj-slide": "05/24", ".arch-slide": "06/24" }[selector]);
  return measured;
};
phase="assert-s04";const s04=await check(".problem-slide",".traffic-panel,.challenge",".stat-label,.panel-text li,.challenge");assert.ok(s04.boxes.length===3&&s04.boxes.every(x=>x.contained&&!x.overflow));assert.deepEqual(s04.overflow,[0,0]);assert.equal(await p.locator(".problem-slide .hostile .stat-label").textContent(),"attack-related labels");assert.equal(await p.locator(".problem-slide .hostile .stat-value span").textContent(),"26");
for(const phrase of ["75.4% of test traffic.","Minimize false alarms.","Predict the traffic class.","Identify attack-related traffic while minimizing false alarms."]) assert.ok((await p.locator(".problem-slide").innerText()).includes(phrase), phrase);
await p.screenshot({path:out+"/"+width+"-"+mode+"-s04.png"});
await go("objectives");phase="assert-s05";await p.waitForTimeout(mode==="reduce"?300:5000);const s05=await check(".obj-slide",".obj-stage,.obj-takeaway",".obj-stage h3,.obj-stage p,.obj-takeaway > strong,.obj-takeaway > span");assert.ok(s05.boxes.length===6&&s05.boxes.every(x=>x.contained&&!x.overflow));assert.deepEqual(s05.overflow,[0,0]);assert.match(await p.locator(".obj-slide").innerText(),/84 numeric inputs for XGBoost V4/);assert.ok((await p.locator(".obj-slide").innerText()).includes("Study labeled CIC-IDS2017 network-flow records."));assert.deepEqual(errors,[]);await p.screenshot({path:out+"/"+width+"-"+mode+"-s05.png"});await go("architecture");phase="assert-s05-s06-morph";assert.equal(await p.locator(".frame").getAttribute("data-architecture-morph"),"true");phase="assert-s06";await p.waitForFunction(()=>[...document.querySelectorAll(".arch-flow-card")].every(e=>Number(getComputedStyle(e).opacity)>.98));await p.waitForTimeout(mode==="reduce"?300:1500);const s06=await check(".arch-slide",".arch-flow-card,.arch-flow-lane",".arch-flow-copy strong,.arch-flow-lane");assert.ok(s06.boxes.length===12&&s06.boxes.every(x=>x.contained&&!x.overflow));assert.deepEqual(s06.overflow,[0,0]);const labels=await p.locator(".arch-flow-copy strong").allTextContents();assert.equal(labels.length,9);assert.equal(labels[0],"CIC-IDS2017 Flow Dataset");assert.equal(labels[5],"Saved Inference Artifacts");assert.ok((await p.locator(".arch-flow-lane").allTextContents()).includes("03 · APPLICATION / INFERENCE"));assert.match(await p.locator(".arch-slide .slide-figure").textContent(),/SYSTEM LIFECYCLE/);assert.deepEqual(errors,[]);await p.screenshot({path:out+"/"+width+"-"+mode+"-s06.png"});
phase="replay-s05-s06";
await p.keyboard.press("ArrowLeft");
await p.waitForFunction(()=>document.querySelector(".frame")?.dataset.slide==="objectives" &&
  Number(getComputedStyle(document.querySelector(".obj-slide").closest(".slide")).opacity) > .98);
await go("architecture");
assert.equal(await p.locator(".frame").getAttribute("data-architecture-morph"),"true");
await p.waitForFunction(()=>Array.from(document.querySelectorAll(".arch-flow-card")).every(card =>
  Number(getComputedStyle(card).opacity) > .98 && Number(getComputedStyle(card.closest(".slide")).opacity) > .98));
assert.deepEqual(errors,[]);
await p.screenshot({path:out+"/"+width+"-"+mode+"-s06-replay.png"});
summary.push({width,height,mode,s04,s05,s06,architectureMorph:true});await mark("passed");fs.writeFileSync(out+"/summary.json",JSON.stringify(summary,null,2));}catch(error){await capture("FAILED-"+phase).catch(()=>{});await p.screenshot({path:out+"/"+name+"-failure.png"}).catch(()=>{});console.error(JSON.stringify({name,phase,error:String(error),errors}));throw error;}finally{await p.close();}
}fs.writeFileSync(out+"/summary.json",JSON.stringify(summary,null,2));console.log(JSON.stringify(summary));}finally{if(b)await b.close();server.kill("SIGTERM")}})().catch(e=>{console.error(e);process.exitCode=1});
