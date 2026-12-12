const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const read = name => readFileSync(join(__dirname, '..', 'src/slides/12-decision-tree', name), 'utf8');

test('C12-01/04 retains the enlarged span and centres the diagram', () => {
  const viz = read('DecisionTreeViz.tsx');
  const nodes = Object.fromEntries([...viz.matchAll(/const (ROOT|DL|DR|LL|LR|RL|RR) = \{ x: (\d+), y: (\d+), r: (\d+) \};/g)].map(([,name,x,y,r]) => [name,{x:+x,y:+y,r:+r}]));
  assert.equal(Object.keys(nodes).length, 7);
  const { ROOT, DL, DR, LL, LR, RL, RR } = nodes;
  assert.equal(RR.x - LL.x, 900);
  assert.equal(ROOT.x, (RR.x + LL.x) / 2);
  assert.equal(ROOT.x, (DL.x + DR.x) / 2);
  assert.equal(LL.y - ROOT.y, 370);
  assert.deepEqual([LL.y,LR.y,RL.y,RR.y], [550,550,550,550]);
  assert.equal(ROOT.x,720);
  assert.equal(LL.x,1440-RR.x);
  assert.ok(RR.y + RR.r < 580, 'right leaf must clear the result caption');
  assert.deepEqual([ROOT.x,ROOT.y,DL.x,DL.y,DR.x,DR.y,LL.x,LR.x,RL.x,RR.x],[720,180,445,340,995,340,270,620,820,1170]);
});
test('C12-01 keeps seed and packet aligned with the enlarged tree and preserves the handoff', () => {
  const viz=read('DecisionTreeViz.tsx'), slide=read('DecisionTreeSlide.tsx');
  assert.match(slide, /className="dt-seed" style=\{\{ left: pctX\(720\), top: pctY\(180\)/);
  assert.ok(viz.includes('export const DT_ROUTE = `M${ROOT.x} ${ROOT.y} L${DR.x} ${DR.y} L${RR.x} ${RR.y}`;'));
  assert.ok(viz.includes('offsetPath: `path("${DT_ROUTE}")`'));
  assert.match(viz, /"--at": "6\.0s"/);
  assert.match(viz, /"--at": "7\.5s"/);
  assert.match(slide, /What if one tree isn't enough\?/);
  assert.match(slide, /not an actual model prediction/);
  assert.match(slide, /<h4>Advantages<\/h4>/);
  assert.match(slide, /<h4>Limitations<\/h4>/);
});

test('C12-02 enlarges all seven nodes while preserving anchors and stroke clearance', () => {
  const viz=read('DecisionTreeViz.tsx');
  const nodes=Object.fromEntries([...viz.matchAll(/const (ROOT|DL|DR|LL|LR|RL|RR) = \{ x: (\d+), y: (\d+), r: (\d+) \};/g)].map(([,name,x,y,r])=>[name,{x:+x,y:+y,r:+r}]));
  const {ROOT,DL,DR,LL,LR,RL,RR}=nodes;
  assert.deepEqual([ROOT.r,DL.r,DR.r,LL.r,LR.r,RL.r,RR.r],[34,26,26,18,18,18,18]);
  assert.ok(RR.x+RR.r+1.75 < 1440);
  assert.ok(RR.y+RR.r+1.75 < 580);
  for(const a of Object.values(nodes))for(const b of Object.values(nodes))if(a!==b)assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>a.r+b.r+3.5);
});
test('C12-02 increases root label and all four structural callouts while preserving the structural concepts and reveal times', () => {
  const viz=read('DecisionTreeViz.tsx'), slide=read('DecisionTreeSlide.tsx');
  assert.match(viz,/className="dt-nlabel" style=\{\{ font: "700 18px Arial, sans-serif"/);
  assert.match(slide,/fontSize: "max\(9px, 1\.5cqw\)"/);
  assert.match(slide,/fontWeight: 700, lineHeight: 1\.15/);
  assert.equal((slide.match(/className="dt-callout reveal" style=\{\{ \.\.\.calloutType, \.\.\.at\(/g)||[]).length,4);
  for(const [time,phrase] of [[2.6,'Root Node — first question.'],[2.9,'Ask Yes/No questions'],[3.2,'Branches — possible answers.'],[3.5,'Leaf Nodes — final class.']]) {
    assert.ok(slide.includes('...calloutType, ...at('+time+')'));
    assert.ok(slide.includes(phrase));
  }
});


test('S12 places the comparison cards in the requested lower independent side lanes', () => {
  const slide=read('DecisionTreeSlide.tsx');
  const cards=[...slide.matchAll(/className="dt-panel dt-comparison dt-(advantages|limitations) reveal" style=\{\{ \.\.\.at\(3\.0\), left: pctX\((\d+)\), top: pctY\((\d+)\), width: pctX\((\d+)\) \}\}/g)].map(([,kind,x,y,w])=>({kind,x:+x,y:+y,w:+w}));
  assert.deepEqual(cards,[{kind:'advantages',x:26,y:350,w:256},{kind:'limitations',x:1158,y:350,w:256}]);
  assert.equal(cards[0].w,cards[1].w);
  assert.equal(cards[0].y,cards[1].y);
  assert.equal(cards[0].x,1440-cards[1].x-cards[1].w);
  assert.ok(cards[1].x+cards[1].w<1440);
  assert.ok(cards[0].x+cards[0].w < 445-26);
  assert.ok(cards[1].x > 995+26);
  const css=readFileSync(join(__dirname,'../src/shared/styles/projector-layout-d.css'),'utf8');
  assert.doesNotMatch(css,/\.dt-panel\s*\{[^}]*left:[^}]*!important/);
  assert.match(css,/\.dt-comparison\s*\{\s*box-sizing: border-box;/);
});
test('C12-03/04 keeps each heading with its own bullet list and removes secondary paragraphs', () => {
  const slide=read('DecisionTreeSlide.tsx');
  const left=slide.split('dt-advantages reveal')[1].split('</div>')[0];
  const right=slide.split('dt-limitations reveal')[1].split('</div>')[0];
  assert.match(left,/<h4>Advantages<\/h4>[\s\S]*Easy to follow\.[\s\S]*Shows why it chose a class\./);
  assert.doesNotMatch(left,/<h4>Limitations<\/h4>/);
  assert.match(right,/<h4>Limitations<\/h4>[\s\S]*Can memorise training data \(overfit\)\.[\s\S]*Small data changes can alter the tree\./);
  assert.doesNotMatch(right,/<h4>Advantages<\/h4>/);
  assert.doesNotMatch(slide,/A tree asks simple questions|Role in X-IDS: baseline model/);
});

test('C12-04 keeps subtitle and decision callout in separate lanes and preserves the example', () => {
  const slide=read('DecisionTreeSlide.tsx');
  assert.match(slide,/One Tree\. One Decision\./);
  assert.match(slide,/top: pctY\(285\), width: pctX\(240\), maxWidth: "none"/);
  assert.match(slide,/<span className="dt-decision-name">Decision Nodes<\/span>\s*<span className="dt-decision-detail">Ask Yes\/No questions<\/span>/);
  assert.match(slide,/left: pctX\(26\), top: pctY\(350\), width: pctX\(256\)/);
  assert.match(slide,/left: pctX\(1158\), top: pctY\(350\), width: pctX\(256\)/);
  assert.match(slide,/left: pctX\(990\), top: pctY\(580\), width: pctX\(360\)/);
  assert.match(slide,/RST Flag Count &gt; 0\?/);
  assert.match(slide,/Bwd Packet Length Max &gt; threshold\?/);
  assert.match(slide,/Illustrative Example → BENIGN/);
});

test('C12-05 confines closing-question clearance to small landscape viewports', () => {
  const css=readFileSync(join(__dirname,'../src/shared/styles/projector-layout-d.css'),'utf8');
  const mobile=css.split('/* C12-05: mobile landscape only.')[1];
  assert.ok(mobile);
  assert.match(mobile, /@media \(max-width: 950px\) and \(orientation: landscape\)/);
  assert.match(mobile, /\.frame \.dt-slide \.dt-question\s*\{[^}]*left: 30% !important;[^}]*width: 36% !important;[^}]*top: 78\.5% !important;[^}]*box-sizing: border-box;/);
  assert.ok(30+36 < 990/1440*100, 'question must end before the example starts');
  assert.match(read('DecisionTreeSlide.tsx'), /\.\.\.at\(9\.4\)/);
});

test('C13-01 enlarges the five tree canopies inside their original voting columns', () => {
  const viz=readFileSync(join(__dirname,'../src/slides/13-random-forest/RandomForestViz.tsx'),'utf8');
  assert.match(viz,/const CENTERS = \[240, 421, 602, 783, 964\]/);
  assert.match(viz,/M0 0 L-42 52 L-70 104/);
  assert.match(viz,/\[-70, -17, 17, 70\]/);
  assert.match(viz,/cy=\{104\} r=\{8\}/);
  assert.ok(2*(70+8+2) < 181, 'neighbouring trees retain a gutter');
  assert.ok(316+104+8+2 < 810*.552, 'leaves clear vote row');
  assert.match(viz,/M88 292 H964/);
  assert.match(viz,/M0 115 V125/);
});

test('C13-02 keeps concise Random Forest teaching concepts and illustrative handoff', () => {
  const slide=readFileSync(join(__dirname,'../src/slides/13-random-forest/RandomForestSlide.tsx'),'utf8');
  for(const phrase of ['Advantages','Limitations','not actual X-IDS predictions','What if trees learned sequentially to reduce prediction errors?'])assert.ok(slide.includes(phrase),phrase);
  assert.doesNotMatch(slide, /Why It's More Stable|Ask many trees, then combine their answers|Bootstrap Sampling|Random Feature Selection|Majority Voting|Resample rows with replacement\.|Random feature subset per split\.|Most votes win here|Role in X-IDS/);
});

test('C13-03 separates equal-width comparison panels and translates the forest with its votes', () => {
  const slide=readFileSync(join(__dirname,'../src/slides/13-random-forest/RandomForestSlide.tsx'),'utf8');
  const css=readFileSync(join(__dirname,'../src/shared/styles/projector-layout-d.css'),'utf8').split('/* C13-03')[1];
  assert.match(slide, /className="rf-comparison rf-advantages reveal"/);
  assert.match(slide, /className="rf-comparison rf-limitations reveal"/);
  assert.match(css, /\.rf-comparison\s*\{[^}]*top: 59%; width: 16%;/);
  assert.match(css, /\.rf-advantages\s*\{ left: 2%;/);
  assert.match(css, /\.rf-limitations\s*\{ right: 2%;/);
  assert.match(css, /\.rf-votes \{ left: 18\.544444%;/);
  assert.match(css, /\.rf-question \{ left: 19\.25%;/);
});

test('C13-04 reveals the complete result after the fifth meter segment, before the handoff', () => {
  const slide=readFileSync(join(__dirname,'../src/slides/13-random-forest/RandomForestSlide.tsx'),'utf8');
  const css=readFileSync(join(__dirname,'../src/slides/13-random-forest/styles.css'),'utf8');
  assert.ok(slide.includes('className="rf-voting-result" style={{ "--rf-result-at": "7.4s"'));
  assert.ok(6.35+4*.16+.35<7.4 && 7.4+.4<8.2);
  assert.match(css, /animation: rf-result-reveal \.4s ease var\(--rf-result-at\) both;/);
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\)[\s\S]*rf-result-reveal/);
});

test('C13-05 distinguishes sequential boosting from independent forest voting', () => {
  const slide=readFileSync(join(__dirname,'../src/slides/13-random-forest/RandomForestSlide.tsx'),'utf8');
  assert.ok(slide.includes('What if trees learned sequentially to reduce prediction errors?'));
  assert.ok(!slide.includes('What if the next tree could learn from previous mistakes?'));
  assert.ok(slide.includes('className="rf-question reveal" style={at(8.2)}'));
});

test('D1-F01 keeps mobile ML summary clear and restores wire registration without changing the test route', () => {
  const css=readFileSync(join(__dirname,'../src/shared/styles/analytical-polish.css'),'utf8').split('/* D1-F01:')[1];
  const slide=readFileSync(join(__dirname,'../src/slides/11-ml-approach/MLApproachSlide.tsx'),'utf8');
  assert.match(css, /@media \(max-width: 950px\) and \(orientation: landscape\)/);
  assert.match(css, /\.ml-b-flow \{ transform: none !important; \}/);
  assert.match(css, /top: 79\.3%; bottom: 16\.3%;/);
  assert.match(css, /grid-template-columns: minmax\(0, 1\.85fr\) minmax\(0, 1fr\)/);
  assert.ok(slide.includes('M625 590H1242V506'));
  assert.ok(slide.includes('Held out from training'));
  assert.ok(slide.includes('Start with one balanced Decision Tree, then compare it with Random Forest and XGBoost.'));
});

test('D1-F02 keeps the approved V4 logarithmic chart readable on mobile', () => {
  const css=readFileSync(join(__dirname,'../src/shared/styles/analytical-polish.css'),'utf8').split('/* D1-F02:')[1];
  const slide=readFileSync(join(__dirname,'../src/slides/10-imbalance/ImbalanceSlide.tsx'),'utf8');
  assert.match(css, /@media \(max-width: 950px\) and \(orientation: landscape\)/);
  assert.match(css, /\.im-rowlb \{ font: 600 20px/);
  assert.match(css, /\.im-tick \{ font: 600 18px/);
  assert.match(css, /\.im-cnote \{[^}]*top: 82\.7%;/);
  assert.ok(slide.includes('Math.log10(n) - Math.log10(0.1)'));
  assert.ok(slide.includes('316_514'));
  assert.ok(slide.includes('10 example classes shown, not the full set of 27. Each axis step is ×10.'));
});

test('shared deck wordmark removed while opening identity remains', () => {
  const scene=readFileSync(join(__dirname,'../src/scene.tsx'),'utf8');
  const identity=readFileSync(join(__dirname,'../src/shared/styles/identity.css'),'utf8');
  assert.ok(!scene.includes('RESEARCH SYSTEMS'));
  assert.ok(!scene.includes('className="brand"'));
  assert.ok(scene.includes('<Mark />'));
  assert.match(identity, /header\s*\{\s*top: 5\.6%;\s*justify-content: flex-end;/);
});

test('D2 documentation-based corrections preserve reported counts and avoid unsupported label merging claims', () => {
  const source=p=>readFileSync(join(__dirname,'../src/slides',p),'utf8');
  assert.ok(source('06-architecture/ArchitectureSlide.tsx').includes('Feature Preparation'));
  const dataset=source('07-dataset/DatasetSlide.tsx');
  assert.ok(dataset.includes('Traffic records from the CIC-IDS2017 flow dataset.'));
  assert.ok(!dataset.includes('Enhanced CIC-IDS2017'));
  const pre=source('08-preprocessing/PreprocessingSlide.tsx');
  assert.ok(pre.includes('Original cleaning run: clean each CSV, then combine records.'));
  assert.ok(pre.includes('ORIGINAL CLEANED DATASET'));
  assert.ok(pre.includes('t: "CLEANED DATA", s: "2,084,722 rows"'));
  assert.ok(!pre.includes('MERGE LABELS'));
  const fx=source('09-features/FeaturesSlide.tsx');
  assert.ok(fx.includes('Excluded columns'));
  assert.ok(fx.includes('Attempted Category'));
  assert.ok(fx.includes('no model-based feature selection'));
  assert.ok(source('02-team/teamDisplay.ts').includes('Aya Mosleh'));
});

test('approved compact takeaways and one-second architecture handoff preserve model teaching content',()=>{
  const source=p=>readFileSync(join(__dirname,'../src',p),'utf8');
  assert.match(source('shared/hooks/motionTiming.ts'),/ARCHITECTURE_MORPH_MS = 1500/);
  assert.match(source('shared/styles/architecture-morph.css'),/--arch-handoff: 1.05s/);
  assert.match(source('shared/styles/architecture-morph.css'),/arch-handoff-travel .95s/);
  assert.ok(source('slides/09-features/FeaturesSlide.tsx').includes('84 numeric inputs; no model-based feature selection. Exclusions help reduce leakage risk.'));
  assert.ok(source('shared/styles/analytical-polish.css').includes('width: fit-content; max-width: 90.4%; margin-inline: auto; text-align: center'));
  assert.ok(source('shared/styles/projector-layout-b.css').includes('width: fit-content; max-width: 90.4%; margin-inline: auto; box-sizing: border-box; text-align: center'));
  assert.ok(source('slides/02-team/teamDisplay.ts').includes('Aya Mosleh'));
  assert.ok(source('deck.ts').includes('Aya Ahmed Mosleh'));
});

test('D48 preserves the 84-feature chart and matches the held-out wire thickness', () => {
  const source=p=>readFileSync(join(__dirname,'../src',p),'utf8');
  const fx=source('slides/09-features/FeaturesSlide.tsx');
  const css=source('shared/styles/analytical-polish.css');
  const ml=source('slides/11-ml-approach/MLApproachSlide.tsx');
  assert.match(fx,/const CX = 944;/);
  assert.match(fx,/const R = 165;/);
  assert.ok(fx.includes('84 NUMERIC FEATURES · 9 GROUPS'));
  assert.match(css,/\.fx-group-heading \{[^}]*top:25\.5%/);
  const width=kind=>Number(css.match(new RegExp('ml-b-wire\\[data-kind="'+kind+'"\\] \\{[^}]*stroke-width:([\\d.]+)'))?.[1]);
  assert.equal(width('train'),5);
  assert.equal(width('test'),width('train'));
  assert.ok(ml.includes('80% TRAIN')&&ml.includes('20% TEST')&&ml.includes('M625 590H1242V506'));
});

test('D49 keeps the feature count registered to the shifted donut and objective copy intact',()=>{
  const source=p=>readFileSync(join(__dirname,'../src',p),'utf8');
  const fx=source('slides/09-features/FeaturesSlide.tsx');
  assert.ok(fx.includes('x: CX + r * Math.sin(rad(deg))'));
  assert.ok(fx.includes('left:pctX(CX),top:pctY(CY)'));
  assert.ok(fx.includes('target={84}'));
  const objectives=source('slides/05-objectives/ObjectivesSlide.tsx');
  assert.ok(objectives.includes('From network flow records to a predicted class.'));
  const css=source('shared/styles/projector-layout-b.css');
  assert.ok(css.includes('.frame .obj-slide .obj-takeaway { left: 0; right: 0; width: fit-content; max-width: 90.4%; margin-inline: auto;'));
});
