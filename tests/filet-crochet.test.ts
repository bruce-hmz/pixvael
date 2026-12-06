import assert from 'node:assert/strict';
import { test } from 'vitest';
import {
  buildFiletPatternTxt,
  calculateFiletStats,
  computeOtsuThreshold,
  createFiletTemplate,
  generateFiletRowInstructions,
  imageRgbaToFiletGrid,
  renderTextToFiletGrid,
} from '../src/lib/filet-crochet';

test('3-dc and 4-dc foundation chain and stitch math follow filet crochet rules', () => {
  const grid = {
    width: 10,
    height: 4,
    cells: new Uint8Array(40).fill(0),
  };
  // Set first row (bottom, y = 3) all solid (10 solid squares)
  for (let x = 0; x < 10; x++) grid.cells[3 * 10 + x] = 1;

  const stats3 = calculateFiletStats(grid, '3dc');
  assert.equal(stats3.foundationChain, 21); // 2 * 10 + 1
  assert.equal(stats3.solidBlocks, 10);
  assert.equal(stats3.openMeshes, 30);
  assert.equal(stats3.totalDoubleCrochets, 4 + 10 * 2 + 30);

  const stats4 = calculateFiletStats(grid, '4dc');
  assert.equal(stats4.foundationChain, 31); // 3 * 10 + 1
  assert.equal(stats4.totalDoubleCrochets, 4 + 10 * 3 + 30);
});

test('renderTextToFiletGrid produces readable framed grid and supports polarity invert', () => {
  const normal = renderTextToFiletGrid({ text: 'HI', padding: 2, addBorderFrame: true });
  const inverted = renderTextToFiletGrid({
    text: 'HI',
    padding: 2,
    addBorderFrame: true,
    invert: true,
  });

  assert.equal(normal.width, inverted.width);
  assert.equal(normal.height, inverted.height);
  assert.equal(normal.cells[0], 1); // border frame corner is solid
  assert.equal(inverted.cells[0], 0); // inverted corner is open
  for (let i = 0; i < normal.cells.length; i++) {
    assert.equal(normal.cells[i] + inverted.cells[i], 1);
  }
});

test('Otsu threshold cleanly separates dark foreground from light background', () => {
  const rgba = new Uint8ClampedArray(20 * 4);
  for (let i = 0; i < 10; i++) {
    rgba[i * 4] = 20;
    rgba[i * 4 + 1] = 20;
    rgba[i * 4 + 2] = 20;
    rgba[i * 4 + 3] = 255;
  }
  for (let i = 10; i < 20; i++) {
    rgba[i * 4] = 240;
    rgba[i * 4 + 1] = 240;
    rgba[i * 4 + 2] = 240;
    rgba[i * 4 + 3] = 255;
  }
  const threshold = computeOtsuThreshold(rgba);
  assert.ok(threshold >= 20 && threshold <= 240);

  const grid = imageRgbaToFiletGrid({ rgba, width: 10, height: 2, threshold });
  for (let x = 0; x < 10; x++) {
    assert.equal(grid.cells[x], 1); // top dark row = solid
    assert.equal(grid.cells[10 + x], 0); // bottom light row = open
  }
});

test('bottom-up RS/WS written rows alternate direction and export full TXT header', () => {
  const grid = {
    width: 4,
    height: 2,
    // y=0 (Row 2, WS ->): solid, open, open, open
    // y=1 (Row 1, RS <-): open, open, solid, solid (reading right-to-left: 2 solid, 2 open)
    cells: new Uint8Array([1, 0, 0, 0, 0, 0, 1, 1]),
  };
  const rows = generateFiletRowInstructions(grid, '3dc');
  assert.equal(rows.length, 2);
  assert.match(rows[0], /^Row 1 \(RS ←\): 2 solid, 2 open/);
  assert.match(rows[1], /^Row 2 \(WS →\): 1 solid, 3 open/);

  const txt = buildFiletPatternTxt(createFiletTemplate('heart'), '3dc');
  assert.match(txt, /Foundation chain: Ch 51/);
  assert.match(txt, /Row 1 \(RS ←\)/);
});
