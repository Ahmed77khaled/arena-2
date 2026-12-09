const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const read = name => readFileSync(join(__dirname, '..', 'src/slides/12-decision-tree', name), 'utf8');

test('C12-01 expands the existing tree lane symmetrically without entering the projector rail', () => {
  const viz = read('DecisionTreeViz.tsx');
  const nodes = Object.fromEntries([...viz.matchAll(/const (ROOT|DL|DR|LL|LR|RL|RR) = \{ x: (\d+), y: (\d+), r: (\d+) \};/g)].map(([,name,x,y,r]) => [name,{x:+x,y:+y,r:+r}]));
  assert.equal(Object.keys(nodes).length, 7);
  const { ROOT, DL, DR, LL, LR, RL, RR } = nodes;
  assert.equal(RR.x - LL.x, 900);
  assert.equal(ROOT.x, (RR.x + LL.x) / 2);
  assert.equal(ROOT.x, (DL.x + DR.x) / 2);
  assert.equal(LL.y - ROOT.y, 370);
  assert.deepEqual([LL.y,LR.y,RL.y,RR.y], [550,550,550,550]);
  assert.ok(RR.x + RR.r < 1440 * .772, 'right leaf must clear the projector rail');
  assert.ok(RR.y + RR.r < 580, 'right leaf must clear the result caption');
  assert.deepEqual([ROOT.x,ROOT.y,DL.x,DL.y,DR.x,DR.y,LL.x,LR.x,RL.x,RR.x],[640,180,365,340,915,340,190,540,740,1090]);
});
test('C12-01 keeps seed and packet aligned with the enlarged tree and preserves the handoff', () => {
  const viz=read('DecisionTreeViz.tsx'), slide=read('DecisionTreeSlide.tsx');
  assert.match(slide, /className="dt-seed" style=\{\{ left: pctX\(640\), top: pctY\(180\)/);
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
  assert.ok(RR.x+RR.r+1.75 < 1440*.772);
  assert.ok(RR.y+RR.r+1.75 < 580);
  for(const a of Object.values(nodes))for(const b of Object.values(nodes))if(a!==b)assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>a.r+b.r+3.5);
});
test('C12-02 increases root label and all four structural callouts without changing wording or reveal times', () => {
  const viz=read('DecisionTreeViz.tsx'), slide=read('DecisionTreeSlide.tsx');
  assert.match(viz,/className="dt-nlabel" style=\{\{ font: "700 18px Arial, sans-serif"/);
  assert.match(slide,/fontSize: "max\(9px, 1\.5cqw\)"/);
  assert.match(slide,/fontWeight: 700, lineHeight: 1\.15/);
  assert.equal((slide.match(/className="dt-callout reveal" style=\{\{ \.\.\.calloutType, \.\.\.at\(/g)||[]).length,4);
  for(const [time,phrase] of [[2.6,'Root Node — first question.'],[2.9,'Decision Nodes — ask yes/no questions.'],[3.2,'Branches — possible answers.'],[3.5,'Leaf Nodes — final class.']]) {
    assert.ok(slide.includes('...calloutType, ...at('+time+')'));
    assert.ok(slide.includes(phrase));
  }
});
