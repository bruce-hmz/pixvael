// @vitest-environment jsdom
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  STARTER_SPRITES,
  applyPointsToGrid,
  bresenhamLine,
  createEmptyGrid,
  decodeStarterSprite,
  floodFillGrid,
  getSymmetricPoints,
  resizeGrid,
} from '../src/lib/pixel-editor';
import { PixelArtEditor } from '../src/components/studio/PixelArtEditor';

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    {
      clearRect: () => {},
      fillRect: () => {},
      beginPath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      stroke: () => {},
      save: () => {},
      restore: () => {},
      setLineDash: () => {},
      strokeRect: () => {},
    } as unknown as CanvasRenderingContext2D,
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('pixel-editor pure engine', () => {
  it('computes deduplicated symmetric points for none, x, y, and xy', () => {
    expect(getSymmetricPoints(1, 2, 8, 8, 'none')).toEqual([{ x: 1, y: 2 }]);
    expect(getSymmetricPoints(1, 2, 8, 8, 'x')).toEqual([
      { x: 1, y: 2 },
      { x: 6, y: 2 },
    ]);
    expect(getSymmetricPoints(1, 2, 8, 8, 'y')).toEqual([
      { x: 1, y: 2 },
      { x: 1, y: 5 },
    ]);
    expect(getSymmetricPoints(1, 2, 8, 8, 'xy')).toEqual([
      { x: 1, y: 2 },
      { x: 6, y: 2 },
      { x: 1, y: 5 },
      { x: 6, y: 5 },
    ]);
    // Odd center deduplicates cleanly
    expect(getSymmetricPoints(2, 2, 5, 5, 'xy')).toEqual([{ x: 2, y: 2 }]);
  });

  it('draws Bresenham lines and applies mirror paints cleanly', () => {
    const line = bresenhamLine(0, 0, 3, 3);
    assert.equal(line.length, 4);
    const grid = createEmptyGrid(8, 8);
    const next = applyPointsToGrid(grid, line, '#ff004d', 'x');
    assert.equal(next.cells[0], '#ff004d');
    assert.equal(next.cells[7], '#ff004d');
    assert.equal(next.cells[3 * 8 + 3], '#ff004d');
    assert.equal(next.cells[3 * 8 + 4], '#ff004d');
  });

  it('flood fills contiguous transparent regions and ignores no-op fills', () => {
    const empty = createEmptyGrid(4, 4);
    const border = applyPointsToGrid(
      empty,
      [
        { x: 2, y: 0 },
        { x: 2, y: 1 },
        { x: 2, y: 2 },
        { x: 2, y: 3 },
      ],
      '#000000',
      'none',
    );
    const filled = floodFillGrid(border, 0, 0, '#29adff', 'none');
    assert.equal(filled.cells[0], '#29adff');
    assert.equal(filled.cells[3], null);
    assert.equal(floodFillGrid(filled, 0, 0, '#29adff', 'none'), filled);
  });

  it('resizes grids preserving top-left overlap and decodes all 6 starters', () => {
    const heart = decodeStarterSprite('heart');
    assert.equal(heart.width, 16);
    assert.equal(heart.height, 16);
    const resized = resizeGrid(heart, 8, 8);
    assert.equal(resized.width, 8);
    assert.equal(resized.cells.length, 64);

    for (const starter of STARTER_SPRITES) {
      const decoded = decodeStarterSprite(starter.id);
      assert.equal(decoded.width, 16);
      assert.equal(decoded.height, 16);
      assert.ok(decoded.cells.some((c) => c !== null));
    }
  });
});

describe('PixelArtEditor component', () => {
  it('renders English tools, symmetry modes, and starter presets with #tool anchor', () => {
    const { container } = render(<PixelArtEditor locale="en" />);
    expect(container.querySelector('#tool')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Pencil (B)' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Mirror X' }));
    expect(screen.getByRole('button', { name: 'Mirror X' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByRole('button', { name: 'Undo' })).toBeEnabled();
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(screen.getByRole('button', { name: 'Redo' })).toBeEnabled();
  });

  it('renders native Japanese UI labels when locale="ja"', () => {
    render(<PixelArtEditor locale="ja" />);
    expect(screen.getByRole('button', { name: 'ペン (B)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '4方向' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'PNGをダウンロード' })).toBeInTheDocument();
  });
});
