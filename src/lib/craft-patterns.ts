import type { RGB } from '@/lib/palettes';

export type CraftColor = {
  code: string;
  name: string;
  rgb: RGB;
  hex: string;
};

export type MaterialRow = {
  colorIndex: number;
  code: string;
  name: string;
  hex: string;
  count: number;
  percent: number;
  estimatedMeters?: number;
};

export type PatternGrid = {
  width: number;
  height: number;
  /** Index into palette, or -1 for transparent/empty peg */
  cells: Int16Array;
  palette: CraftColor[];
};

export function rgbToHex({ r, g, b }: RGB): string {
  return (
    '#' +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
      .join('')
  );
}

function makeColor(code: string, name: string, r: number, g: number, b: number): CraftColor {
  return { code, name, rgb: { r, g, b }, hex: rgbToHex({ r, g, b }) };
}

/** Curated 32-color standard fuse bead (Perler-compatible) palette */
export const PERLER_BEAD_PALETTE: CraftColor[] = [
  makeColor('P01', 'White', 244, 245, 242),
  makeColor('P02', 'Cream', 239, 229, 198),
  makeColor('P03', 'Yellow', 245, 212, 41),
  makeColor('P57', 'Cheddar', 242, 165, 34),
  makeColor('P04', 'Orange', 237, 108, 35),
  makeColor('P05', 'Red', 199, 36, 43),
  makeColor('P88', 'Raspberry', 168, 34, 92),
  makeColor('P06', 'Bubblegum', 236, 114, 156),
  makeColor('P83', 'Pink', 243, 162, 190),
  makeColor('P38', 'Magenta', 214, 52, 128),
  makeColor('P07', 'Purple', 107, 56, 146),
  makeColor('P54', 'Pastel Lavender', 158, 134, 196),
  makeColor('P08', 'Dark Blue', 32, 57, 122),
  makeColor('P09', 'Light Blue', 62, 141, 209),
  makeColor('P52', 'Pastel Blue', 112, 178, 222),
  makeColor('P62', 'Turquoise', 20, 152, 178),
  makeColor('P59', 'Teal', 22, 116, 124),
  makeColor('P93', 'Blueberry Creme', 142, 169, 218),
  makeColor('P10', 'Dark Green', 30, 110, 62),
  makeColor('P61', 'Kiwi Lime', 118, 189, 54),
  makeColor('P53', 'Pastel Green', 132, 206, 149),
  makeColor('P80', 'Parrot Green', 20, 137, 112),
  makeColor('P12', 'Brown', 92, 56, 38),
  makeColor('P21', 'Light Brown', 146, 94, 58),
  makeColor('P35', 'Tan', 194, 154, 112),
  makeColor('P98', 'Sand', 218, 194, 154),
  makeColor('P90', 'Butterscotch', 217, 146, 72),
  makeColor('P20', 'Rust', 148, 56, 40),
  makeColor('P33', 'Peach', 242, 191, 164),
  makeColor('P17', 'Grey', 140, 145, 150),
  makeColor('P92', 'Dark Grey', 78, 82, 88),
  makeColor('P18', 'Black', 24, 25, 29),
];

function colorDistanceSq(a: RGB, b: RGB): number {
  const rMean = (a.r + b.r) / 2;
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return (2 + rMean / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rMean) / 256) * db * db;
}

function nearestIndex(rgb: RGB, palette: CraftColor[]): number {
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < palette.length; i++) {
    const d = colorDistanceSq(rgb, palette[i].rgb);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = i;
    }
  }
  return bestIdx;
}

