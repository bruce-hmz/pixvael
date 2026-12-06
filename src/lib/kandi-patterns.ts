// Kandi & Pony Bead cuff domain engine.
// Models authentic 9x6mm barrel pony beads across three stitch geometries:
//   - "peyote"       : alternating columns staggered vertically by 0.5 bead
//   - "multi-stitch" : alternating rows staggered horizontally by 0.5 bead
//   - "flat-ladder"  : aligned rows for panels, charms, and mask grids

import type { CraftColor } from '@/lib/craft-patterns';
import { rgbToHex } from '@/lib/craft-patterns';

export type KandiStitchType = 'peyote' | 'multi-stitch' | 'flat-ladder';

export type KandiGrid = {
  width: number;
  height: number;
  stitch: KandiStitchType;
  /** Index into PONY_BEAD_PALETTE, or -1 for empty bead */
  cells: Int16Array;
};

export type KandiMaterialRow = {
  colorIndex: number;
  code: string;
  name: string;
  hex: string;
  count: number;
  percent: number;
};

export type KandiSummary = {
  totalBeads: number;
  circumferenceMm: number;
  circumferenceInches: number;
  cuffHeightMm: number;
  cuffHeightInches: number;
  estimatedCordMeters: number;
  rows: KandiMaterialRow[];
};

function bead(code: string, name: string, r: number, g: number, b: number): CraftColor {
  return { code, name, rgb: { r, g, b }, hex: rgbToHex({ r, g, b }) };
}

/** Curated 24-color standard 9x6mm pony bead palette (opaque, neon & pastel) */
export const PONY_BEAD_PALETTE: CraftColor[] = [
  bead('K01', 'Black', 24, 25, 30),
  bead('K02', 'White', 247, 248, 250),
  bead('K03', 'Red', 222, 36, 48),
  bead('K04', 'Hot Pink', 242, 54, 146),
  bead('K05', 'Baby Pink', 249, 168, 206),
  bead('K06', 'Neon Orange', 255, 114, 32),
  bead('K07', 'Peach', 252, 186, 148),
  bead('K08', 'Neon Yellow', 252, 228, 42),
  bead('K09', 'Pastel Yellow', 253, 242, 146),
  bead('K10', 'Neon Green', 66, 218, 68),
  bead('K11', 'Lime', 146, 216, 48),
  bead('K12', 'Emerald', 20, 146, 86),
  bead('K13', 'Mint', 132, 232, 198),
  bead('K14', 'Turquoise', 24, 186, 204),
  bead('K15', 'Sky Blue', 98, 178, 246),
  bead('K16', 'Electric Blue', 34, 102, 236),
  bead('K17', 'Navy', 28, 46, 116),
  bead('K18', 'Purple', 124, 52, 204),
  bead('K19', 'Lavender', 184, 148, 238),
  bead('K20', 'Magenta', 194, 34, 134),
  bead('K21', 'Gold', 218, 168, 44),
  bead('K22', 'Silver', 182, 188, 198),
  bead('K23', 'Brown', 112, 68, 42),
  bead('K24', 'Charcoal', 86, 92, 104),
];

