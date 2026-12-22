export type C2cStitchType = 'standard_dc' | 'mini_hdc';
export type C2cTermStandard = 'us' | 'uk';
export type C2cMotifId = 'blank' | 'heart' | 'mountain' | 'cat';
export type C2cPhase = 'INC' | 'HOLD' | 'DEC';
export type C2cDirection = 'up_right' | 'down_left';

export type C2cColor = {
  id: string;
  code: string;
  hex: string;
  name: string;
};

export const C2C_DEFAULT_PALETTE: readonly C2cColor[] = [
  { id: 'cream', code: 'MC', hex: '#f4efe6', name: 'Warm Cream' },
  { id: 'charcoal', code: 'C1', hex: '#2f3237', name: 'Charcoal' },
  { id: 'terracotta', code: 'C2', hex: '#c85a44', name: 'Terracotta' },
  { id: 'mustard', code: 'C3', hex: '#dca03e', name: 'Mustard Gold' },
  { id: 'sage', code: 'C4', hex: '#5f8d7b', name: 'Sage Green' },
  { id: 'navy', code: 'C5', hex: '#2a4166', name: 'Denim Navy' },
  { id: 'blush', code: 'C6', hex: '#e39695', name: 'Dusty Rose' },
  { id: 'sky', code: 'C7', hex: '#6c9cc4', name: 'Sky Blue' },
  { id: 'plum', code: 'C8', hex: '#7a3e58', name: 'Plum Berry' },
  { id: 'espresso', code: 'C9', hex: '#5c4033', name: 'Espresso' },
];

export type C2cPreset = {
  id: string;
  width: number;
  height: number;
};

export const C2C_GRID_PRESETS: readonly C2cPreset[] = [
  { id: 'coaster', width: 12, height: 12 },
  { id: 'square', width: 16, height: 16 },
  { id: 'pillow', width: 24, height: 24 },
  { id: 'lapghan', width: 32, height: 24 },
  { id: 'afghan', width: 40, height: 40 },
];

export const C2C_STITCH_SPECS: Record<
  C2cStitchType,
  {
    tileCm: number;
    yardsPerTile: number;
    usAbbrev: string;
    ukAbbrev: string;
  }
> = {
  standard_dc: {
    tileCm: 1.8,
    yardsPerTile: 1.65,
    usAbbrev: 'ch 3, 3 dc',
    ukAbbrev: 'ch 3, 3 tr',
  },
  mini_hdc: {
    tileCm: 1.3,
    yardsPerTile: 1.1,
    usAbbrev: 'ch 2, 2 hdc',
    ukAbbrev: 'ch 2, 2 htr',
  },
};

export type C2cTileRun = {
  colorIndex: number;
  count: number;
};

export type C2cDiagonalCoord = {
  x: number;
  y: number;
};

export type C2cDiagonalRow = {
  rowNumber: number; // 1-based, 1 .. width + height - 1
  direction: C2cDirection; // odd rows: up_right (↗), even rows: down_left (↙)
  phase: C2cPhase;
  tileCount: number;
  coords: C2cDiagonalCoord[];
  runs: C2cTileRun[];
};

export type C2cColorSummary = {
  colorIndex: number;
  color: C2cColor;
  tileCount: number;
  sharePercent: number;
  estimatedYards: number;
  estimatedMeters: number;
  estimatedSkeins: number;
};

export function clampC2cDimension(value: number, fallback = 20): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(6, Math.min(60, Math.round(value)));
}

export function clampC2cMaxColors(value: number, fallback = 4): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(2, Math.min(10, Math.round(value)));
}

export function clampTileSizeCm(value: number, fallback = 1.8): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(0.8, Math.min(4.0, Math.round(value * 10) / 10));
}

export function createBlankC2cGrid(width: number, height: number, fillIndex = 0): Uint8Array {
  return new Uint8Array(width * height).fill(fillIndex);
}

