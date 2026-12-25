export type MosaicMotifId = 'blank' | 'diamond' | 'chevron' | 'heart';
export type MosaicTermStandard = 'us' | 'uk';
export type MosaicYarnWeight = 'dk' | 'worsted' | 'bulky';

export type MosaicColorPreset = {
  id: string;
  colorAName: string;
  colorAHex: string;
  colorBName: string;
  colorBHex: string;
};

export const MOSAIC_PALETTE_PRESETS: readonly MosaicColorPreset[] = [
  {
    id: 'classic',
    colorAName: 'Warm Cream',
    colorAHex: '#f4efe6',
    colorBName: 'Charcoal',
    colorBHex: '#2f3237',
  },
  {
    id: 'terracotta',
    colorAName: 'Oatmeal',
    colorAHex: '#efe5d8',
    colorBName: 'Terracotta',
    colorBHex: '#c85a44',
  },
  {
    id: 'navy',
    colorAName: 'Mustard Gold',
    colorAHex: '#e0a943',
    colorBName: 'Denim Navy',
    colorBHex: '#263c5e',
  },
  {
    id: 'sage',
    colorAName: 'Ivory',
    colorAHex: '#f7f5ef',
    colorBName: 'Sage Green',
    colorBHex: '#4f7c6b',
  },
  {
    id: 'plum',
    colorAName: 'Linen',
    colorAHex: '#f2ebe3',
    colorBName: 'Plum Berry',
    colorBHex: '#733753',
  },
];

export type MosaicGridPreset = {
  id: 'coaster' | 'cushion' | 'runner' | 'throw';
  width: number;
  height: number;
};

export const MOSAIC_GRID_PRESETS: readonly MosaicGridPreset[] = [
  { id: 'coaster', width: 16, height: 16 },
  { id: 'cushion', width: 24, height: 24 },
  { id: 'runner', width: 32, height: 24 },
  { id: 'throw', width: 40, height: 40 },
];

export const MOSAIC_GAUGE_SPECS: Record<
  MosaicYarnWeight,
  {
    stitchCm: number;
    rowCm: number;
    yardsPerBlo: number;
    yardsPerFlo: number;
  }
> = {
  dk: {
    stitchCm: 0.55,
    rowCm: 0.58,
    yardsPerBlo: 0.42,
    yardsPerFlo: 0.72,
  },
  worsted: {
    stitchCm: 0.72,
    rowCm: 0.75,
    yardsPerBlo: 0.58,
    yardsPerFlo: 0.98,
  },
  bulky: {
    stitchCm: 0.95,
    rowCm: 1.0,
    yardsPerBlo: 0.78,
    yardsPerFlo: 1.32,
  },
};

export type MosaicStitchKind = 'blo' | 'flo';

export type MosaicRowRun = {
  kind: MosaicStitchKind;
  count: number;
};

export type MosaicRow = {
  rowNumber: number; // 1-based from bottom (y = height - 1) to top (y = 0)
  colorIndex: 0 | 1; // 0 = Color A (odd rows), 1 = Color B (even rows)
  runs: MosaicRowRun[];
  bloCount: number;
  floCount: number;
};

export type MosaicYarnSummary = {
  colorIndex: 0 | 1;
  bloCount: number;
  floCount: number;
  borderCount: number;
  totalStitches: number;
  estimatedYards: number;
  estimatedMeters: number;
  estimatedSkeins: number;
};

export function clampMosaicWidth(value: number, fallback = 24): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(8, Math.min(60, Math.round(value)));
}

export function clampMosaicHeight(value: number, fallback = 24): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(8, Math.min(60, Math.round(value)));
}

export function getMosaicRowColor(rowNumber: number): 0 | 1 {
  return rowNumber % 2 === 1 ? 0 : 1;
}

export function createBlankMosaicXGrid(width: number, height: number): Uint8Array {
  return new Uint8Array(width * height);
}

/**
 * Resolves the finished visual color (0 = Color A, 1 = Color B) for every cell
 * in an Overlay Mosaic Crochet chart.
 *
 * Row numbering is 1-based from bottom (y = height - 1) to top (y = 0).
 * Odd rows use Color A (0); even rows use Color B (1).
 * A `flo dc` (`hasX === 1`) on Row r (r >= 3) drops down in front of Row r - 1,
 * so both (x, r) and (x, r - 1) visually display Row r's color.
 */
