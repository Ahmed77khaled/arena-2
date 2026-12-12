const {test}=require("node:test");
const assert=require("node:assert/strict");
const {join}=require("node:path");
const {readFileSync}=require("node:fs");
const {pathToFileURL}=require("node:url");
const load=()=>import(pathToFileURL(join(__dirname,"../src/shared/data/projectResults.ts")).href);
const read=p=>readFileSync(join(__dirname,"..",p),"utf8");

function fixture() {
  // Synthetic values for validation tests only, never shipped as results.
  const metric=(accuracy)=>({accuracy,precisionMacro:.7,recallMacro:.6,f1Macro:.65});
  return {
    schemaVersion:1,status:"verified",
    provenance:{repository:"synthetic",commit:"a".repeat(40),runId:"fixture",datasetSha256:"b".repeat(64),testSplitSha256:"c".repeat(64)},
    dataset:{rawRows:12,cleanedRows:10,featureCount:2,classCount:2,trainRows:8,testRows:2},
    comparison:{dt:metric(.8),rf:metric(.9),xgb:metric(.9)},
    integratedModel:null,
  };
}
function integrationFixture() {
  const hash="d".repeat(64);
  return {
    ...fixture(),
    integratedModel:"xgb",
    integration:{
      modelId:"xgb",runId:"fixture",
      artifactSha256:hash,runtimeArtifactSha256:hash,
      trainingContractSha256:hash,runtimeContractSha256:hash,
      trainingClassMapSha256:hash,runtimeClassMapSha256:hash,
      validationReportSha256:hash,featureCount:2,classCount:2,reloadTestPassed:true,
    },
  };
}

test("S15 manifest ships pending with no historical numerical results",async()=>{
  const m=await load();
  assert.equal(m.projectResults.status,"pending");
  assert.equal(m.projectResults.comparison,null);
  assert.equal(m.projectResults.dataset,null);
  assert.equal(m.verifiedComparison(m.projectResults),null);
  assert.deepEqual(m.leaders(null,"accuracy"),[]);
});
test("comparison fails closed for pending status, absent provenance, bad split or invalid metrics",async()=>{
  const m=await load();
  for(const v of [
    {...fixture(),status:"pending"},
    {...fixture(),provenance:null},
    {...fixture(),dataset:{...fixture().dataset,testRows:3}},
    {...fixture(),comparison:{...fixture().comparison,dt:{...fixture().comparison.dt,accuracy:1.1}}},
  ]) assert.equal(m.verifiedComparison(v),null);
});
test("verified comparison formats scores and marks all visible ties",async()=>{
  const m=await load(),c=m.verifiedComparison(fixture());
  assert.ok(c);
  assert.equal(m.percent(c.rf.accuracy),"90.00%");
  assert.deepEqual(m.leaders(c,"accuracy"),["rf","xgb"]);
});
test("integration verification requires matching artifacts, contracts, class maps and reload evidence",async()=>{
  const m=await load(),valid=integrationFixture();
  assert.equal(m.verifiedIntegration(valid).modelId,"xgb");
  const invalid=[
    {...valid,integration:{...valid.integration,runtimeArtifactSha256:"e".repeat(64)}},
    {...valid,integration:{...valid.integration,runtimeContractSha256:"e".repeat(64)}},
    {...valid,integration:{...valid.integration,runtimeClassMapSha256:"e".repeat(64)}},
    {...valid,integration:{...valid.integration,reloadTestPassed:false}},
    {...valid,integration:{...valid.integration,featureCount:84}},
    {...valid,integratedModel:"rf"},
    {...valid,integration:null},
  ];
  for(const value of invalid) assert.equal(m.verifiedIntegration(value),null);
});
test("S15 registration and integration badge remain evidence-gated",async()=>{
  const {slides,plannedSlideCount}=await import(pathToFileURL(join(__dirname,"../src/deck.ts")).href);
  assert.equal(slides.length,24);
  assert.equal(plannedSlideCount,24);
  assert.equal(slides[14].id,"comparison");
  const c=read("src/slides/15-model-comparison/ModelComparisonSlide.tsx");
  assert.match(c,/SAVED EVALUATION/);
  assert.match(c,/DT\/RF: 88 inputs · V4: 84/);
  assert.match(c,/rebuilt \? "Verified rebuilt results"/);
  assert.match(c,/results \? percent\(results\[id\]\[k\]\) : "Pending"/);
  assert.match(c,/verifiedIntegration\(projectResults\)/);
  assert.match(c,/integration\?\.modelId\s*===\s*id/);
  assert.doesNotMatch(c,/integrated===id/);
  assert.match(read("src/scene.tsx"),/<DeckBar position=\{14\}/);
});
test("S15 progressive table reveals model names before metric columns and emphasizes Macro F1",()=>{
  const c=read("src/slides/15-model-comparison/ModelComparisonSlide.tsx");
  assert.match(c,/style=\{at\(1\.25 \+ i \* \.27\)\}/);
  assert.match(c,/style=\{at\(2\.3 \+ j \* \.6\)\}/);
  assert.match(c,/style=\{at\(2\.46 \+ j \* \.6\)\}/);
  assert.match(c,/k === "f1Macro" \? "mc-f1-col"/);
  const css=read("src/slides/15-model-comparison/styles.css");
  assert.match(css,/\.mc-table thead th\.mc-f1-col/);
  assert.match(css,/\.mc-table tbody td\.mc-f1-col/);
});
test("S15 isolated CSS replays on active slide and resolves under reduced motion",()=>{
  const c=read("src/slides/15-model-comparison/styles.css");
  assert.match(c,/\.slide\[data-active="true"\] \.mc-stage/);
  assert.match(c,/prefers-reduced-motion:reduce/);
  assert.match(c,/animation:none!important; opacity:1!important/);
});