function colorDistSq(
  r: number,
  g: number,
  b: number,
  target: { r: number; g: number; b: number },
): number {
  const rm = (r + target.r) / 2;
  const dr = r - target.r;
  const dg = g - target.g;
  const db = b - target.b;
  return (2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db;
}

/**
 * Returns the pixel rect (x, y, w, h) for a bead cell (col, row) given bead unit size
 * and stitch geometry. Peyote staggers odd columns vertically; Multi-Stitch staggers
 * odd rows horizontally.
 */
export function getBeadRect(params: {
  col: number;
  row: number;
  beadW: number;
  beadH: number;
  stitch: KandiStitchType;
  originX: number;
  originY: number;
}): { x: number; y: number; w: number; h: number } {
  const { col, row, beadW, beadH, stitch, originX, originY } = params;
  const xShift = stitch === 'multi-stitch' && row % 2 === 1 ? beadW * 0.5 : 0;
  const yShift = stitch === 'peyote' && col % 2 === 1 ? beadH * 0.5 : 0;
  return {
    x: originX + col * beadW + xShift,
    y: originY + row * beadH + yShift,
    w: beadW,
    h: beadH,
  };
}

/** Maps a canvas pointer position back to the nearest bead cell (col, row) */
export function hitTestKandiBead(params: {
  px: number;
  py: number;
  width: number;
  height: number;
  beadW: number;
  beadH: number;
  stitch: KandiStitchType;
  originX: number;
  originY: number;
}): { col: number; row: number } | null {
  const { px, py, width, height, beadW, beadH, stitch, originX, originY } = params;
  let col = Math.floor((px - originX) / beadW);
  let row = Math.floor((py - originY) / beadH);

  if (stitch === 'peyote') {
    if (col < 0 || col >= width) return null;
    const yShift = col % 2 === 1 ? beadH * 0.5 : 0;
    row = Math.floor((py - originY - yShift) / beadH);
  } else if (stitch === 'multi-stitch') {
    if (row < 0 || row >= height) return null;
    const xShift = row % 2 === 1 ? beadW * 0.5 : 0;
    col = Math.floor((px - originX - xShift) / beadW);
  }

  if (col < 0 || col >= width || row < 0 || row >= height) return null;
  return { col, row };
}

export function createBlankKandiGrid(
  width: number,
  height: number,
  stitch: KandiStitchType,
  fillColorIndex = 0,
): KandiGrid {
  const w = Math.max(8, Math.min(64, Math.round(width)));
  const h = Math.max(4, Math.min(36, Math.round(height)));
  const cells = new Int16Array(w * h);
  cells.fill(fillColorIndex);
  return { width: w, height: h, stitch, cells };
}

export type KandiTemplateId = 'rave-hearts' | 'rainbow-checker' | 'neon-smiley' | 'blank';

export function createKandiTemplate(
  template: KandiTemplateId,
  stitchOverride?: KandiStitchType,
): KandiGrid {
  if (template === 'blank') {
    return createBlankKandiGrid(32, 9, stitchOverride ?? 'peyote', -1);
  }

  if (template === 'rainbow-checker') {
    const w = 30;
    const h = 9;
    const stitch = stitchOverride ?? 'multi-stitch';
    const rainbow = [3, 5, 7, 9, 13, 15, 17]; // Hot Pink -> Orange -> Yellow -> Green -> Turq -> Blue -> Purple
    const cells = new Int16Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (y === 0 || y === h - 1) {
          cells[y * w + x] = 0; // Black border trim
        } else if ((x + y) % 2 === 0) {
          cells[y * w + x] = 0; // Black checker
        } else {
          cells[y * w + x] = rainbow[Math.floor((x / w) * rainbow.length) % rainbow.length];
        }
      }
    }
    return { width: w, height: h, stitch, cells };
  }

  if (template === 'neon-smiley') {
    const w = 32;
    const h = 11;
    const stitch = stitchOverride ?? 'peyote';
    const cells = new Int16Array(w * h);
    // Electric purple/black background with repeating neon yellow smileys
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        cells[y * w + x] = y === 0 || y === h - 1 ? 13 : 0; // Turquoise trim + black base
      }
    }
    const faceOffsets = [3, 19];
    const faceArt = [
      '..YYYYY..',
      '.YYYYYYY.',
      'YYKYYYKYY',
      'YYYYYYYYY',
      'YYKYYYKYY',
      '.YYKKKYY.',
      '..YYYYY..',
    ];
    for (const ox of faceOffsets) {
      for (let fy = 0; fy < faceArt.length; fy++) {
        for (let fx = 0; fx < faceArt[fy].length; fx++) {
          const ch = faceArt[fy][fx];
          if (ch === '.') continue;
          const gx = ox + fx;
          const gy = 2 + fy;
          if (gx < w && gy < h) {
            cells[gy * w + gx] = ch === 'Y' ? 7 : 0; // Neon Yellow / Black
          }
        }
      }
    }
    return { width: w, height: h, stitch, cells };
  }

  // Default: Rave Hearts Cuff (32x10 Peyote)
  const w = 32;
  const h = 10;
  const stitch = stitchOverride ?? 'peyote';
  const cells = new Int16Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      cells[y * w + x] = y === 0 || y === h - 1 ? 17 : 0; // Purple trim + Black base
    }
  }
  const heartArt = [
    '.HH.HH.',
    'HHHHHHH',
    'HHHHHHH',
    '.HHHHH.',
    '..HHH..',
    '...H...',
  ];
  const heartConfigs: { ox: number; color: number }[] = [
    { ox: 1, color: 3 }, // Hot Pink
    { ox: 12, color: 13 }, // Turquoise
    { ox: 23, color: 9 }, // Neon Green
  ];
  for (const cfg of heartConfigs) {
    for (let hy = 0; hy < heartArt.length; hy++) {
      for (let hx = 0; hx < heartArt[hy].length; hx++) {
        if (heartArt[hy][hx] !== 'H') continue;
        const gx = cfg.ox + hx;
        const gy = 2 + hy;
        if (gx < w && gy < h) {
          cells[gy * w + gx] = cfg.color;
        }
      }
    }
  }
  return { width: w, height: h, stitch, cells };
}

