// @vitest-environment jsdom
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  buildKnittingCsv,
  buildKnittingSvg,
  buildStarterMotif,
  computeKnittingLayout,
  formatSimplifiedRatio,
  getRowLabelForDisplay,
} from '../src/lib/knitting-graph-paper';
import { KnittingGraphPaperStudio } from '../src/components/studio/KnittingGraphPaperStudio';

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

describe('knitting-graph-paper pure engine', () => {
  it('computes rectangular true-scale gauge cell dimensions and simplified ratios', () => {
    const ratio45 = formatSimplifiedRatio(20, 25);
    assert.equal(ratio45.stitchToRowLabel, '4:5');
    assert.equal(ratio45.widthToHeight, 1.25);

    const layout = computeKnittingLayout({
      unitMode: 'swatch10cm',
      stitchesPerSwatch: 20,
      rowsPerSwatch: 25,
      paperSize: 'a4',
      orientation: 'portrait',
      marginMm: 12.7,
      scaleMode: 'true_scale',
      targetColumns: 36,
      targetRows: 44,
      numberingMode: 'flat',
      showNotesHeader: true,
    });

    assert.equal(layout.trueCellWidthMm, 5);
    assert.equal(layout.trueCellHeightMm, 4);
    assert.equal(layout.scaleFactorPercent, 100);
    assert.equal(layout.exportDpi, 300);
    assert.ok(layout.columns > 30 && layout.rows > 50);
    assert.ok(layout.cellWidthMm > layout.cellHeightMm);
  });

  it('produces flat RS/WS numbering, true-scale SVG with calibration bars, and CSV output', () => {
    const oddRow = getRowLabelForDisplay(9, 10, 'flat');
    const evenRow = getRowLabelForDisplay(8, 10, 'flat');
    assert.deepEqual(oddRow, { num: 1, side: 'right' });
    assert.deepEqual(evenRow, { num: 2, side: 'left' });

    const layout = computeKnittingLayout({
      unitMode: 'swatch4in',
      stitchesPerSwatch: 22,
      rowsPerSwatch: 28,
      paperSize: 'letter',
      orientation: 'portrait',
      marginMm: 12.7,
      scaleMode: 'fit_count',
      targetColumns: 24,
      targetRows: 30,
      numberingMode: 'flat',
      showNotesHeader: true,
    });
    const cells = buildStarterMotif('heart', layout.columns, layout.rows);
    const svg = buildKnittingSvg({
      layout,
      unitMode: 'swatch4in',
      stitchesPerSwatch: 22,
      rowsPerSwatch: 28,
      majorInterval: 5,
      showCenterLines: true,
      showStitchGlyph: true,
      showNotesHeader: true,
      projectTitle: 'Heart Swatch <Test>',
      lineTheme: 'slate',
      numberingMode: 'flat',
      cells,
    });

    assert.ok(svg.includes('width="215.9mm" height="279.4mm"'));
    assert.ok(svg.includes('1 in (25.4 mm) check bar'));
    assert.ok(svg.includes('5 cm'));
    assert.ok(svg.includes('Heart Swatch &lt;Test&gt;'));

    const csv = buildKnittingCsv({
      layout,
      unitMode: 'swatch4in',
      stitchesPerSwatch: 22,
      rowsPerSwatch: 28,
      projectTitle: 'Heart Swatch',
      cells,
    });
    assert.ok(csv.startsWith('Section,Key,Value\n'));
    assert.ok(csv.includes('Yarn_Summary,Code,Color,Hex,Stitches,Share%'));
    assert.ok(csv.includes('Row_1,'));
  });
});

describe('KnittingGraphPaperStudio UI', () => {
  it('renders native Japanese UI and updates motif summary & paper orientation', () => {
    render(<KnittingGraphPaperStudio locale="ja" />);
    expect(screen.getByText('1. ゲージ（目数・段数）')).toBeInTheDocument();
    expect(screen.getByText('記入済み配色カウント')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'ハート' }));
    expect(screen.getByText('C2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '横向き' }));
    fireEvent.click(screen.getByRole('button', { name: '目数指定フィット' }));
    expect(screen.getByText('36×44')).toBeInTheDocument();
  });
});
