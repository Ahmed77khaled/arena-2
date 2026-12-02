const { test } = require('node:test');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { join } = require('node:path');

const touchModule = import(pathToFileURL(join(__dirname, '../src/shared/hooks/touchNavigation.ts')).href);

test('swipe left advances and swipe right returns to the previous slide', async () => {
  const { swipeDirection } = await touchModule;
  assert.equal(swipeDirection({ x: 210, y: 120 }, { x: 120, y: 125 }), 1);
  assert.equal(swipeDirection({ x: 120, y: 125 }, { x: 210, y: 120 }), -1);
});

test('taps and short drags do not change slides', async () => {
  const { swipeDirection } = await touchModule;
  assert.equal(swipeDirection({ x: 210, y: 120 }, { x: 210, y: 120 }), 0);
  assert.equal(swipeDirection({ x: 210, y: 120 }, { x: 175, y: 123 }), 0);
  assert.equal(swipeDirection({ x: 210, y: 120 }, { x: 160, y: 120 }), 1);
});

test('mostly vertical scrolling is not treated as slide navigation', async () => {
  const { swipeDirection } = await touchModule;
  assert.equal(swipeDirection({ x: 210, y: 100 }, { x: 130, y: 290 }), 0);
  assert.equal(swipeDirection({ x: 210, y: 290 }, { x: 130, y: 100 }), 0);
});