export function resolveMosaicVisualGrid(
  hasX: Uint8Array,
  width: number,
  height: number,
): Uint8Array {
  const visual = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    const rowNumber = height - y;
    const rowColor = getMosaicRowColor(rowNumber);
    for (let x = 0; x < width; x++) {
      visual[y * width + x] = rowColor;
    }
  }

  for (let y = 0; y < height; y++) {
    const rowNumber = height - y;
    if (rowNumber < 3) continue;
    const rowColor = getMosaicRowColor(rowNumber);
    for (let x = 0; x < width; x++) {
      if (hasX[y * width + x] === 1) {
        visual[y * width + x] = rowColor;
        if (y + 1 < height) {
          visual[(y + 1) * width + x] = rowColor;
        }
      }
    }
  }
  return visual;
}

/**
 * Converts a 2-color target pixel grid (0 = Color A, 1 = Color B) into a valid
 * Overlay Mosaic `hasX` grid (`flo dc` placements on rows >= 3).
 *
 * Processes top-down per column: whenever a cell's target color differs from its
 * row's native color, we place an `X` on the row directly above it (if that row's
 * native color matches the target and `rowNumber >= 3`) without creating adjacent
 * vertical X collisions.
 */
export function convertTargetToMosaicX(
  targetGrid: Uint8Array,
  width: number,
  height: number,
): Uint8Array {
  const hasX = new Uint8Array(width * height);

  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height - 1; y++) {
      const upperRowNum = height - y;
      if (upperRowNum < 3) continue;
      const upperRowColor = getMosaicRowColor(upperRowNum);
      const lowerY = y + 1;
      const lowerTarget = targetGrid[lowerY * width + x] ?? 0;

      // If the lower row's target matches the upper row's color (meaning it needs
      // to be covered by a drop-down flo dc from upperRowNum), place an X at y.
      if (lowerTarget === upperRowColor) {
        const alreadyCoveredByAbove = y > 0 && hasX[(y - 1) * width + x] === 1;
        if (!alreadyCoveredByAbove) {
          hasX[y * width + x] = 1;
        }
      }
    }
  }

  return hasX;
}

export function buildMosaicStarterMotif(
  motif: MosaicMotifId,
  width: number,
  height: number,
): Uint8Array {
  if (motif === 'blank') {
    return createBlankMosaicXGrid(width, height);
  }

  const target = new Uint8Array(width * height);
  const setCell = (x: number, y: number, val: 0 | 1) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    target[y * width + x] = val;
  };

  if (motif === 'diamond') {
    const period = 8;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const dx = Math.abs((x % period) - period / 2 + 0.5);
        const dy = Math.abs((y % period) - period / 2 + 0.5);
        const dist = dx + dy;
        setCell(x, y, dist <= 3.2 && dist >= 1.4 ? 1 : 0);
      }
    }
  } else if (motif === 'chevron') {
    const periodX = 8;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const foldX = x % periodX;
        const vOffset = foldX < periodX / 2 ? foldX : periodX - 1 - foldX;
        const band = (y + vOffset) % 6;
        setCell(x, y, band < 3 ? 1 : 0);
      }
    }
  } else if (motif === 'heart') {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const nx = (x - (width - 1) / 2) / (width * 0.34);
        const ny = ((height - 1) / 2 - y) / (height * 0.34) + 0.12;
        const eq = Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * Math.pow(ny, 3);
        setCell(x, y, eq <= 0.06 ? 1 : 0);
      }
    }
  }

  return convertTargetToMosaicX(target, width, height);
}

/**
 * Quantizes an RGBA image into a 2-color target grid (with optional Floyd-Steinberg
 * dithering) and converts it into a valid Overlay Mosaic `hasX` grid.
 */
