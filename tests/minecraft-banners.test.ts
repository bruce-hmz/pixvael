import assert from 'node:assert/strict';
import { test } from 'vitest';
import {
  BANNER_GLYPHS,
  buildBannerGiveCommand,
  calculateWordMaterials,
  MINECRAFT_DYES,
  normalizeBannerWord,
  resolveBannerLayers,
} from '../src/lib/minecraft-banners.ts';

test('banner alphabet covers full A-Z and 0-9 within the 6-pattern Survival Loom cap', () => {
  const chars = new Set(BANNER_GLYPHS.map((g) => g.char));
  for (const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789') {
    assert.ok(chars.has(ch), `Missing glyph ${ch}`);
  }
  for (const glyph of BANNER_GLYPHS) {
    assert.ok(
      glyph.steps.length <= 6,
      `Glyph ${glyph.char} has ${glyph.steps.length} steps (>6 survival limit)`,
    );
  }
  assert.equal(MINECRAFT_DYES.length, 16);
});

test('normalizeBannerWord uppercases, filters unsupported chars, and respects maxLength', () => {
  assert.equal(normalizeBannerWord('hello world! 123'), 'HELLO WORLD 123');
  assert.equal(normalizeBannerWord('abcdefghijklmnopqrstuvwxyz', 10), 'ABCDEFGHIJ');
});

test('calculateWordMaterials sums wool, sticks, and dyes accurately across a word', () => {
  const mat = calculateWordMaterials('HI', 'white', 'black');
  // H: 3 fg + 1 bg = 4 steps; I: 3 fg + 1 bg = 4 steps
  assert.equal(mat.bannerCount, 2);
  assert.equal(mat.woolCount, 12);
  assert.equal(mat.stickCount, 2);
  assert.equal(mat.totalSteps, 8);
  const whiteDye = mat.dyeCounts.find((d) => d.color === 'white');
  const blackDye = mat.dyeCounts.find((d) => d.color === 'black');
  assert.equal(whiteDye?.count, 6);
  assert.equal(blackDye?.count, 2);
});

test('buildBannerGiveCommand outputs valid 1.20.5+ data component and legacy NBT commands', () => {
  const modern = buildBannerGiveCommand('X', 'yellow', 'blue', '1.20.5+');
  assert.equal(
    modern,
    '/give @p minecraft:blue_banner[minecraft:banner_patterns=[{pattern:"minecraft:cross",color:"yellow"},{pattern:"minecraft:border",color:"blue"}]] 1',
  );
  const legacy = buildBannerGiveCommand('X', 'yellow', 'blue', 'legacy');
  assert.equal(
    legacy,
    '/give @p minecraft:blue_banner{BlockEntityTag:{Patterns:[{Pattern:"cr",Color:4},{Pattern:"bo",Color:11}]}} 1',
  );
  assert.equal(
    buildBannerGiveCommand(' ', 'white', 'red', '1.20.5+'),
    '/give @p minecraft:red_banner 1',
  );
  assert.equal(resolveBannerLayers('X', 'yellow', 'blue').length, 2);
});
