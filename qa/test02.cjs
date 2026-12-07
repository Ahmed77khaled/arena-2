const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..', 'src');
const read = p => readFileSync(join(root, p), 'utf8');

const expectedBlobs = {
  'abdul-rahman.webp': 'bafad4d129b6290a0b6df0aa38bc17413243c349',
  'ahmed.webp': '90d1f0b46023ab93fefdfde3fbe903fbef19de8c',
  'amr-yasser.webp': 'f595f182c4e04745ccae70c9425bfe9764fe6487',
  'aya.webp': '4a7f58c8b7fc59f3967e21c64d788d107143bf5f',
};

function gitBlobSha(buf) {
  return createHash('sha1')
    .update(`blob ${buf.length}\0`)
    .update(buf)
    .digest('hex');
}

test('Slide 02 approved WebP portrait assets exist with exact original Git blob SHAs and missing Member 04 falls back cleanly', () => {
  for (const [filename, sha] of Object.entries(expectedBlobs)) {
    const fp = join(root, 'slides/02-team/portraits', filename);
    assert.ok(existsSync(fp), `Missing approved portrait: ${filename}`);
    const actual = gitBlobSha(readFileSync(fp));
    assert.equal(actual, sha, `Blob SHA mismatch for ${filename}`);
  }
  assert.ok(
    !existsSync(join(root, 'slides/02-team/portraits/amr-hossam.webp')),
    'Member 04 uses anonymous silhouette until approved portrait arrives',
  );
});

test('CyberPortrait uses Vite eager glob discovery, HTMLImageElement.decode preloading, and exact member mapping', () => {
  const cp = read('slides/02-team/CyberPortrait.tsx');
  assert.match(cp, /import\.meta\.glob<string>\(["']\.\/portraits\/\*\.webp["'],\s*\{\s*eager:\s*true,\s*query:\s*["']\?url["'],\s*import:\s*["']default["']\s*\}\)/);
  for (const [id, file] of [
    ['01', 'abdul-rahman.webp'],
    ['02', 'ahmed.webp'],
    ['03', 'amr-yasser.webp'],
    ['04', 'amr-hossam.webp'],
    ['05', 'aya.webp'],
  ]) {
    assert.match(cp, new RegExp(`["']${id}["']:\\s*["']${file}["']`));
  }
  assert.match(cp, /image\.decode\(\)/);
  assert.match(cp, /prefers-reduced-motion:\s*reduce/);
  assert.match(cp, /650\s*\+\s*index\s*\*\s*100/);
  assert.match(cp, /if\s*\(!active\)\s*return\s*null/);
});

test('CyberPortrait.css matches reference timing, Slide 03 ml-beam cyan palette, alpha masking, and scoped shared-cluster suppression', () => {
  const css = read('slides/02-team/CyberPortrait.css');
  assert.match(css, /\.frame\[data-slide="team"\]\s+\.network-layer\s+\.shared-cluster\s*\{\s*opacity:\s*0;\s*\}/);
  assert.match(css, /--cp-init:\s*1800ms/);
  assert.match(css, /--cp-scan:\s*2000ms/);
  assert.match(css, /cp-mesh-in\s+650ms/);
  assert.match(css, /cp-points-in\s+800ms/);
  assert.match(css, /cp-triangles-in\s+850ms\s+ease-out\s+calc\(var\(--cp-delay\)\s*\+\s*600ms\)/);
  assert.match(css, /transparent\s+0%,\s*#000\s+16%/);
  assert.match(css, /#bff4ff/i);
  assert.match(css, /#3fd2ff/i);
  assert.match(css, /object-fit:\s*contain;\s*object-position:\s*center\s+bottom/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test('TeamSlide integrates CyberPortrait cleanly while preserving card delays, roles, and presenter distinction', () => {
  const ts = read('slides/02-team/TeamSlide.tsx');
  assert.match(ts, /import\s*\{\s*CyberPortrait\s*\}\s*from\s*["']\.\/CyberPortrait["']/);
  assert.match(ts, /<CyberPortrait\s+id=\{id\}\s+index=\{i\}\s+active=\{active\}\s*\/>/);
  assert.match(ts, /380\s*\+\s*i\s*\*\s*80/);
  const deck = read('deck.ts');
  assert.match(deck, /id:\s*'05',\s*name:\s*'Aya Ahmed Mosleh'[^}]+isPresenter:\s*false/);
});
