const assert=require("node:assert/strict"),test=require("node:test"),fs=require("node:fs"),path=require("node:path");
const {pathToFileURL}=require("node:url");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
test("S24 is the last numbered academic slide; S20 and S21 still absent",async()=>{const d=await import(pathToFileURL(path.join(__dirname,"../src/deck.ts")));assert.equal(d.slides.length,22);assert.equal(d.slideNumber(21),24);assert.equal(d.slides.at(-1).id,"conclusion");assert.deepEqual(d.slideNumbers,[...Array.from({length:19},(_,i)=>i+1),22,23,24]);assert.match(read("src/scene.tsx"),/<DeckBar position=\{21\}/);});
test("S24 D uses original shield geometry, truthful class encoding and benchmark evidence",async()=>{const c=read("src/slides/24-conclusion/ConclusionSlide.tsx");for(const t of ["Original opening shield","XGBoost V4 Group-Aware","HELD-OUT BENCHMARK","Traffic classes","Accuracy","Macro F1","419,996 test flows","Real-world validation remains essential.","From research to an IDS prototype.","length:evidence.classes","arc(189,-126,175)"])assert.ok(c.includes(t),t);assert.doesNotMatch(c,/Questions &amp; Discussion|Thank You|fetch\(|setTimeout|setInterval|navigate\(/);const {conclusionEvidence:e}=await import(pathToFileURL(path.join(__dirname,"../src/slides/24-conclusion/evidence.ts")));assert.equal(e.classes,27);assert.equal(e.correct/e.rows,e.accuracy);assert.equal((e.macroF1*100).toFixed(2),"88.69");const css=read("src/slides/24-conclusion/styles.css");assert.match(css,/prefers-reduced-motion:reduce/);assert.doesNotMatch(css,/infinite/);});

test("Closing card is an unnumbered, explicit navigation stop sharing the S24 shield",async()=>{
 const d=await import(pathToFileURL(path.join(__dirname,"../src/deck.ts")));
 assert.equal(d.presentationSlides.length,d.slides.length+1);
 assert.equal(d.presentationSlides[d.closingPosition].id,"closing");
 assert.equal(d.closingPosition,22);
 assert.equal(d.plannedSlideCount,24);
 assert.equal(d.slideNumbers.length,22);
 const scene=read("src/scene.tsx"), c=read("src/slides/24-conclusion/ConclusionSlide.tsx"), close=read("src/slides/24-conclusion/ClosingScene.tsx"), css=read("src/slides/24-conclusion/styles.css");
 assert.match(scene,/active=\{deck\.slide\.id === "conclusion" \|\| deck\.slide\.id === "closing"\}/);
 assert.match(scene,/closing=\{deck\.slide\.id === "closing"\}/);
 assert.doesNotMatch(c,/CoreShield|cv-shield-shell|cv-metal|cv-glass|cv-x/);
 assert.match(css,/\.frame\[data-slide="conclusion"\] \.shield-wrap\{/);
 assert.match(css,/translate\(-20\.833333cqw,-5\.295139cqw\) scale\(\.55\)/);
 assert.match(close,/THANK <b>YOU<\/b>/);
 assert.match(close,/Questions &amp; Discussion/);
 assert.match(css,/\.frame\[data-slide="closing"\] \.shield-wrap\{\s*opacity:1;\s*transform:none/);
 assert.match(read("src/shared/hooks/usePresentation.ts"),/case 'end':navigate\(closingPosition-1\)/);
 assert.doesNotMatch(c+close,/setTimeout|setInterval|navigate\(/);
});

test("Full-circle ending restores the actual persistent opening world instead of a duplicate",()=>{
 const css=read("src/slides/24-conclusion/styles.css");
 assert.match(css,/\.frame\[data-slide="closing"\]\[data-display-mode\] \.network-layer \.network-mesh\{opacity:1\}/);
 assert.match(css,/\.frame\[data-slide="closing"\] \.focus-veil\{opacity:0\}/);
 assert.match(css,/\.frame\[data-slide="closing"\] \.shield-wrap\{\s*opacity:1;\s*transform:none/);
 const scene=read("src/scene.tsx");
 assert.equal((scene.match(/<PersistentNetworkBackground /g)||[]).length,1);
 assert.equal((scene.match(/<OpeningShieldSequence /g)||[]).length,1);
});

test("Conclusion and closing use one original opening shield; no substitute SVG",()=>{const c=read("src/slides/24-conclusion/ConclusionSlide.tsx"),css=read("src/slides/24-conclusion/styles.css"),scene=read("src/scene.tsx");assert.doesNotMatch(c,/CoreShield|cv-shield-shell/);assert.equal((scene.match(/<OpeningShieldSequence /g)||[]).length,1);assert.match(css,/\.frame\[data-slide="conclusion"\] \.shield-layer > g:first-child\{visibility:hidden/);assert.match(css,/\.frame\[data-slide="closing"\] \.shield-layer > g:first-child\{visibility:visible/);});

test("S22–S24 share original shield and expand equal-segment conclusion ring",()=>{const l=read("src/slides/22-limitations/styles.css"),f=read("src/slides/23-future-work/styles.css"),c=read("src/slides/24-conclusion/ConclusionSlide.tsx");assert.match(l,/data-slide="limitations"\] \.shield-wrap/);assert.match(f,/data-slide="future-work"\] \.shield-wrap/);assert.match(l,/\.lim-shield > svg,[\s\S]*?visibility:hidden/);assert.match(f,/\.fw-origin-shield,[\s\S]*?display:none/);assert.match(c,/A166 166/);assert.match(c,/A148 148/);assert.match(c,/arc\(189,-126,175\)/);assert.match(c,/length:evidence.classes/);});
