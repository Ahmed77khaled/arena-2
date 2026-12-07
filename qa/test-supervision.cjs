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
