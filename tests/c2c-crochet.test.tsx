// @vitest-environment jsdom
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  C2C_DEFAULT_PALETTE,
  buildC2cCsv,
  buildC2cStarterMotif,
  countC2cColorChanges,
  createBlankC2cGrid,
  formatC2cRowWritten,
  generateC2cDiagonalRows,
  quantizeImageToC2cGrid,
  summarizeC2cYarn,
} from '../src/lib/c2c-crochet';
import { C2cCrochetStudio } from '../src/components/studio/C2cCrochetStudio';

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    {
      fillRect: () => {},
      strokeRect: () => {},
      beginPath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      stroke: () => {},
      fillText: () => {},
      save: () => {},
      restore: () => {},
      setLineDash: () => {},
    } as unknown as CanvasRenderingContext2D,
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('c2c-crochet pure engine', () => {
  it('generates W + H - 1 diagonal rows from bottom-right with INC/HOLD/DEC phases', () => {
    const width = 4;
    const height = 3;
    const grid = createBlankC2cGrid(width, height, 0);
    // Mark bottom-right corner (3,2) with color 1 and top-left (0,0) with color 2
    grid[2 * width + 3] = 1;
    grid[0 * width + 0] = 2;

    const rows = generateC2cDiagonalRows(grid, width, height);
    assert.equal(rows.length, 6); // 4 + 3 - 1
    assert.equal(rows[0].rowNumber, 1);
    assert.equal(rows[0].direction, 'up_right');
    assert.equal(rows[0].phase, 'INC');
    assert.deepEqual(rows[0].runs, [{ colorIndex: 1, count: 1 }]);

    assert.equal(rows[1].direction, 'down_left');
    assert.equal(rows[1].phase, 'INC');
    assert.equal(rows[1].tileCount, 2);

    assert.equal(rows[2].phase, 'HOLD');
    assert.equal(rows[2].tileCount, 3);
    assert.equal(rows[3].phase, 'HOLD');
    assert.equal(rows[3].tileCount, 3);

    assert.equal(rows[5].rowNumber, 6);
    assert.equal(rows[5].phase, 'DEC');
    assert.deepEqual(rows[5].runs, [{ colorIndex: 2, count: 1 }]);
  });

  it('quantizes RGBA images, summarizes yarn skeins, and builds CSV & written rows', () => {
    const rgba = new Uint8ClampedArray(4 * 4 * 4);
    for (let i = 0; i < 16; i++) {
      const isLeft = i % 4 < 2;
      rgba[i * 4] = isLeft ? 200 : 30;
      rgba[i * 4 + 1] = isLeft ? 60 : 60;
      rgba[i * 4 + 2] = isLeft ? 50 : 180;
      rgba[i * 4 + 3] = 255;
    }

    const { grid, palette } = quantizeImageToC2cGrid(rgba, 4, 4, 4, 4, 2, {
      fitContain: true,
      dither: false,
    });
    assert.equal(grid.length, 16);
    assert.equal(palette.length, 2);

    const rows = generateC2cDiagonalRows(grid, 4, 4);
    assert.equal(rows.length, 7);
    assert.ok(countC2cColorChanges(rows) > 0);

    const summary = summarizeC2cYarn(grid, palette, 'standard_dc');
    assert.equal(summary.length, 2);
    assert.equal(summary[0].tileCount + summary[1].tileCount, 16);

    const line = formatC2cRowWritten(rows[0], palette, {
      termStandard: 'us',
      stitchType: 'standard_dc',
      incLabel: 'INC',
      holdLabel: 'TURN',
      decLabel: 'DEC',
    });
    assert.ok(line.startsWith('Row 1 [INC] (↗, 1):'));

    const csv = buildC2cCsv({
      width: 4,
      height: 4,
      stitchType: 'standard_dc',
      tileSizeCm: 1.8,
      termStandard: 'us',
      palette,
      summary,
      rows,
    });
    assert.ok(csv.includes('Spec,Total_Diagonal_Rows,7'));
    assert.ok(csv.includes('Yarn_Summary,Code,Color,Hex,Tiles'));
    assert.ok(csv.includes('Diagonal_Row,Direction,Phase,Tiles,Written_Runs'));
  });

  it('builds non-empty starter motifs', () => {
    const heart = buildC2cStarterMotif('heart', 16, 16);
    const nonZero = Array.from(heart).filter((v) => v > 0).length;
    assert.ok(nonZero > 20);
    assert.equal(C2C_DEFAULT_PALETTE.length, 10);
  });
});

describe('C2cCrochetStudio UI', () => {
  it('renders native Japanese UI and steps through diagonal row tracker', () => {
    render(<C2cCrochetStudio locale="ja" />);
    expect(screen.getByText('1. 画像変換・テンプレート')).toBeInTheDocument();
    expect(screen.getByText('斜め段トラッカー')).toBeInTheDocument();
    expect(screen.getByText('1 / 39')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '次の段' }));
    expect(screen.getByText('2 / 39')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '12×12 コースター' }));
    expect(screen.getByText('1 / 23')).toBeInTheDocument();
  });
});