export function buildC2cStarterMotif(
  motif: C2cMotifId,
  width: number,
  height: number,
): Uint8Array {
  const grid = createBlankC2cGrid(width, height, 0);
  if (motif === 'blank') return grid;

  const setCell = (x: number, y: number, colorIdx: number) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    grid[y * width + x] = colorIdx;
  };

  if (motif === 'heart') {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const nx = (x - (width - 1) / 2) / (width * 0.36);
        const ny = ((height - 1) / 2 - y) / (height * 0.36) + 0.12;
        const eq = Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * Math.pow(ny, 3);
        if (eq <= 0.08) {
          setCell(x, y, eq > -0.2 ? 1 : 2);
        }
      }
    }
    return grid;
  }

  if (motif === 'mountain') {
    const sunCx = Math.round(width * 0.72);
    const sunCy = Math.round(height * 0.28);
    const sunR = Math.max(2, Math.round(Math.min(width, height) * 0.14));
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const dx = x - sunCx;
        const dy = y - sunCy;
        if (dx * dx + dy * dy <= sunR * sunR) {
          setCell(x, y, 3); // mustard sun
        }
        const leftPeak = height * 0.36 + Math.abs(x - width * 0.34) * (height / width) * 0.95;
        const rightPeak = height * 0.44 + Math.abs(x - width * 0.72) * (height / width) * 0.9;
        if (y >= Math.floor(height * 0.8)) {
          setCell(x, y, 4); // sage foreground
        } else if (y >= leftPeak) {
          setCell(x, y, 5); // navy mountain
        } else if (y >= rightPeak) {
          setCell(x, y, 1); // charcoal ridge
        }
      }
    }
    return grid;
  }

  // 'cat' silhouette motif
  const cx = (width - 1) / 2;
  const cy = height * 0.56;
  const rx = width * 0.28;
  const ry = height * 0.26;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) {
        setCell(x, y, 1);
      }
      // Left & right ears
      const earTop = Math.floor(height * 0.16);
      const earBase = Math.floor(height * 0.38);
      if (y >= earTop && y <= earBase) {
        const progress = (y - earTop) / Math.max(1, earBase - earTop);
        const halfSpan = progress * width * 0.11;
        if (Math.abs(x - width * 0.33) <= halfSpan || Math.abs(x - width * 0.67) <= halfSpan) {
          setCell(x, y, 1);
        }
      }
    }
  }
  // Eyes & nose
  const eyeY = Math.round(height * 0.52);
  setCell(Math.round(width * 0.4), eyeY, 3);
  setCell(Math.round(width * 0.6), eyeY, 3);
  setCell(Math.round(cx), Math.round(height * 0.6), 6);
  return grid;
}

/**
 * Generates diagonal C2C rows starting at the bottom-right corner (width - 1, height - 1).
 * Row 1 (odd): ↗ (up-right), Row 2 (even): ↙ (down-left), alternating up to Row W + H - 1.
 * For any diagonal d = 0 .. (W + H - 2), cells satisfy (W - 1 - x) + (H - 1 - y) === d.
 */
export function generateC2cDiagonalRows(
  grid: Uint8Array,
  width: number,
  height: number,
): C2cDiagonalRow[] {
  const totalRows = width + height - 1;
  const minDim = Math.min(width, height);
  const maxDim = Math.max(width, height);
  const rows: C2cDiagonalRow[] = [];

  for (let d = 0; d < totalRows; d++) {
    const rowNumber = d + 1;
    const direction: C2cDirection = rowNumber % 2 === 1 ? 'up_right' : 'down_left';
    const phase: C2cPhase =
      rowNumber < minDim ? 'INC' : rowNumber <= maxDim ? 'HOLD' : 'DEC';

    // x ranges so that y = H - 1 - (d - (W - 1 - x)) is in [0, H - 1]
    const minX = Math.max(0, width - 1 - d);
    const maxX = Math.min(width - 1, width + height - 2 - d);

    const coords: C2cDiagonalCoord[] = [];
    if (direction === 'up_right') {
      // Bottom-left-most of this diagonal toward top-right-most: x increases, y decreases
      for (let x = minX; x <= maxX; x++) {
        const y = height - 1 - (d - (width - 1 - x));
        coords.push({ x, y });
      }
    } else {
      // Top-right-most toward bottom-left-most: x decreases, y increases
      for (let x = maxX; x >= minX; x--) {
        const y = height - 1 - (d - (width - 1 - x));
        coords.push({ x, y });
      }
    }

    const runs: C2cTileRun[] = [];
    for (const { x, y } of coords) {
      const colorIndex = grid[y * width + x] ?? 0;
      const last = runs[runs.length - 1];
      if (last && last.colorIndex === colorIndex) {
        last.count += 1;
      } else {
        runs.push({ colorIndex, count: 1 });
      }
    }

    rows.push({
      rowNumber,
      direction,
      phase,
      tileCount: coords.length,
      coords,
      runs,
    });
  }

  return rows;
}