/** Deterministic median-cut style k-means palette extraction for yarn colors */
export function extractDominantColors(
  rgba: Uint8ClampedArray,
  maxColors: number,
  alphaThreshold = 128,
): CraftColor[] {
  const clampedMax = Math.max(2, Math.min(16, Math.round(maxColors)));
  const pixels: RGB[] = [];
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] >= alphaThreshold) {
      pixels.push({ r: rgba[i], g: rgba[i + 1], b: rgba[i + 2] });
    }
  }
  if (pixels.length === 0) {
    return [
      makeColor('A', 'Yarn A', 244, 245, 242),
      makeColor('B', 'Yarn B', 24, 25, 29),
    ];
  }

  // Deterministic k-means++ style farthest-point initialization
  const centroids: RGB[] = [{ ...pixels[0] }];
  while (centroids.length < clampedMax) {
    let farthestIdx = -1;
    let farthestDist = -1;
    for (let i = 0; i < pixels.length; i++) {
      let minDist = Infinity;
      for (const c of centroids) {
        const d = colorDistanceSq(pixels[i], c);
        if (d < minDist) minDist = d;
      }
      if (minDist > farthestDist) {
        farthestDist = minDist;
        farthestIdx = i;
      }
    }
    if (farthestIdx === -1 || farthestDist === 0) break;
    centroids.push({ ...pixels[farthestIdx] });
  }

  // 8 iterations of Lloyd's k-means
  const sums = centroids.map(() => ({ r: 0, g: 0, b: 0, n: 0 }));
  for (let iter = 0; iter < 8; iter++) {
    for (const s of sums) {
      s.r = 0;
      s.g = 0;
      s.b = 0;
      s.n = 0;
    }
    for (const p of pixels) {
      let best = 0;
      let bestDist = Infinity;
      for (let k = 0; k < centroids.length; k++) {
        const d = colorDistanceSq(p, centroids[k]);
        if (d < bestDist) {
          bestDist = d;
          best = k;
        }
      }
      sums[best].r += p.r;
      sums[best].g += p.g;
      sums[best].b += p.b;
      sums[best].n += 1;
    }
    for (let k = 0; k < centroids.length; k++) {
      if (sums[k].n > 0) {
        centroids[k] = {
          r: Math.round(sums[k].r / sums[k].n),
          g: Math.round(sums[k].g / sums[k].n),
          b: Math.round(sums[k].b / sums[k].n),
        };
      }
    }
  }

  // Sort by frequency descending so Yarn A is the background/main color
  const ranked = centroids
    .map((rgb, idx) => ({ rgb, count: sums[idx].n }))
    .filter((entry) => entry.count > 0)
    .sort((a, b) => b.count - a.count);

  return ranked.map((entry, idx) => {
    const letter = String.fromCharCode(65 + idx);
    return makeColor(letter, `Yarn ${letter}`, entry.rgb.r, entry.rgb.g, entry.rgb.b);
  });
}

export function mapRgbaToPatternGrid(params: {
  rgba: Uint8ClampedArray;
  width: number;
  height: number;
  palette: CraftColor[];
  maxColors?: number;
  dither: boolean;
  allowTransparent: boolean;
}): PatternGrid {
  const { rgba, width, height, dither, allowTransparent } = params;
  if (width <= 0 || height <= 0) {
    throw new RangeError(`Invalid grid dimensions: ${width}x${height}`);
  }
  if (rgba.length !== width * height * 4) {
    throw new RangeError(`RGBA length ${rgba.length} does not match ${width}x${height}`);
  }

  // If maxColors is smaller than the full palette (e.g. limiting Perler colors to 10), pick top N nearest first
  let activePalette = params.palette;
  if (params.maxColors && params.maxColors < activePalette.length) {
    const counts = new Int32Array(activePalette.length);
    for (let i = 0; i < width * height; i++) {
      const a = rgba[i * 4 + 3];
      if (allowTransparent && a < 128) continue;
      const idx = nearestIndex(
        { r: rgba[i * 4], g: rgba[i * 4 + 1], b: rgba[i * 4 + 2] },
        activePalette,
      );
      counts[idx]++;
    }
    const topIndices = [...counts.keys()]
      .filter((idx) => counts[idx] > 0)
      .sort((a, b) => counts[b] - counts[a])
      .slice(0, Math.max(2, params.maxColors));
    if (topIndices.length >= 2) {
      activePalette = topIndices.map((idx) => activePalette[idx]);
    }
  }

  const work = new Float32Array(width * height * 3);
  for (let i = 0; i < width * height; i++) {
    work[i * 3] = rgba[i * 4];
    work[i * 3 + 1] = rgba[i * 4 + 1];
    work[i * 3 + 2] = rgba[i * 4 + 2];
  }

  const cells = new Int16Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      if (allowTransparent && rgba[idx * 4 + 3] < 128) {
        cells[idx] = -1;
        continue;
      }
      const r = Math.max(0, Math.min(255, work[idx * 3]));
      const g = Math.max(0, Math.min(255, work[idx * 3 + 1]));
      const b = Math.max(0, Math.min(255, work[idx * 3 + 2]));
      const best = nearestIndex({ r, g, b }, activePalette);
      cells[idx] = best;

      if (dither) {
        const chosen = activePalette[best].rgb;
        const er = r - chosen.r;
        const eg = g - chosen.g;
        const eb = b - chosen.b;
        const spread = (nx: number, ny: number, factor: number) => {
          if (nx < 0 || nx >= width || ny < 0 || ny >= height) return;
          const nIdx = ny * width + nx;
          if (allowTransparent && rgba[nIdx * 4 + 3] < 128) return;
          work[nIdx * 3] += er * factor;
          work[nIdx * 3 + 1] += eg * factor;
          work[nIdx * 3 + 2] += eb * factor;
        };
        spread(x + 1, y, 7 / 16);
        spread(x - 1, y + 1, 3 / 16);
        spread(x, y + 1, 5 / 16);
        spread(x + 1, y + 1, 1 / 16);
      }
    }
  }

  return { width, height, cells, palette: activePalette };
}

