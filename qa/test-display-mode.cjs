const {test}=require('node:test'); const assert=require('node:assert/strict'); const {readFileSync}=require('node:fs'); const {join}=require('node:path'); const {pathToFileURL}=require('node:url');
const read=p=>readFileSync(join(__dirname,'..',p),'utf8');
test('projector mode defaults, stored preference and explicit URL override',async()=>{
 const {resolveDisplayMode,oppositeDisplayMode}=await import(pathToFileURL(join(__dirname,'../src/shared/hooks/displayMode.ts')).href);
 assert.equal(resolveDisplayMode(null,null),'projector');
 assert.equal(resolveDisplayMode(null,'cinematic'),'cinematic');
 assert.equal(resolveDisplayMode('projector','cinematic'),'projector');
 assert.equal(resolveDisplayMode('cinematic','projector'),'cinematic');
 assert.equal(resolveDisplayMode('invalid','invalid'),'projector');
 assert.equal(oppositeDisplayMode(oppositeDisplayMode('projector')),'projector');
});
test('P toggles visual mode without navigating or remounting the deck',()=>{
 const hook=read('src/shared/hooks/useDisplayMode.ts'),nav=read('src/shared/hooks/usePresentation.ts'),scene=read('src/scene.tsx'),css=read('src/shared/styles/display-modes.css');
 assert.match(nav,/case 'p':toggleDisplayMode\(\);break;/);
 assert.match(nav,/case 'f':fullscreen\(\);break;/);
 assert.match(hook,/frame\.current\.dataset\.displayMode = mode\.current/);
 assert.doesNotMatch(hook,/useState|navigate\(|setCurrentTime\(/);
 assert.match(scene,/useDisplayMode\(frameRef\)/);
 assert.match(scene,/display-modes\.css/);
 assert.match(css,/data-display-mode="projector"/);
 assert.match(css,/data-display-mode="cinematic"/);
 assert.doesNotMatch(css,/animation-name\s*:|animation-duration\s*:|animation-delay\s*:/);
});