/**
 * Samples an uploaded RGBA image directly at each staggered bead center
 * (accounting for 6x9mm bead aspect and Peyote/Multi-Stitch half-bead offsets)
 * and limits the active pony bead palette to `maxColors`.
 */
export function imageRgbaToKandiGrid(params: {
  rgba: Uint8ClampedArray;
  srcWidth: number;
  srcHeight: number;
  cols: number;
  rows: number;
  stitch: KandiStitchType;
  maxColors: number;
}): KandiGrid {
  const { rgba, srcWidth, srcHeight, cols, rows, stitch, maxColors } = params;
  if (cols <= 0 || rows <= 0 || srcWidth <= 0 || srcHeight <= 0) {
    throw new RangeError('Invalid Kandi conversion dimensions');
  }

  // Sample nearest pixel at each staggered bead center
  const sampledPaletteIdx = new Int16Array(cols * rows);
  const counts = new Int32Array(PONY_BEAD_PALETTE.length);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const normX =
        (x + 0.5 + (stitch === 'multi-stitch' && y % 2 === 1 ? 0.5 : 0)) /
        (cols + (stitch === 'multi-stitch' ? 0.5 : 0));
      const normY =
        (y + 0.5 + (stitch === 'peyote' && x % 2 === 1 ? 0.5 : 0)) /
        (rows + (stitch === 'peyote' ? 0.5 : 0));
      const sx = Math.min(srcWidth - 1, Math.max(0, Math.floor(normX * srcWidth)));
      const sy = Math.min(srcHeight - 1, Math.max(0, Math.floor(normY * srcHeight)));
      const i = (sy * srcWidth + sx) * 4;
      if (rgba[i + 3] < 128) {
        sampledPaletteIdx[y * cols + x] = -1;
        continue;
      }
      let best = 0;
      let bestD = Infinity;
      for (let p = 0; p < PONY_BEAD_PALETTE.length; p++) {
        const d = colorDistSq(rgba[i], rgba[i + 1], rgba[i + 2], PONY_BEAD_PALETTE[p].rgb);
        if (d < bestD) {
          bestD = d;
          best = p;
        }
      }
      sampledPaletteIdx[y * cols + x] = best;
      counts[best]++;
    }
  }

  // Restrict to top N pony bead colors if needed
  const limit = Math.max(2, Math.min(PONY_BEAD_PALETTE.length, Math.round(maxColors)));
  const topColors = [...counts.keys()]
    .filter((idx) => counts[idx] > 0)
    .sort((a, b) => counts[b] - counts[a])
    .slice(0, limit);
  const allowedSet = new Set(topColors);

  const cells = new Int16Array(cols * rows);
  for (let idx = 0; idx < sampledPaletteIdx.length; idx++) {
    const raw = sampledPaletteIdx[idx];
    if (raw < 0) {
      cells[idx] = -1;
    } else if (allowedSet.has(raw) || topColors.length === 0) {
      cells[idx] = raw;
    } else {
      // Re-map rare bead color to closest allowed color
      const srcColor = PONY_BEAD_PALETTE[raw].rgb;
      let best = topColors[0];
      let bestD = Infinity;
      for (const candidate of topColors) {
        const d = colorDistSq(
          srcColor.r,
          srcColor.g,
          srcColor.b,
          PONY_BEAD_PALETTE[candidate].rgb,
        );
        if (d < bestD) {
          bestD = d;
          best = candidate;
        }
      }
      cells[idx] = best;
    }
  }

  return { width: cols, height: rows, stitch, cells };
}