/**
 * Generates authentic bottom-up tapestry crochet written row instructions.
 * Odd rows (Row 1, 3, ...) are read Right Side (right-to-left ←).
 * Even rows (Row 2, 4, ...) are read Wrong Side (left-to-right →).
 */
export function generateCrochetRowInstructions(grid: PatternGrid): string[] {
  const rows: string[] = [];
  for (let rowNum = 1; rowNum <= grid.height; rowNum++) {
    const y = grid.height - rowNum;
    const isRS = rowNum % 2 === 1;
    const runs: string[] = [];
    let current = -2;
    let runLen = 0;

    const pushRun = () => {
      if (runLen <= 0) return;
      const code = current >= 0 && grid.palette[current] ? grid.palette[current].code : 'Skip';
      runs.push(`${runLen}${code}`);
    };

    for (let step = 0; step < grid.width; step++) {
      const x = isRS ? grid.width - 1 - step : step;
      const val = grid.cells[y * grid.width + x];
      if (val === current) {
        runLen++;
      } else {
        pushRun();
        current = val;
        runLen = 1;
      }
    }
    pushRun();
    rows.push(`Row ${rowNum} (${isRS ? 'RS ←' : 'WS →'}): ${runs.join(', ')}`);
  }
  return rows;
}

export function summarizeMaterials(
  grid: PatternGrid,
  mode: 'crochet' | 'perler',
): { rows: MaterialRow[]; totalFilled: number } {
  const counts = new Int32Array(grid.palette.length);
  let totalFilled = 0;
  for (let i = 0; i < grid.cells.length; i++) {
    const c = grid.cells[i];
    if (c >= 0 && c < counts.length) {
      counts[c]++;
      totalFilled++;
    }
  }

  const rows: MaterialRow[] = [];
  for (let i = 0; i < grid.palette.length; i++) {
    if (counts[i] === 0) continue;
    const p = grid.palette[i];
    const percent = totalFilled > 0 ? Math.round((counts[i] / totalFilled) * 1000) / 10 : 0;
    // Rough worsted-weight single crochet estimate: ~0.038 m per stitch
    const estimatedMeters =
      mode === 'crochet' ? Math.max(0.5, Math.round(counts[i] * 0.038 * 10) / 10) : undefined;
    rows.push({
      colorIndex: i,
      code: p.code,
      name: p.name,
      hex: p.hex,
      count: counts[i],
      percent,
      estimatedMeters,
    });
  }
  rows.sort((a, b) => b.count - a.count);
  return { rows, totalFilled };
}

export function buildMaterialsCsv(rows: MaterialRow[], mode: 'crochet' | 'perler'): string {
  const header =
    mode === 'crochet'
      ? 'Code,Color Name,Hex,Stitches,Share %,Est. Yarn (m)'
      : 'Code,Bead Name,Hex,Bead Count,Share %';
  const lines = rows.map((r) =>
    mode === 'crochet'
      ? `${r.code},"${r.name}",${r.hex},${r.count},${r.percent}%,${r.estimatedMeters ?? ''}`
      : `${r.code},"${r.name}",${r.hex},${r.count},${r.percent}%`,
  );
  return [header, ...lines].join('\n');
}