test("D80 saved evidence is distinct from rebuilt manifest and matches saved V4 matrix",async()=>{
  const m=await load();
  const s=await import(pathToFileURL(join(__dirname,"../src/shared/data/savedEvaluation.ts")).href);
  assert.equal(m.projectResults.status,"pending");
  assert.equal(s.savedEvaluationSource.commit,"9d825580ac4653cfb84d9c61ed8dffd2db54b848");
  assert.equal(s.savedEvaluationSource.splitIdentityIndependentlyVerified,false);
  assert.deepEqual(s.savedEvaluationSource.features,{dt:88,rf:88,xgb:84});
  const {labels,counts}=s.savedV4Confusion;
  assert.equal(new Set(labels).size,27);
  assert.equal(counts.length,27);
  assert.ok(counts.every(r=>r.length===27&&r.every(n=>Number.isSafeInteger(n)&&n>=0)));
  const supports=counts.map(r=>r.reduce((a,b)=>a+b,0));
  const total=supports.reduce((a,b)=>a+b,0),correct=counts.reduce((a,r,i)=>a+r[i],0);
  assert.equal(total,419996);assert.equal(correct,419629);assert.equal(total-correct,367);
  const metrics={accuracy:correct/total,precisionMacro:0,recallMacro:0,f1Macro:0};
  for(let i=0;i<27;i++){
    const t=counts[i][i],n=supports[i],p=counts.reduce((a,r)=>a+r[i],0);
    metrics.precisionMacro+=(p?t/p:0)/27;
    metrics.recallMacro+=(n?t/n:0)/27;
    metrics.f1Macro+=(p+n?2*t/(p+n):0)/27;
  }
  for(const k of m.metricKeys)assert.ok(Math.abs(metrics[k]-s.savedComparison.xgb[k])<1e-12,k);
  assert.equal(s.savedComparison.dt.accuracy,0.7720573529271707);
  assert.equal(s.savedComparison.rf.f1Macro,0.8149602284858333);
  assert.deepEqual(m.largestErrors(s.savedV4Confusion).map(x=>x.count),[142,100,36]);
  assert.equal(m.classRecalls(s.savedV4Confusion).filter(x=>x.support>0&&x.recall===0).length,2);
});
