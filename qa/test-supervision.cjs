const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const read=p=>readFileSync(join(__dirname,'..','src',p),'utf8');
test('S01-B is a subphase; scanner waits until handoff completes',()=>{
 const scene=read('scene.tsx');
 const team=read('slides/02-team/TeamSlide.tsx');
 assert.match(scene,/scanActive=\{deck\.slide\.id === "team" && !supervisionActive\}/);
 assert.match(team,/active=\{scanActive\}/);
 assert.match(scene,/navigateRef\.current\(1\)/);
 assert.match(scene,/supervisionLock\.current = false/);
 assert.doesNotMatch(read('deck.ts'),/id: ['"]supervision/);
});
test('Five measured destinations and separate cinematic reveal',()=>{
 const bridge=read('slides/01-opening/SupervisionBridge.tsx');
 const css=read('slides/01-opening/SupervisionBridge.css');
 assert.match(bridge,/grid\.children\.length === 5/);
 assert.match(bridge,/targets\.map/);
 assert.match(bridge,/data-color=\{person\.color\}/);
 assert.match(css,/sup-decompose/);
 assert.match(css,/sup-unit-gold/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.doesNotMatch(bridge,/CyberPortrait/);
});

test('Projector Group A layout and handoff share geometry',()=>{
 const css=read('shared/styles/projector-layout-a.css');
 const bridge=read('slides/01-opening/SupervisionBridge.tsx');
 assert.match(read('scene.tsx'),/projector-layout-a\.css/);
 assert.match(css,/left: 4\.8%; right: 4\.8%; top: 32\.5%; height: 52%/);
 assert.match(css,/grid-template-rows: 47\.5% 47\.5%/);
 assert.match(bridge,/desktop \? \.048 : \.068/);
 assert.match(bridge,/desktop \? \.52 : \.415/);
 assert.match(bridge,/node\.offsetParent/);
 assert.match(css,/width: 10\.05cqw/);
});

test('Confirmed supervisor portrait mapping and opening preload',()=>{
 const bridge=read('slides/01-opening/SupervisionBridge.tsx');
 assert.ok(bridge.includes('name: "Dr. Lamiaa Menshawy", role: "Project Supervisor", color: "gold", portrait: new URL("./portraits/lamiaa-menshawy.webp"'));
 assert.ok(bridge.includes('name: "Eng. Aml Yasser", role: "Teaching Assistant", color: "cyan", portrait: new URL("./portraits/aml-yasser.webp"'));
 assert.ok(read('scene.tsx').includes('useEffect(() => { preloadSupervisionPortraits(); }, []);'));
 for (const file of ['lamiaa-menshawy.webp','aml-yasser.webp']){
   const bytes=readFileSync(join(__dirname,'..','src','slides','01-opening','portraits',file));
   assert.equal(bytes.subarray(0,4).toString(),'RIFF');
   assert.equal(bytes.subarray(8,12).toString(),'WEBP');
 }
});
