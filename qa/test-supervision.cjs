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
 assert.ok(bridge.includes('name: "Dr. Lamiaa Elmenshawy", role: "Project Supervisor", color: "gold", portrait: new URL("./portraits/lamiaa-menshawy.webp"'));
 assert.match(read('slides/01-opening/OpeningSlide.tsx'), /Dr\. Lamiaa Elmenshawy/);
 assert.ok(bridge.includes('name: "Eng. Aml Yasser", role: "Teaching Assistant", color: "cyan", portrait: new URL("./portraits/aml-yasser.webp"'));
 assert.ok(read('scene.tsx').includes('useEffect(() => { preloadSupervisionPortraits(); }, []);'));
 for (const file of ['lamiaa-menshawy.webp','aml-yasser.webp']){
   const bytes=readFileSync(join(__dirname,'..','src','slides','01-opening','portraits',file));
   assert.equal(bytes.subarray(0,4).toString(),'RIFF');
   assert.equal(bytes.subarray(8,12).toString(),'WEBP');
 }
});


test('Supervision preserves reveal and handoff intervals but holds until a manual cue',()=>{
 const css=read('slides/01-opening/SupervisionBridge.css');
 const desktop=read('shared/styles/projector-layout-a.css');
 const raw=read('slides/01-opening/supervisionTiming.ts');
 const t=Object.fromEntries([...raw.matchAll(/(reveal|fullReveal|clear|decompose|distribute|team|scan): (\d+)/g)].map(m=>[m[1],Number(m[2])]));
 const rate=Number(read('shared/hooks/motionTiming.ts').match(/MOTION_RATE = ([\d.]+)/)[1]);
 const fullReveal=3750;
 assert.equal(fullReveal/rate,2500);
 assert.equal(t.fullReveal,4400);
 assert.equal((t.scan-t.clear)/rate,1600);
 assert.equal(t.team-t.decompose,(t.scan-t.decompose)*.75);
 const scene=read('scene.tsx');
 assert.match(scene,/if \(!supervisionActive \|\| !supervisionExiting\) return/);
 assert.match(scene,/if \(target === 1\) cueSupervisionHandoff\(\)/);
 assert.match(scene,/supervisionCue\.current = true/);
 assert.match(scene,/SUPERVISION_TIMING\.scan - SUPERVISION_TIMING\.clear/);
 assert.doesNotMatch(scene,/SUPERVISION_TIMING\.staticHold/);
 assert.match(css,/data-supervision-phase="holding"\] \.sup-card \{ animation-name:sup-card-in,none/);
 assert.match(css,/data-supervision-phase="holding"\] \.sup-unit \{ animation-name:none/);
 assert.match(css,/\.sup-portrait \{[^}]*aspect-ratio:5\/4/);
 assert.match(css,/\.sup-portrait img \{ object-fit:cover; object-position:50% 30%; \}/);
 assert.match(desktop,/\.sup-portrait \{ width: auto; height: 67%; max-width: 84%; \}/);
 assert.match(css,/sup-out 600ms ease var\(--sup-decompose\) forwards/);
 assert.match(css,/sup-photo-in 1550ms ease-out 2200ms/);
 assert.match(css,/sup-heading-in 650ms ease-out 3100ms/);
});


test('Supervision reuses the same decoded portrait nodes across replay mounts',()=>{
 const bridge=read('slides/01-opening/SupervisionBridge.tsx');
 assert.match(bridge,/const portraitNodes = new Map<string, HTMLImageElement>\(\)/);
 assert.match(bridge,/portraitNodes\.get\(src\)/);
 assert.match(bridge,/portraitNodes\.set\(src, image\)/);
 assert.match(bridge,/image\.decoding = "sync"/);
 assert.match(bridge,/getPortraitNode\(person\.portrait\)\.decode\(\)/);
 assert.match(bridge,/useLayoutEffect\(\(\) => \{/);
 assert.match(bridge,/host\.prepend\(image\)/);
 assert.match(bridge,/if \(image\.parentNode === host\) image\.remove\(\)/);
 assert.doesNotMatch(bridge,/decoding="async"/);
});
