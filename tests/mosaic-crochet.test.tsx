// @vitest-environment jsdom
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  buildMosaicCsv,
  buildMosaicStarterMotif,
  convertTargetToMosaicX,
  createBlankMosaicXGrid,
  formatMosaicRowWritten,
  generateMosaicRows,
  getMosaicRowColor,
  quantizeImageToMosaicX,
  resolveMosaicVisualGrid,
  summarizeMosaicYarn,
} from '../src/lib/mosaic-crochet';
import { MosaicCrochetStudio } from '../src/components/studio/MosaicCrochetStudio';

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

describe('mosaic-crochet pure engine', () => {
  it('resolves drop-down X (flo dc) from Row 3+ onto Row r and Row r-1', () => {
    const width = 4;
    const height = 4;
    const hasX = createBlankMosaicXGrid(width, height);
    // Row 3 is y = height - 3 = 1 (Color A = 0)
    // Place an X at (x = 2, y = 1) -> covers Row 2 (y = 2, Color B = 1) at x = 2
    hasX[1 * width + 2] = 1;

    assert.equal(getMosaicRowColor(1), 0);
    assert.equal(getMosaicRowColor(2), 1);
    assert.equal(getMosaicRowColor(3), 0);

    const visual = resolveMosaicVisualGrid(hasX, width, height);
    // Row 2 (y=2) is normally Color B (1), but at x=2 it is covered by Row 3's Color A (0)
    assert.equal(visual[2 * width + 0], 1);
    assert.equal(visual[2 * width + 2], 0);
  });

  it('generates bottom-up rows, written instructions, yarn summary, and CSV', () => {
    const width = 4;
    const height = 4;
    const target = new Uint8Array(width * height);
    // Set Row 2 (y=2) middle cells to Color A (0) so Row 3 places X at x=1,2
    target[2 * width + 0] = 1;
    target[2 * width + 3] = 1;
    const hasX = convertTargetToMosaicX(target, width, height);

    const rows = generateMosaicRows(hasX, width, height);
    assert.equal(rows.length, 4);
    assert.equal(rows[0].rowNumber, 1);
    assert.equal(rows[0].colorIndex, 0);
    assert.equal(rows[2].rowNumber, 3);
    assert.equal(rows[2].floCount, 2);

    const writtenR3 = formatMosaicRowWritten(rows[2], {
      termStandard: 'us',
      colorALabel: 'Color A',
      colorBLabel: 'Color B',
    });
    assert.equal(writtenR3, 'Row 3 (Color A): BS, blo sc, flo dc × 2, blo sc, BS');

    const summary = summarizeMosaicYarn(rows, 'worsted');
    assert.equal(summary.length, 2);
    assert.equal(summary[0].floCount, 2);

    const csv = buildMosaicCsv({
      width,
      height,
      yarnWeight: 'worsted',
      termStandard: 'us',
      colorAName: 'Warm Cream',
      colorAHex: '#f4efe6',
      colorBName: 'Charcoal',
      colorBHex: '#2f3237',
      summary,
      rows,
    });
    assert.ok(csv.includes('Spec,Grid_Size,4x4,16 cells'));
    assert.ok(csv.includes('Yarn_Summary,Warm Cream,#f4efe6'));
    assert.ok(csv.includes('Row,Color,BLO_Count,FLO_X_Count,Written_Instruction'));
  });

  it('quantizes RGBA images and builds non-empty starter motifs', () => {
    const rgba = new Uint8ClampedArray(6 * 6 * 4);
    for (let y = 0; y < 6; y++) {
      for (let x = 0; x < 6; x++) {
        const i = (y * 6 + x) * 4;
        const dark = y >= 2 && y <= 4 && x >= 1 && x <= 4;
        rgba[i] = dark ? 20 : 240;
        rgba[i + 1] = dark ? 20 : 240;
        rgba[i + 2] = dark ? 20 : 240;
        rgba[i + 3] = 255;
      }
    }
    const q = quantizeImageToMosaicX(rgba, 6, 6, 6, 6, { dither: false });
    assert.equal(q.length, 36);
    assert.ok(Array.from(q).some((v) => v === 1));

    const diamond = buildMosaicStarterMotif('diamond', 16, 16);
    assert.ok(Array.from(diamond).filter((v) => v === 1).length > 10);
  });
});

describe('MosaicCrochetStudio UI', () => {
  it('renders native Japanese UI and steps through row tracker', () => {
    render(<MosaicCrochetStudio locale="ja" />);
    expect(screen.getByText('1. 画像変換・見本図案')).toBeInTheDocument();
    expect(screen.getByText('段数トラッカー')).toBeInTheDocument();
    expect(screen.getByText('1 / 24')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '次の段' }));
    expect(screen.getByText('2 / 24')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '16×16 モチーフ' }));
    expect(screen.getByText('1 / 16')).toBeInTheDocument();
  });
});
