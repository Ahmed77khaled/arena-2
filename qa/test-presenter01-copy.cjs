const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
test("S04 matches saved V4 held-out actual BENIGN share and label semantics",()=>{
 const s=read("src/slides/04-problem/ProblemSlide.tsx");
 assert.equal((316514/419996*100).toFixed(1),"75.4");
 assert.equal((s.match(/75\.4/g)||[]).length,4);assert.doesNotMatch(s,/75\.3/);
 for(const phrase of ["attack-related labels","Minimize false alarms.","Predict the traffic class.","Identify attack-related traffic while minimizing false alarms."])assert.ok(s.includes(phrase),phrase);
});
test("S05 distinguishes V4 model inputs from generic flow or API inputs",()=>{
 const s=read("src/slides/05-objectives/ObjectivesSlide.tsx");
 for(const phrase of ["Study labeled CIC-IDS2017 network-flow records.","Prepare 84 numeric inputs for XGBoost V4.","Compare three machine learning models.","27 classes: BENIGN and 26 attack-related classes.","Show predictions in an easy-to-use dashboard."])assert.ok(s.includes(phrase),phrase);
});

test("S06 labels the development and integration lifecycle without changing nine-node topology",()=>{const s=read("src/slides/06-architecture/ArchitectureSlide.tsx");for(const phrase of ["CIC-IDS2017 Flow Dataset","Saved Inference Artifacts","03 · APPLICATION / INFERENCE","SYSTEM LIFECYCLE","System lifecycle in numbered order"])assert.ok(s.includes(phrase),phrase);assert.equal((s.match(/zone: "(ml|app)"/g)||[]).length,9);assert.doesNotMatch(s,/Enhanced CIC-IDS2017|Saved Model \+ Encoder|SYSTEM PIPELINE/);});