export function quantizeImageToMosaicX(
  rgba: Uint8ClampedArray,
  srcW: number,
  srcH: number,
  targetW: number,
  targetH: number,
  options: { fitContain?: boolean; dither?: boolean } = {},
): Uint8Array {
  const fitContain = options.fitContain ?? true;
  const dither = options.dither ?? false;

  const lum = new Float32Array(targetW * targetH);
  const srcAspect = srcW / srcH;
  const dstAspect = targetW / targetH;

  for (let ty = 0; ty < targetH; ty++) {
    for (let tx = 0; tx < targetW; tx++) {
      let sxNorm = (tx + 0.5) / targetW;
      let syNorm = (ty + 0.5) / targetH;

      if (fitContain) {
        if (srcAspect > dstAspect) {
          const scale = dstAspect / srcAspect;
          const pad = (1 - scale) / 2;
          syNorm = (syNorm - pad) / scale;
        } else {
          const scale = srcAspect / dstAspect;
          const pad = (1 - scale) / 2;
          sxNorm = (sxNorm - pad) / scale;
        }
      }

      if (sxNorm < 0 || sxNorm >= 1 || syNorm < 0 || syNorm >= 1) {
        lum[ty * targetW + tx] = 255;
        continue;
      }

      const sx = Math.min(srcW - 1, Math.max(0, Math.floor(sxNorm * srcW)));
      const sy = Math.min(srcH - 1, Math.max(0, Math.floor(syNorm * srcH)));
      const idx = (sy * srcW + sx) * 4;
      const a = rgba[idx + 3] ?? 255;
      if (a < 32) {
        lum[ty * targetW + tx] = 255;
        continue;
      }
      const r = rgba[idx] ?? 255;
      const g = rgba[idx + 1] ?? 255;
      const b = rgba[idx + 2] ?? 255;
      lum[ty * targetW + tx] = 0.299 * r + 0.587 * g + 0.114 * b;
    }
  }

  // Adaptive threshold using mean luminance
  let sum = 0;
  for (let i = 0; i < lum.length; i++) {
    sum += lum[i];
  }
  const threshold = Math.max(64, Math.min(196, sum / Math.max(1, lum.length)));

  const target = new Uint8Array(targetW * targetH);
  for (let y = 0; y < targetH; y++) {
    for (let x = 0; x < targetW; x++) {
      const i = y * targetW + x;
      const oldVal = lum[i];
      const isDark = oldVal < threshold;
      target[i] = isDark ? 1 : 0;

      if (dither) {
        const newVal = isDark ? 0 : 255;
        const err = oldVal - newVal;
        if (x + 1 < targetW) lum[i + 1] += (err * 7) / 16;
        if (y + 1 < targetH) {
          if (x > 0) lum[(y + 1) * targetW + (x - 1)] += (err * 3) / 16;
          lum[(y + 1) * targetW + x] += (err * 5) / 16;
          if (x + 1 < targetW) lum[(y + 1) * targetW + (x + 1)] += (err * 1) / 16;
        }
      }
    }
  }

  return convertTargetToMosaicX(target, targetW, targetH);
}

/**
 * Generates deterministic bottom-up Overlay Mosaic rows (Row 1..H),
 * reading right-to-left (RS) for each row.
 */
export function generateMosaicRows(
  hasX: Uint8Array,
  width: number,
  height: number,
): MosaicRow[] {
  const rows: MosaicRow[] = [];

  for (let rowNumber = 1; rowNumber <= height; rowNumber++) {
    const y = height - rowNumber;
    const colorIndex = getMosaicRowColor(rowNumber);
    const runs: MosaicRowRun[] = [];
    let bloCount = 0;
    let floCount = 0;

    // Right-to-left on RS
    for (let x = width - 1; x >= 0; x--) {
      const isFlo = rowNumber >= 3 && hasX[y * width + x] === 1;
      const kind: MosaicStitchKind = isFlo ? 'flo' : 'blo';
      if (isFlo) floCount++;
      else bloCount++;

      const last = runs[runs.length - 1];
      if (last && last.kind === kind) {
        last.count += 1;
      } else {
        runs.push({ kind, count: 1 });
      }
    }

    rows.push({
      rowNumber,
      colorIndex,
      runs,
      bloCount,
      floCount,
    });
  }

  return rows;
}

export function formatMosaicRowWritten(
  row: MosaicRow,
  options: {
    termStandard: MosaicTermStandard;
    colorALabel: string;
    colorBLabel: string;
  },
): string {
  const colorLabel = row.colorIndex === 0 ? options.colorALabel : options.colorBLabel;
  if (row.rowNumber === 1) {
    const scTerm = options.termStandard === 'us' ? 'sc' : 'dc';
    const total = row.bloCount + row.floCount;
    return `Row 1 (${colorLabel}): BS, ${scTerm} × ${total}, BS`;
  }

  const bloTerm = options.termStandard === 'us' ? 'blo sc' : 'blo dc';
  const floTerm = options.termStandard === 'us' ? 'flo dc' : 'flo tr';
  const parts = row.runs.map((run) => {
    const term = run.kind === 'flo' ? floTerm : bloTerm;
    return run.count === 1 ? term : `${term} × ${run.count}`;
  });
  return `Row ${row.rowNumber} (${colorLabel}): BS, ${parts.join(', ')}, BS`;
}

