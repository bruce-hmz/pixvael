// @vitest-environment jsdom
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  DMC_DRILL_PALETTE,
  buildDiamondCsv,
  buildStarterDiamondPattern,
  computeGridSizeFromCm,
  convertRgbaToDiamondGrid,
  summarizeDiamondMaterials,
} from '../src/lib/diamond-painting';
import { DiamondPaintingStudio } from '../src/components/studio/DiamondPaintingStudio';

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    {
      fillRect: () => {},
      strokeRect: () => {},
      beginPath: () => {},
      arc: () => {},
      fill: () => {},
      moveTo: () => {},
      lineTo: () => {},
      stroke: () => {},
      fillText: () => {},
      save: () => {},
      restore: () => {},
    } as unknown as CanvasRenderingContext2D,
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('diamond-painting pure engine', () => {
  it('computes square (2.5mm) vs round (2.8mm) drill grid sizes and 200-drill bag counts', () => {
    assert.equal(DMC_DRILL_PALETTE.length, 48);

    const sq = computeGridSizeFromCm(20, 30, 'square');
    const rd = computeGridSizeFromCm(20, 30, 'round');
    assert.deepEqual(sq, { columns: 80, rows: 120 });
    assert.deepEqual(rd, { columns: 71, rows: 107 });

    const grid = buildStarterDiamondPattern('sunset', 40, 40);
    const summarySq = summarizeDiamondMaterials(grid, 'square');
    const summaryRd = summarizeDiamondMaterials(grid, 'round');

    assert.equal(summarySq.totalDrills, 1600);
    assert.equal(summarySq.widthCm, 10);
    assert.equal(summaryRd.widthCm, 11.2);
    assert.ok(summarySq.totalBags200 >= summarySq.colorCount);

    const csv = buildDiamondCsv(summarySq);
    assert.ok(csv.startsWith('Symbol,DMC_Code,Color,Hex,Drills,With_15pct_Spare,Bags_200ct,Share%\n'));
  });

  it('quantizes RGBA photo buffers to bounded DMC colors with dithering', () => {
    const w = 16;
    const h = 16;
    const rgba = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        rgba[i] = x * 16;
        rgba[i + 1] = y * 16;
        rgba[i + 2] = 180;
        rgba[i + 3] = 255;
      }
    }

    const grid = convertRgbaToDiamondGrid({
      rgba,
      srcWidth: w,
      srcHeight: h,
      columns: 20,
      rows: 20,
      maxColors: 8,
      dither: true,
    });

    const summary = summarizeDiamondMaterials(grid, 'square');
    assert.equal(summary.totalDrills, 400);
    assert.ok(summary.colorCount <= 8 && summary.colorCount >= 1);
  });
});

describe('DiamondPaintingStudio UI', () => {
  it('renders native Japanese UI and switches drill shape & canvas preset', () => {
    render(<DiamondPaintingStudio locale="ja" />);
    expect(screen.getByText('1. 作成モード')).toBeInTheDocument();
    expect(screen.getByText('DMC色番別ビーズ数＆200粒袋数リスト')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '丸ビーズ (2.8mm)' }));
    fireEvent.click(screen.getByRole('button', { name: '20×30 cm' }));
    expect(screen.getByText('19.9×30 cm')).toBeInTheDocument();
  });
});
