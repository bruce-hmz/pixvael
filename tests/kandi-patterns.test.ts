import assert from 'node:assert/strict';
import { test } from 'vitest';
import {
  PONY_BEAD_PALETTE,
  buildKandiMaterialsCsv,
  createKandiTemplate,
  generateKandiRowGuide,
  getBeadRect,
  hitTestKandiBead,
  imageRgbaToKandiGrid,
  summarizeKandiMaterials,
} from '../src/lib/kandi-patterns';

test('peyote and multi-stitch bead coordinates stagger on alternating columns or rows and hit-test accurately', () => {
  const peyoteEven = getBeadRect({
    col: 2,
    row: 1,
    beadW: 16,
    beadH: 24,
    stitch: 'peyote',
    originX: 20,
    originY: 20,
  });
  const peyoteOdd = getBeadRect({
    col: 3,
    row: 1,
    beadW: 16,
    beadH: 24,
    stitch: 'peyote',
    originX: 20,
    originY: 20,
  });
  assert.equal(peyoteOdd.y - peyoteEven.y, 12); // half-bead vertical stagger

  const hit = hitTestKandiBead({
    px: peyoteOdd.x + 8,
    py: peyoteOdd.y + 12,
    width: 10,
    height: 6,
    beadW: 16,
    beadH: 24,
    stitch: 'peyote',
    originX: 20,
    originY: 20,
  });
  assert.deepEqual(hit, { col: 3, row: 1 });

  const multiEven = getBeadRect({
    col: 2,
    row: 0,
    beadW: 16,
    beadH: 24,
    stitch: 'multi-stitch',
    originX: 20,
    originY: 20,
  });
  const multiOdd = getBeadRect({
    col: 2,
    row: 1,
    beadW: 16,
    beadH: 24,
    stitch: 'multi-stitch',
    originX: 20,
    originY: 20,
  });
  assert.equal(multiOdd.x - multiEven.x, 8); // half-bead horizontal stagger
});

test('summarizeKandiMaterials calculates realistic 9x6mm cuff sizing, cord length, and CSV', () => {
  const cuff = createKandiTemplate('rave-hearts');
  const summary = summarizeKandiMaterials(cuff);
  assert.equal(summary.totalBeads, cuff.width * cuff.height);
  assert.equal(summary.circumferenceMm, 32 * 6); // 192mm (~7.6 in)
  assert.ok(summary.circumferenceInches >= 7.5 && summary.circumferenceInches <= 7.7);
  assert.ok(summary.estimatedCordMeters > 2);

  const csv = buildKandiMaterialsCsv(summary);
  assert.match(csv, /^Code,Pony Bead Color,Hex,Bead Count,Share %/);
  assert.match(csv, /Hot Pink/);
});

test('imageRgbaToKandiGrid maps colors cleanly and caps active pony bead colors', () => {
  const w = 12;
  const h = 6;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const mod = i % 3;
    rgba[i * 4] = mod === 0 ? 240 : mod === 1 ? 30 : 250;
    rgba[i * 4 + 1] = mod === 0 ? 40 : mod === 1 ? 180 : 230;
    rgba[i * 4 + 2] = mod === 0 ? 140 : mod === 1 ? 200 : 40;
    rgba[i * 4 + 3] = 255;
  }

  const grid = imageRgbaToKandiGrid({
    rgba,
    srcWidth: w,
    srcHeight: h,
    cols: 12,
    rows: 6,
    stitch: 'peyote',
    maxColors: 2,
  });
  const unique = new Set([...grid.cells].filter((c) => c >= 0));
  assert.ok(unique.size <= 2);
  assert.ok(PONY_BEAD_PALETTE.length === 24);

  const guide = generateKandiRowGuide(grid);
  assert.equal(guide.length, 6);
  assert.match(guide[0], /^Row 1: /);
});