/**
 * Calculates real-world 9x6mm pony bead cuff sizing, cord estimate, and bead tally.
 * Standard pony beads sit 6mm wide along the string and ~7mm vertical pitch when nestled.
 */
export function summarizeKandiMaterials(grid: KandiGrid): KandiSummary {
  const counts = new Int32Array(PONY_BEAD_PALETTE.length);
  let totalBeads = 0;
  for (let i = 0; i < grid.cells.length; i++) {
    const idx = grid.cells[i];
    if (idx >= 0 && idx < counts.length) {
      counts[idx]++;
      totalBeads++;
    }
  }

  const circumferenceMm = Math.round(grid.width * 6);
  const circumferenceInches = Math.round((circumferenceMm / 25.4) * 10) / 10;
  const verticalPitchMm = grid.stitch === 'flat-ladder' ? 9 : 7.2;
  const cuffHeightMm = Math.round(grid.height * verticalPitchMm);
  const cuffHeightInches = Math.round((cuffHeightMm / 25.4) * 10) / 10;

  // Approximate 0.8mm–1mm stretch cord needed (includes ~35cm tying tail allowance)
  const cordPerBeadMm = grid.stitch === 'flat-ladder' ? 14 : 11.5;
  const estimatedCordMeters =
    Math.round(((totalBeads * cordPerBeadMm + 350) / 1000) * 10) / 10;

  const rows: KandiMaterialRow[] = [];
  for (let i = 0; i < PONY_BEAD_PALETTE.length; i++) {
    if (counts[i] === 0) continue;
    const p = PONY_BEAD_PALETTE[i];
    rows.push({
      colorIndex: i,
      code: p.code,
      name: p.name,
      hex: p.hex,
      count: counts[i],
      percent: totalBeads > 0 ? Math.round((counts[i] / totalBeads) * 1000) / 10 : 0,
    });
  }
  rows.sort((a, b) => b.count - a.count);

  return {
    totalBeads,
    circumferenceMm,
    circumferenceInches,
    cuffHeightMm,
    cuffHeightInches,
    estimatedCordMeters,
    rows,
  };
}

/** Generates row-by-row bead stringing list (bottom row = Row 1) */
export function generateKandiRowGuide(grid: KandiGrid): string[] {
  const lines: string[] = [];
  for (let rowNum = 1; rowNum <= grid.height; rowNum++) {
    const y = grid.height - rowNum;
    const runs: string[] = [];
    let current = -2;
    let runLen = 0;

    const flush = () => {
      if (runLen <= 0) return;
      const name =
        current >= 0 && PONY_BEAD_PALETTE[current]
          ? PONY_BEAD_PALETTE[current].name
          : 'Skip';
      runs.push(`${runLen} ${name}`);
    };

    for (let x = 0; x < grid.width; x++) {
      const val = grid.cells[y * grid.width + x];
      if (val === current) {
        runLen++;
      } else {
        flush();
        current = val;
        runLen = 1;
      }
    }
    flush();
    lines.push(`Row ${rowNum}: ${runs.join(', ')}`);
  }
  return lines;
}

export function buildKandiMaterialsCsv(summary: KandiSummary): string {
  const header = 'Code,Pony Bead Color,Hex,Bead Count,Share %';
  const lines = summary.rows.map(
    (r) => `${r.code},"${r.name}",${r.hex},${r.count},${r.percent}%`,
  );
  return [header, ...lines].join('\n');
}
