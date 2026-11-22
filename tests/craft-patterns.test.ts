import { describe, expect, it } from 'vitest';
import {
  PERLER_BEAD_PALETTE,
  buildMaterialsCsv,
  extractDominantColors,
  generateCrochetRowInstructions,
  mapRgbaToPatternGrid,
  summarizeMaterials,
} from '@/lib/craft-patterns';

describe('craft-patterns engine', () => {
  it('maps transparent pixels to -1 in Perler mode and snaps opaque colors to known beads', () => {
    // 2x2: top-left transparent, top-right red, bottom-left black, bottom-right white
    const rgba = new Uint8ClampedArray([
      0, 0, 0, 0,
      205, 30, 40, 255,
      15, 18, 22, 255,
      248, 248, 246, 255,
    ]);
    const grid = mapRgbaToPatternGrid({
      rgba,
      width: 2,
      height: 2,
      palette: PERLER_BEAD_PALETTE,
      dither: false,
      allowTransparent: true,
    });

    expect(grid.cells[0]).toBe(-1);
    expect(grid.palette[grid.cells[1]].code).toBe('P05'); // Red
    expect(grid.palette[grid.cells[2]].code).toBe('P18'); // Black
    expect(grid.palette[grid.cells[3]].code).toBe('P01'); // White

    const summary = summarizeMaterials(grid, 'perler');
    expect(summary.totalFilled).toBe(3);
    expect(summary.rows).toHaveLength(3);
  });

  it('generates bottom-up alternating RS/WS written instructions for tapestry crochet', () => {
    // 3x2 grid:
    // Top row (y=0, Row 2 WS ->): A, B, B
    // Bottom row (y=1, Row 1 RS <-): A, A, B -> reading right-to-left gives 1B, 2A
    const palette = [
      { code: 'A', name: 'Yarn A', rgb: { r: 240, g: 240, b: 240 }, hex: '#f0f0f0' },
      { code: 'B', name: 'Yarn B', rgb: { r: 30, g: 30, b: 30 }, hex: '#1e1e1e' },
    ];
    const grid = {
      width: 3,
      height: 2,
      cells: new Int16Array([
        0, 1, 1,
        0, 0, 1,
      ]),
      palette,
    };

    const instructions = generateCrochetRowInstructions(grid);
    expect(instructions).toEqual([
      'Row 1 (RS ←): 1B, 2A',
      'Row 2 (WS →): 1A, 2B',
    ]);

    const summary = summarizeMaterials(grid, 'crochet');
    expect(summary.totalFilled).toBe(6);
    const csv = buildMaterialsCsv(summary.rows, 'crochet');
    expect(csv).toContain('Code,Color Name,Hex,Stitches,Share %,Est. Yarn (m)');
  });

  it('extracts deterministic dominant yarn colors within maxColors limit', () => {
    const rgba = new Uint8ClampedArray([
      250, 250, 250, 255,
      250, 250, 250, 255,
      20, 40, 120, 255,
      220, 60, 40, 255,
    ]);
    const colors = extractDominantColors(rgba, 3);
    expect(colors).toHaveLength(3);
    expect(colors[0].code).toBe('A');
    expect(colors[1].code).toBe('B');
    expect(colors[2].code).toBe('C');
  });
});
