import assert from 'node:assert/strict';
import { describe, test } from 'vitest';
import { LOCALES } from '../src/lib/i18n';
import {
  PIXEL_TEMPLATES,
  decodeTemplateToGrid,
  decodeTemplateToPerlerBoard,
  getTemplateById,
  getTemplateStats,
  isTemplateId,
} from '../src/lib/templates';

describe('18-template library', () => {
  test('every template has valid 16x16 rows, #rrggbb colors, and 5-locale copy', () => {
    assert.equal(PIXEL_TEMPLATES.length, 18);
    const ids = new Set(PIXEL_TEMPLATES.map((t) => t.id));
    assert.equal(ids.size, 18);

    for (const tpl of PIXEL_TEMPLATES) {
      assert.equal(isTemplateId(tpl.id), true);
      assert.equal(getTemplateById(tpl.id)?.id, tpl.id);
      assert.equal(tpl.rows.length, 16, `${tpl.id} rows != 16`);
      for (const row of tpl.rows) {
        assert.equal(row.length, 16, `${tpl.id} row width != 16`);
        for (const ch of row) {
          if (ch !== '.') {
            assert.match(
              tpl.legend[ch] ?? '',
              /^#[0-9a-f]{6}$/i,
              `${tpl.id} invalid legend key ${ch}`,
            );
          }
        }
      }
      const stats = getTemplateStats(tpl);
      assert.ok(stats.filledPixels > 20, `${tpl.id} too sparse`);
      assert.ok(stats.colorCount >= 3, `${tpl.id} too few colors`);

      for (const loc of LOCALES) {
        assert.ok(tpl.copy[loc].title.length >= 2, `${tpl.id} ${loc} title missing`);
        assert.ok(tpl.copy[loc].summary.length >= 8, `${tpl.id} ${loc} summary missing`);
      }
    }
  });

  test('decodeTemplateToGrid and decodeTemplateToPerlerBoard preserve exact 1:1 pixels', () => {
    const frogStats = getTemplateStats(PIXEL_TEMPLATES.find((t) => t.id === 'frog')!);
    const grid = decodeTemplateToGrid('frog');
    assert.ok(grid);
    assert.equal(grid.width, 16);
    assert.equal(grid.height, 16);
    assert.equal(
      grid.cells.filter((c) => c !== null).length,
      frogStats.filledPixels,
    );

    const board = decodeTemplateToPerlerBoard('frog', 29, 29);
    assert.ok(board);
    assert.equal(board.width, 29);
    assert.equal(board.height, 29);
    let opaqueCount = 0;
    for (let i = 3; i < board.rgba.length; i += 4) {
      if (board.rgba[i] === 255) opaqueCount += 1;
    }
    assert.equal(opaqueCount, frogStats.filledPixels);
    assert.equal(decodeTemplateToPerlerBoard('unknown-id'), null);
  });
});
