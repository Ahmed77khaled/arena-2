const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { pathToFileURL } = require("node:url");
const root = join(__dirname, "..");
test("S22 is the twentieth built scene but retains its true slot and two planned gaps", async () => {
 const {slides, slideNumbers, slideNumber, plannedSlideCount} = await import(pathToFileURL(join(root, "src/deck.ts")).href);
 assert.equal(plannedSlideCount,24); assert.equal(slides.length, 22);
 assert.deepEqual(slideNumbers,[...Array.from({length:19},(_,i)=>i+1),22, 23, 24]);
 assert.equal(slides[18].id,"api"); assert.equal(slides[19].id,"limitations"); assert.equal(slideNumber(19),22);
 assert.ok(!slideNumbers.includes(20) && !slideNumbers.includes(21));
 const scene=readFileSync(join(root,"src/scene.tsx"),"utf8");
 assert.match(scene,/LimitationsSlide active=\{deck\.slide\.id === "limitations"\}/);
 assert.match(scene,/<DeckBar position=\{19\}/); assert.match(scene,/pad\(slideNumber\(position\)\)/); assert.match(scene,/pad\(slideNumber\(deck\.index\)\)/); assert.match(scene,/slideNumbers.includes\(i \+ 1\)/);
});
