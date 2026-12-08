// @vitest-environment jsdom
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  DMC_FLOSS_PALETTE,
  buildCrossStitchCsv,
  buildCrossStitchTextChart,
  buildCrossStitchTextGrid,
  summarizeCrossStitchMaterials,
} from '../src/lib/cross-stitch-font';
import { CrossStitchFontStudio } from '../src/components/studio/CrossStitchFontStudio';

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

describe('cross-stitch-font pure engine', () => {
  it('renders multi-line text with 4 distinct fonts and decorative borders', () => {
    assert.equal(DMC_FLOSS_PALETTE.length, 24);
    const serif = buildCrossStitchTextGrid({
      text: 'LOVE\n2026',
      fontId: 'classic-serif',
      borderId: 'corner-hearts',
      textColorIndex: 0,
      borderColorIndex: 2,
    });
    const cursive = buildCrossStitchTextGrid({
      text: 'Home',
      fontId: 'script-cursive',
      borderId: 'none',
    });
    const mini = buildCrossStitchTextGrid({
      text: 'HI',
      fontId: 'mini-compact',
      borderId: 'none',
    });

    assert.ok(serif.width > 25 && serif.height > 20);
    assert.ok(cursive.height >= 13);
    assert.ok(mini.height < serif.height);

    const chart = buildCrossStitchTextChart(serif);
    assert.equal(chart.split('\n').length, serif.height);
  });

  it('computes Aida 14ct vs 18ct finished sizes, +3 inch cut dimensions, and DMC CSV', () => {
    const grid = buildCrossStitchTextGrid({
      text: 'PIXVAEL',
      fontId: 'bold-block',
      borderId: 'simple',
      textColorIndex: 0,
      borderColorIndex: 2,
    });
    const s14 = summarizeCrossStitchMaterials(grid, '14ct');
    const s18 = summarizeCrossStitchMaterials(grid, '18ct');

    assert.ok(s14.totalStitches > 100);
    assert.ok(s14.finishedWidthIn > s18.finishedWidthIn);
    assert.equal(s14.fabricCutWidthIn, Number((s14.finishedWidthIn + 6).toFixed(1)));
    assert.equal(s14.rows.length, 2);

    const csv = buildCrossStitchCsv(s14);
    assert.ok(csv.startsWith('DMC_Code,Color,Hex,Symbol,Stitches,Share%,Est_Meters_2Strand,Skeins_8m\n'));
    assert.ok(csv.includes('310,"Black"'));
  });
});

describe('CrossStitchFontStudio UI', () => {
  it('renders native Japanese UI and switches font & Aida count', () => {
    render(<CrossStitchFontStudio locale="ja" />);
    expect(screen.getByText('1. 刺繍する文字（改行対応）')).toBeInTheDocument();
    expect(screen.getByText('DMC 25番刺繍糸 必要数・カセ目安')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '筆記体スクリプト (9目)' }));
    fireEvent.click(screen.getByRole('button', { name: '18ct Aida' }));
    expect(screen.getByText('4. アイーダ布カウント')).toBeInTheDocument();
  });
});