export function formatC2cRowWritten(
  row: C2cDiagonalRow,
  palette: readonly C2cColor[],
  options: {
    termStandard: C2cTermStandard;
    stitchType: C2cStitchType;
    incLabel: string;
    holdLabel: string;
    decLabel: string;
  },
): string {
  const arrow = row.direction === 'up_right' ? '↗' : '↙';
  const phaseLabel =
    row.phase === 'INC'
      ? options.incLabel
      : row.phase === 'HOLD'
        ? options.holdLabel
        : options.decLabel;
  const runText = row.runs
    .map((r) => `${r.count}× ${palette[r.colorIndex]?.code ?? `C${r.colorIndex}`}`)
    .join(', ');
  return `Row ${row.rowNumber} [${phaseLabel}] (${arrow}, ${row.tileCount}): ${runText}`;
}

export function summarizeC2cYarn(
  grid: Uint8Array,
  palette: readonly C2cColor[],
  stitchType: C2cStitchType,
  yardsPerSkein = 170,
): C2cColorSummary[] {
  const counts = new Map<number, number>();
  for (let i = 0; i < grid.length; i++) {
    const idx = grid[i];
    counts.set(idx, (counts.get(idx) ?? 0) + 1);
  }
  const total = Math.max(1, grid.length);
  const spec = C2C_STITCH_SPECS[stitchType];
  const entries: C2cColorSummary[] = [];

  for (const [colorIndex, tileCount] of counts.entries()) {
    const color = palette[colorIndex];
    if (!color || tileCount <= 0) continue;
    const estimatedYards = Math.round(tileCount * spec.yardsPerTile * 10) / 10;
    const estimatedMeters = Math.round(estimatedYards * 0.9144 * 10) / 10;
    const estimatedSkeins = Math.max(1, Math.ceil(estimatedYards / Math.max(20, yardsPerSkein)));
    entries.push({
      colorIndex,
      color,
      tileCount,
      sharePercent: Math.round((tileCount / total) * 1000) / 10,
      estimatedYards,
      estimatedMeters,
      estimatedSkeins,
    });
  }

  return entries.sort((a, b) => b.tileCount - a.tileCount);
}