export function summarizeMosaicYarn(
  rows: MosaicRow[],
  yarnWeight: MosaicYarnWeight,
): [MosaicYarnSummary, MosaicYarnSummary] {
  const spec = MOSAIC_GAUGE_SPECS[yarnWeight];
  const sums: [MosaicYarnSummary, MosaicYarnSummary] = [
    {
      colorIndex: 0,
      bloCount: 0,
      floCount: 0,
      borderCount: 0,
      totalStitches: 0,
      estimatedYards: 0,
      estimatedMeters: 0,
      estimatedSkeins: 0,
    },
    {
      colorIndex: 1,
      bloCount: 0,
      floCount: 0,
      borderCount: 0,
      totalStitches: 0,
      estimatedYards: 0,
      estimatedMeters: 0,
      estimatedSkeins: 0,
    },
  ];

  for (const row of rows) {
    const entry = sums[row.colorIndex];
    entry.bloCount += row.bloCount;
    entry.floCount += row.floCount;
    entry.borderCount += 2;
  }

  for (const entry of sums) {
    entry.totalStitches = entry.bloCount + entry.floCount + entry.borderCount;
    const rawYards =
      (entry.bloCount + entry.borderCount) * spec.yardsPerBlo +
      entry.floCount * spec.yardsPerFlo;
    entry.estimatedYards = Math.ceil(rawYards);
    entry.estimatedMeters = Math.ceil(rawYards * 0.9144);
    entry.estimatedSkeins = Math.max(1, Math.ceil(rawYards / 170));
  }

  return sums;
}

export function buildMosaicCsv(options: {
  width: number;
  height: number;
  yarnWeight: MosaicYarnWeight;
  termStandard: MosaicTermStandard;
  colorAName: string;
  colorAHex: string;
  colorBName: string;
  colorBHex: string;
  summary: [MosaicYarnSummary, MosaicYarnSummary];
  rows: MosaicRow[];
}): string {
  const spec = MOSAIC_GAUGE_SPECS[options.yarnWeight];
  const widthCm = (options.width * spec.stitchCm).toFixed(1);
  const heightCm = (options.height * spec.rowCm).toFixed(1);

  const lines: string[] = [
    'Section,Key,Value,Extra',
    `Spec,Grid_Size,${options.width}x${options.height},${options.width * options.height} cells`,
    `Spec,Yarn_Weight,${options.yarnWeight},${widthCm}x${heightCm} cm`,
    `Spec,Terms,${options.termStandard.toUpperCase()},Overlay Mosaic`,
    '',
    'Yarn_Summary,Color,Hex,BLO_Stitches,FLO_X_Stitches,Border_Stitches,Est_Yards,Est_Meters,Est_Skeins_170yd',
    `Yarn_Summary,${options.colorAName},${options.colorAHex},${options.summary[0].bloCount},${options.summary[0].floCount},${options.summary[0].borderCount},${options.summary[0].estimatedYards},${options.summary[0].estimatedMeters},${options.summary[0].estimatedSkeins}`,
    `Yarn_Summary,${options.colorBName},${options.colorBHex},${options.summary[1].bloCount},${options.summary[1].floCount},${options.summary[1].borderCount},${options.summary[1].estimatedYards},${options.summary[1].estimatedMeters},${options.summary[1].estimatedSkeins}`,
    '',
    'Row,Color,BLO_Count,FLO_X_Count,Written_Instruction',
  ];

  for (const row of options.rows) {
    const written = formatMosaicRowWritten(row, {
      termStandard: options.termStandard,
      colorALabel: options.colorAName,
      colorBLabel: options.colorBName,
    }).replace(/"/g, '""');
    const cName = row.colorIndex === 0 ? options.colorAName : options.colorBName;
    lines.push(`${row.rowNumber},${cName},${row.bloCount},${row.floCount},"${written}"`);
  }

  return lines.join('\n');
}
