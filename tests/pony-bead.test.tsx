// @vitest-environment jsdom
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  BEADTIN_PONY_PALETTE,
  buildPonyMaterialsCsv,
  buildPonyRowWordChart,
  buildStarterPonyPattern,
  buildWordPonyPattern,
  convertRgbaToPonyGrid,
  formatPonyRowFormula,
  summarizePonyMaterials,
} from '../src/lib/pony-bead';
import { PonyBeadStudio } from '../src/components/studio/PonyBeadStudio';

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

describe('pony-bead pure engine', () => {
  it('computes 9×6mm dimensions, 500-bead bags, cord length, and CSV export', () => {
    assert.equal(BEADTIN_PONY_PALETTE.length, 24);
    const flatGrid = buildStarterPonyPattern('rainbow-heart', 16, 14, 'flat');
    assert.equal(flatGrid.columns, 16);
    assert.equal(flatGrid.rows, 14);

    const summary = summarizePonyMaterials(flatGrid);
    assert.equal(summary.totalBeads, 16 * 14);
    assert.equal(summary.widthMm, 96);
    assert.equal(summary.heightMm, 126);
    assert.ok(summary.estimatedCordMeters > 2);
    assert.ok(summary.rows.every((r) => r.code.startsWith('BT-') && r.estimatedBags500 >= 1));

    const brickGrid = buildStarterPonyPattern('kandi-smiley', 16, 14, 'brick');
    const brickSummary = summarizePonyMaterials(brickGrid);
    assert.equal(brickSummary.widthMm, 99); // (16 + 0.5) * 6.0mm

    const csv = buildPonyMaterialsCsv(summary);
    assert.ok(csv.startsWith('Code,Color,Finish,Hex,Beads,Share%,Bags500\n'));
  });

  it('builds readable word pony bead patterns and row stringing formulas', () => {
    const wordGrid = buildWordPonyPattern({ word: 'PLUR', rows: 11 });
    assert.equal(wordGrid.rows, 11);
    assert.ok(wordGrid.columns >= 27);
    const chart = buildPonyRowWordChart(wordGrid);
    assert.equal(chart.length, 11);
    assert.match(formatPonyRowFormula(wordGrid, 0), /^Row 1: /);
  });

  it('converts RGBA buffers into bounded BeadTin color palettes', () => {
    const rgba = new Uint8ClampedArray(4 * 4 * 4);
    for (let i = 0; i < 16; i += 1) {
      rgba[i * 4] = i % 2 === 0 ? 242 : 24;
      rgba[i * 4 + 1] = i % 2 === 0 ? 44 : 178;
      rgba[i * 4 + 2] = i % 2 === 0 ? 134 : 196;
      rgba[i * 4 + 3] = 255;
    }
    const grid = convertRgbaToPonyGrid({
      rgba,
      srcWidth: 4,
      srcHeight: 4,
      columns: 10,
      rows: 8,
      maxColors: 2,
      dither: false,
      gridMode: 'brick',
    });
    const summary = summarizePonyMaterials(grid);
    assert.equal(summary.rows.length, 2);
  });
});

describe('PonyBeadStudio UI', () => {
  it('renders native Japanese UI and switches to word mode', () => {
    render(<PonyBeadStudio locale="ja" />);
    expect(screen.getByText('1. 図案の作成方法')).toBeInTheDocument();
    expect(screen.getByText('9×6mm ポニービーズ色別集計リスト')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '文字・名前' }));
    expect(screen.getByLabelText('文字入力 (A–Z, 0–9, ♥)')).toBeInTheDocument();
  });

  it('renders native German UI and toggles Brick Stagger layout', () => {
    render(<PonyBeadStudio locale="de" />);
    expect(screen.getByText('1. Musterquelle')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Versetzt / Brick (Armband / Banner)' }));
    expect(screen.getByText('BeadTin 9×6mm Einkaufsliste')).toBeInTheDocument();
  });
});