export function countC2cColorChanges(rows: readonly C2cDiagonalRow[]): number {
  let changes = 0;
  for (const row of rows) {
    if (row.runs.length > 1) {
      changes += row.runs.length - 1;
    }
  }
  return changes;
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function colorDistSq(a: [number, number, number], b: [number, number, number]): number {
  const dr = a[0] - b[0];
  const dg = a[1] - b[1];
  const db = a[2] - b[2];
  return dr * dr * 0.299 + dg * dg * 0.587 + db * db * 0.114;
}

export function quantizeImageToC2cGrid(
  rgba: Uint8ClampedArray,
  srcWidth: number,
  srcHeight: number,
  targetWidth: number,
  targetHeight: number,
  maxColors: number,
  options: { fitContain: boolean; dither: boolean },
): { grid: Uint8Array; palette: C2cColor[] } {
  // 1. Resample source RGBA to targetWidth x targetHeight
  const sampled = new Float32Array(targetWidth * targetHeight * 3);
  const bgRgb: [number, number, number] = [244, 239, 230];

  if (options.fitContain) {
    for (let i = 0; i < targetWidth * targetHeight; i++) {
      sampled[i * 3] = bgRgb[0];
      sampled[i * 3 + 1] = bgRgb[1];
      sampled[i * 3 + 2] = bgRgb[2];
    }
    const scale = Math.min(targetWidth / srcWidth, targetHeight / srcHeight);
    const dw = Math.max(1, Math.round(srcWidth * scale));
    const dh = Math.max(1, Math.round(srcHeight * scale));
    const ox = Math.floor((targetWidth - dw) / 2);
    const oy = Math.floor((targetHeight - dh) / 2);
    for (let y = 0; y < dh; y++) {
      for (let x = 0; x < dw; x++) {
        const sx = Math.min(srcWidth - 1, Math.floor(((x + 0.5) * srcWidth) / dw));
        const sy = Math.min(srcHeight - 1, Math.floor(((y + 0.5) * srcHeight) / dh));
        const si = (sy * srcWidth + sx) * 4;
        const alpha = rgba[si + 3] / 255;
        const di = ((y + oy) * targetWidth + (x + ox)) * 3;
        sampled[di] = rgba[si] * alpha + bgRgb[0] * (1 - alpha);
        sampled[di + 1] = rgba[si + 1] * alpha + bgRgb[1] * (1 - alpha);
        sampled[di + 2] = rgba[si + 2] * alpha + bgRgb[2] * (1 - alpha);
      }
    }
  } else {
    const scale = Math.max(targetWidth / srcWidth, targetHeight / srcHeight);
    const dw = Math.max(1, Math.round(srcWidth * scale));
    const dh = Math.max(1, Math.round(srcHeight * scale));
    const ox = Math.floor((dw - targetWidth) / 2);
    const oy = Math.floor((dh - targetHeight) / 2);
    for (let y = 0; y < targetHeight; y++) {
      for (let x = 0; x < targetWidth; x++) {
        const sx = Math.min(srcWidth - 1, Math.floor(((x + ox + 0.5) * srcWidth) / dw));
        const sy = Math.min(srcHeight - 1, Math.floor(((y + oy + 0.5) * srcHeight) / dh));
        const si = (sy * srcWidth + sx) * 4;
        const alpha = rgba[si + 3] / 255;
        const di = (y * targetWidth + x) * 3;
        sampled[di] = rgba[si] * alpha + bgRgb[0] * (1 - alpha);
        sampled[di + 1] = rgba[si + 1] * alpha + bgRgb[1] * (1 - alpha);
        sampled[di + 2] = rgba[si + 2] * alpha + bgRgb[2] * (1 - alpha);
      }
    }
  }

  // 2. Bucket-based dominant color extraction (quantized 5-bit per channel)
  const buckets = new Map<number, { r: number; g: number; b: number; count: number }>();
  const totalPixels = targetWidth * targetHeight;
  for (let i = 0; i < totalPixels; i++) {
    const r = sampled[i * 3];
    const g = sampled[i * 3 + 1];
    const b = sampled[i * 3 + 2];
    const key = ((Math.round(r) >> 3) << 10) | ((Math.round(g) >> 3) << 5) | (Math.round(b) >> 3);
    const existing = buckets.get(key);
    if (existing) {
      existing.r += r;
      existing.g += g;
      existing.b += b;
      existing.count += 1;
    } else {
      buckets.set(key, { r, g, b, count: 1 });
    }
  }

  const sortedBuckets = [...buckets.values()]
    .map((b) => ({
      rgb: [b.r / b.count, b.g / b.count, b.b / b.count] as [number, number, number],
      count: b.count,
    }))
    .sort((a, b) => b.count - a.count);

  const chosen: [number, number, number][] = [];
  for (const candidate of sortedBuckets) {
    if (chosen.length >= maxColors) break;
    const tooClose = chosen.some((c) => colorDistSq(c, candidate.rgb) < 900);
    if (!tooClose) {
      chosen.push(candidate.rgb);
    }
  }
  for (const candidate of sortedBuckets) {
    if (chosen.length >= maxColors) break;
    if (!chosen.includes(candidate.rgb)) {
      chosen.push(candidate.rgb);
    }
  }
  if (chosen.length === 0) {
    chosen.push(bgRgb);
  }

  const palette: C2cColor[] = chosen.map((rgb, idx) => ({
    id: `c${idx}`,
    code: idx === 0 ? 'MC' : `C${idx}`,
    hex: rgbToHex(rgb[0], rgb[1], rgb[2]),
    name: idx === 0 ? 'Main Color' : `Color ${idx}`,
  }));

  const paletteRgb = palette.map((c) => hexToRgb(c.hex));
  const grid = new Uint8Array(totalPixels);

  for (let y = 0; y < targetHeight; y++) {
    for (let x = 0; x < targetWidth; x++) {
      const idx = y * targetWidth + x;
      const cur: [number, number, number] = [
        sampled[idx * 3],
        sampled[idx * 3 + 1],
        sampled[idx * 3 + 2],
      ];
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let p = 0; p < paletteRgb.length; p++) {
        const dist = colorDistSq(cur, paletteRgb[p]);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = p;
        }
      }
      grid[idx] = bestIdx;

      if (options.dither) {
        const chosenRgb = paletteRgb[bestIdx];
        const er = cur[0] - chosenRgb[0];
        const eg = cur[1] - chosenRgb[1];
        const eb = cur[2] - chosenRgb[2];
        const distribute = (nx: number, ny: number, factor: number) => {
          if (nx < 0 || nx >= targetWidth || ny >= targetHeight) return;
          const ni = (ny * targetWidth + nx) * 3;
          sampled[ni] += er * factor;
          sampled[ni + 1] += eg * factor;
          sampled[ni + 2] += eb * factor;
        };
        distribute(x + 1, y, 7 / 16);
        distribute(x - 1, y + 1, 3 / 16);
        distribute(x, y + 1, 5 / 16);
        distribute(x + 1, y + 1, 1 / 16);
      }
    }
  }

  return { grid, palette };
}

