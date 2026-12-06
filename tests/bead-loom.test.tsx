// @vitest-environment jsdom
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  MIYUKI_DELICA_PALETTE,
  buildLoomMaterialsCsv,
  buildLoomRowWordChart,
  buildStarterLoomPattern,
  buildWordLoomPattern,
  convertRgbaToLoomGrid,
  formatLoomRowFormula,
  summarizeLoomMaterials,
} from '../src/lib/bead-loom';
import { BeadLoomStudio } from '../src/components/studio/BeadLoomStudio';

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
    } as unknown as CanvasRenderingContext2D,
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('bead-loom pure engine', () => {
  it('computes warp thread count (columns + 1), real Delica mm dimensions, and grams', () => {
    assert.equal(MIYUKI_DELICA_PALETTE.length, 24);
    const grid = buildStarterLoomPattern('southwest', 11, 44);
    assert.equal(grid.columns, 11);
    assert.equal(grid.rows, 44);

    const summary = summarizeLoomMaterials(grid, 'delica-11');
    assert.equal(summary.warpThreadCount, 12);
    assert.equal(summary.totalBeads, 11 * 44);
    assert.equal(summary.braceletWidthMm, 17.6);
    assert.equal(summary.braceletLengthMm, 57.2);
    assert.ok(summary.estimatedWarpMeters > 3);
    assert.ok(summary.rows.every((r) => r.code.startsWith('DB') && r.estimatedGrams >= 0.1));

    const csv = buildLoomMaterialsCsv(summary);
    assert.ok(csv.startsWith('Code,Color,Hex,Beads,Share%,EstGrams\n'));
  });

  it('builds readable word bracelet charts and row pickup formulas', () => {
    const wordGrid = buildWordLoomPattern({ word: 'LOVE', columns: 11 });
    assert.equal(wordGrid.columns, 11);
    assert.ok(wordGrid.rows >= 30);
    const rows = buildLoomRowWordChart(wordGrid);
    assert.equal(rows.length, wordGrid.rows);
    assert.match(formatLoomRowFormula(wordGrid, 0), /^Row 1: /);
  });

  it('converts RGBA buffers into bounded Delica color palettes', () => {
    const rgba = new Uint8ClampedArray(4 * 4 * 4);
    for (let i = 0; i < 16; i += 1) {
      rgba[i * 4] = i % 2 === 0 ? 200 : 28;
      rgba[i * 4 + 1] = i % 2 === 0 ? 34 : 178;
      rgba[i * 4 + 2] = i % 2 === 0 ? 42 : 192;
      rgba[i * 4 + 3] = 255;
    }
    const grid = convertRgbaToLoomGrid({
      rgba,
      srcWidth: 4,
      srcHeight: 4,
      columns: 6,
      rows: 12,
      maxColors: 2,
      dither: false,
    });
    const summary = summarizeLoomMaterials(grid, 'delica-11');
    assert.equal(summary.rows.length, 2);
  });
});

describe('BeadLoomStudio UI', () => {
  it('renders native Japanese UI and switches to word bracelet mode', () => {
    render(<BeadLoomStudio locale="ja" />);
    expect(screen.getByText('1. 作成モード')).toBeInTheDocument();
    expect(screen.getByText('デリカビーズ 11/0 必要数・グラム目安')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '文字・名前' }));
    expect(screen.getByLabelText('文字入力 (A–Z, 0–9, ♥)')).toBeInTheDocument();
  });
});