function escapeCsvCell(value: string | number): string {
  const s = String(value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function buildC2cCsv(params: {
  width: number;
  height: number;
  stitchType: C2cStitchType;
  tileSizeCm: number;
  termStandard: C2cTermStandard;
  palette: readonly C2cColor[];
  summary: readonly C2cColorSummary[];
  rows: readonly C2cDiagonalRow[];
}): string {
  const lines: string[] = [
    'Section,Key,Value',
    `Spec,Grid,${params.width}x${params.height}`,
    `Spec,Total_Tiles,${params.width * params.height}`,
    `Spec,Total_Diagonal_Rows,${params.rows.length}`,
    `Spec,Stitch_Type,${params.stitchType}`,
    `Spec,Tile_Size_cm,${params.tileSizeCm}`,
    `Spec,Finished_Width_cm,${(params.width * params.tileSizeCm).toFixed(1)}`,
    `Spec,Finished_Height_cm,${(params.height * params.tileSizeCm).toFixed(1)}`,
    '',
    'Yarn_Summary,Code,Color,Hex,Tiles,Share%,Est_Yards,Est_Meters,Skeins_170yd',
  ];

  for (const s of params.summary) {
    lines.push(
      [
        'Yarn_Summary',
        s.color.code,
        escapeCsvCell(s.color.name),
        s.color.hex,
        s.tileCount,
        s.sharePercent,
        s.estimatedYards,
        s.estimatedMeters,
        s.estimatedSkeins,
      ].join(','),
    );
  }

  lines.push('', 'Diagonal_Row,Direction,Phase,Tiles,Written_Runs');
  for (const r of params.rows) {
    const dir = r.direction === 'up_right' ? 'UP-RIGHT (RS)' : 'DOWN-LEFT (WS)';
    const runStr = r.runs
      .map((run) => `${run.count}x ${params.palette[run.colorIndex]?.code ?? `C${run.colorIndex}`}`)
      .join(' | ');
    lines.push(
      [r.rowNumber, dir, r.phase, r.tileCount, escapeCsvCell(runStr)].join(','),
    );
  }

  return lines.join('\n');
}
