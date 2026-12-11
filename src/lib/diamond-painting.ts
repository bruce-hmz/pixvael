// Pure zero-DOM diamond painting pattern engine.
// Models 2.5mm square drills and 2.8mm round drills, 48 curated real-world DMC drill codes
// with distinct chart symbols, 4 procedural starters, photo-to-DMC quantization + Floyd-Steinberg
// dithering, 200-drill bag estimates (+15% spare), and CSV inventory export.

import type { RGB } from '@/lib/palettes';

export type DmcDrillColor = {
  code: string;
  name: string;
  rgb: RGB;
  hex: string;
  symbol: string;
};

export type DrillShapeId = 'square' | 'round';
export type DiamondPresetId = '15x15' | '20x20' | '20x30' | '30x40' | 'custom';
export type DiamondStarterId = 'sunset' | 'cat' | 'mandala' | 'heart';

export type DrillSpec = {
  id: DrillShapeId;
  pitchMm: number;
  drillsPer10Cm: number;
};

export const DRILL_SPECS: Record<DrillShapeId, DrillSpec> = {
  square: { id: 'square', pitchMm: 2.5, drillsPer10Cm: 40 },
  round: { id: 'round', pitchMm: 2.8, drillsPer10Cm: 35.7 },
};

export const CANVAS_PRESETS: Record<
  Exclude<DiamondPresetId, 'custom'>,
  { widthCm: number; heightCm: number }
> = {
  '15x15': { widthCm: 15, heightCm: 15 },
  '20x20': { widthCm: 20, heightCm: 20 },
  '20x30': { widthCm: 20, heightCm: 30 },
  '30x40': { widthCm: 30, heightCm: 40 },
};

export type DiamondGrid = {
  columns: number;
  rows: number;
  /** Index into DMC_DRILL_PALETTE, or -1 for empty/unassigned canvas */
  cells: Int16Array;
};

export type DiamondMaterialRow = {
  colorIndex: number;
  code: string;
  name: string;
  hex: string;
  symbol: string;
  count: number;
  withSpareCount: number;
  bags200: number;
  percent: number;
};

export type DiamondSummary = {
  columns: number;
  rows: number;
  totalDrills: number;
  colorCount: number;
  shape: DrillShapeId;
  widthCm: number;
  heightCm: number;
  widthIn: number;
  heightIn: number;
  estimatedHours: number;
  totalBags200: number;
  rowsList: DiamondMaterialRow[];
};

function rgbToHex({ r, g, b }: RGB): string {
  return (
    '#' +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
      .join('')
  );
}

function makeDrill(
  code: string,
  name: string,
  r: number,
  g: number,
  b: number,
  symbol: string,
): DmcDrillColor {
  return { code, name, rgb: { r, g, b }, hex: rgbToHex({ r, g, b }), symbol };
}

/** Curated 48 real-world DMC diamond painting drill colors with unique chart symbols */
export const DMC_DRILL_PALETTE: DmcDrillColor[] = [
  makeDrill('310', 'Black', 22, 22, 26, '■'),
  makeDrill('B5200', 'Snow White', 248, 249, 250, '□'),
  makeDrill('3865', 'Winter White', 245, 242, 232, 'A'),
  makeDrill('712', 'Cream', 244, 234, 208, 'B'),
  makeDrill('318', 'Light Steel Grey', 171, 174, 178, 'C'),
  makeDrill('414', 'Dark Steel Grey', 128, 130, 134, 'D'),
  makeDrill('3799', 'Very Dark Pewter', 66, 68, 72, 'E'),
  makeDrill('321', 'Christmas Red', 199, 43, 59, '♥'),
  makeDrill('666', 'Bright Red', 227, 29, 66, 'F'),
  makeDrill('815', 'Garnet Medium', 135, 24, 48, 'G'),
  makeDrill('350', 'Coral Medium', 224, 72, 72, 'H'),
  makeDrill('760', 'Salmon', 245, 173, 173, 'J'),
  makeDrill('3713', 'Salmon Very Light', 255, 226, 226, 'K'),
  makeDrill('606', 'Bright Orange-Red', 250, 50, 3, 'L'),
  makeDrill('947', 'Burnt Orange', 255, 123, 77, 'M'),
  makeDrill('742', 'Light Tangerine', 255, 191, 87, 'N'),
  makeDrill('972', 'Deep Canary', 255, 181, 21, '★'),
  makeDrill('444', 'Dark Lemon', 255, 214, 0, 'P'),
  makeDrill('307', 'Lemon', 253, 237, 84, 'R'),
  makeDrill('700', 'Christmas Green', 7, 115, 62, '✚'),
  makeDrill('702', 'Kelly Green', 71, 167, 47, 'S'),
  makeDrill('704', 'Bright Chartreuse', 158, 207, 52, 'T'),
  makeDrill('989', 'Forest Green', 141, 166, 118, 'U'),
  makeDrill('890', 'Pistachio Ultra Dark', 23, 73, 35, 'V'),
  makeDrill('3846', 'Bright Turquoise', 6, 227, 230, '◈'),
  makeDrill('3844', 'Dark Bright Turquoise', 18, 174, 186, 'W'),
  makeDrill('995', 'Dark Electric Blue', 38, 150, 182, 'X'),
  makeDrill('797', 'Royal Blue', 19, 71, 125, '●'),
  makeDrill('820', 'Royal Blue Very Dark', 14, 54, 92, '◆'),
  makeDrill('798', 'Delft Blue Dark', 70, 106, 142, 'Y'),
  makeDrill('799', 'Delft Blue Medium', 116, 142, 182, 'Z'),
  makeDrill('3325', 'Light Baby Blue', 184, 210, 235, '1'),
  makeDrill('550', 'Violet Very Dark', 92, 24, 78, '▼'),
  makeDrill('552', 'Violet Medium', 128, 58, 107, '2'),
  makeDrill('208', 'Lavender Very Dark', 131, 91, 139, '3'),
  makeDrill('210', 'Lavender Medium', 195, 159, 195, '4'),
  makeDrill('3805', 'Cyclamen Pink', 243, 71, 139, '✿'),
  makeDrill('602', 'Cranberry Medium', 226, 72, 116, '5'),
  makeDrill('3607', 'Plum Light', 197, 73, 137, '6'),
  makeDrill('3756', 'Baby Blue Ultra Light', 238, 252, 252, '7'),
  makeDrill('436', 'Tan', 203, 144, 81, '8'),
  makeDrill('434', 'Light Brown', 152, 94, 51, '9'),
  makeDrill('898', 'Coffee Brown Very Dark', 73, 42, 19, '▲'),
  makeDrill('3371', 'Black Brown', 30, 17, 8, '❖'),
  makeDrill('3820', 'Dark Straw', 223, 182, 95, '☀'),
  makeDrill('3853', 'Autumn Gold Dark', 242, 151, 70, '♣'),
  makeDrill('3855', 'Autumn Gold Light', 250, 211, 150, '◉'),
  makeDrill('945', 'Tawny', 251, 213, 187, '○'),
];

const DMC_INDEX_BY_CODE = new Map<string, number>(
  DMC_DRILL_PALETTE.map((c, idx) => [c.code, idx]),
);

export function findDmcIndex(code: string): number {
  return DMC_INDEX_BY_CODE.get(code) ?? 0;
}

export function clampDrillDimension(value: number): number {
  if (!Number.isFinite(value)) return 40;
  return Math.max(16, Math.min(160, Math.round(value)));
}

export function computeGridSizeFromCm(
  widthCm: number,
  heightCm: number,
  shape: DrillShapeId,
): { columns: number; rows: number } {
  const pitch = DRILL_SPECS[shape].pitchMm;
  return {
    columns: clampDrillDimension((widthCm * 10) / pitch),
    rows: clampDrillDimension((heightCm * 10) / pitch),
  };
}

function colorDistanceSq(a: RGB, b: RGB): number {
  const rMean = (a.r + b.r) / 2;
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return (2 + rMean / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rMean) / 256) * db * db;
}

function nearestAllowedDmcIndex(rgb: RGB, allowedIndices: number[]): number {
  let bestIdx = allowedIndices[0] ?? 0;
  let bestDist = Infinity;
  for (let i = 0; i < allowedIndices.length; i++) {
    const idx = allowedIndices[i];
    const d = colorDistanceSq(rgb, DMC_DRILL_PALETTE[idx].rgb);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = idx;
    }
  }
  return bestIdx;
}

export function buildStarterDiamondPattern(
  starter: DiamondStarterId,
  columns = 40,
  rows = 40,
): DiamondGrid {
  const w = clampDrillDimension(columns);
  const h = clampDrillDimension(rows);
  const cells = new Int16Array(w * h);

  const black = findDmcIndex('310');
  const white = findDmcIndex('B5200');
  const cream = findDmcIndex('712');
  const red = findDmcIndex('666');
  const coral = findDmcIndex('350');
  const orange = findDmcIndex('947');
  const canary = findDmcIndex('972');
  const lemon = findDmcIndex('307');
  const green = findDmcIndex('702');
  const darkGreen = findDmcIndex('700');
  const turq = findDmcIndex('3846');
  const royal = findDmcIndex('797');
  const navy = findDmcIndex('820');
  const delft = findDmcIndex('799');
  const violet = findDmcIndex('550');
  const lavender = findDmcIndex('210');
  const pink = findDmcIndex('3805');
  const salmon = findDmcIndex('760');
  const lightSalmon = findDmcIndex('3713');

  for (let y = 0; y < h; y++) {
    const ny = y / Math.max(1, h - 1);
    for (let x = 0; x < w; x++) {
      const nx = x / Math.max(1, w - 1);
      const cx = nx - 0.5;
      const cy = ny - 0.5;
      const dist = Math.hypot(cx, cy);
      let idx = white;

      if (starter === 'sunset') {
        const sunDist = Math.hypot(nx - 0.5, ny - 0.38);
        const mountain1 = 0.55 + 0.14 * Math.sin(nx * 6.5) + 0.08 * Math.cos(nx * 14);
        const mountain2 = 0.68 + 0.11 * Math.cos(nx * 5.2 + 1.1);
        if (ny > mountain2) {
          idx = ny > 0.84 ? navy : royal;
        } else if (ny > mountain1) {
          idx = violet;
        } else if (sunDist < 0.15) {
          idx = lemon;
        } else if (sunDist < 0.21) {
          idx = canary;
        } else if (ny < 0.22) {
          idx = royal;
        } else if (ny < 0.36) {
          idx = pink;
        } else if (ny < 0.48) {
          idx = orange;
        } else {
          idx = canary;
        }
      } else if (starter === 'cat') {
        const inHead = Math.hypot(cx * 1.1, (cy - 0.06) * 1.25) < 0.32;
        const leftEar = nx > 0.22 && nx < 0.39 && ny > 0.14 && ny < 0.36 && ny > 0.52 - nx;
        const rightEar = nx > 0.61 && nx < 0.78 && ny > 0.14 && ny < 0.36 && ny > nx - 0.48;
        const leftEye = Math.hypot(nx - 0.39, ny - 0.5) < 0.055;
        const rightEye = Math.hypot(nx - 0.61, ny - 0.5) < 0.055;
        const nose = Math.hypot(nx - 0.5, ny - 0.58) < 0.04;
        const cheekL = Math.hypot(nx - 0.33, ny - 0.6) < 0.05;
        const cheekR = Math.hypot(nx - 0.67, ny - 0.6) < 0.05;

        if (leftEye || rightEye) {
          idx = black;
        } else if (nose) {
          idx = pink;
        } else if (cheekL || cheekR) {
          idx = salmon;
        } else if (inHead || leftEar || rightEar) {
          idx = cream;
        } else if (dist < 0.44) {
          idx = delft;
        } else {
          idx = navy;
        }
      } else if (starter === 'mandala') {
        const angle = Math.atan2(cy, cx);
        const petals = Math.abs(Math.sin(angle * 4));
        if (dist < 0.09) {
          idx = lemon;
        } else if (dist < 0.18 + petals * 0.06) {
          idx = pink;
        } else if (dist < 0.29 + petals * 0.07) {
          idx = turq;
        } else if (dist < 0.41 + (1 - petals) * 0.06) {
          idx = royal;
        } else if (dist < 0.48) {
          idx = lavender;
        } else {
          idx = navy;
        }
      } else {
        // Floral Heart
        const hx = (nx - 0.5) * 2.4;
        const hy = (0.48 - ny) * 2.4;
        const eq = Math.pow(hx * hx + hy * hy - 1, 3) - hx * hx * hy * hy * hy;
        if (eq <= 0) {
          if (eq > -0.18) {
            idx = coral;
          } else if (Math.hypot(nx - 0.42, ny - 0.38) < 0.08) {
            idx = lightSalmon;
          } else {
            idx = red;
          }
        } else if (
          Math.abs(cx) > 0.32 &&
          Math.abs(cy) > 0.32 &&
          Math.hypot(Math.abs(cx) - 0.4, Math.abs(cy) - 0.4) < 0.09
        ) {
          idx = green;
        } else if (x === 0 || y === 0 || x === w - 1 || y === h - 1) {
          idx = darkGreen;
        } else {
          idx = white;
        }
      }

      cells[y * w + x] = idx;
    }
  }

  return { columns: w, rows: h, cells };
}

export function convertRgbaToDiamondGrid(options: {
  rgba: Uint8ClampedArray;
  srcWidth: number;
  srcHeight: number;
  columns: number;
  rows: number;
  maxColors?: number;
  dither?: boolean;
}): DiamondGrid {
  const { rgba, srcWidth, srcHeight, dither = true } = options;
  const w = clampDrillDimension(options.columns);
  const h = clampDrillDimension(options.rows);
  const maxColors = Math.max(4, Math.min(DMC_DRILL_PALETTE.length, Math.round(options.maxColors ?? 24)));

  if (srcWidth <= 0 || srcHeight <= 0 || rgba.length < srcWidth * srcHeight * 4) {
    return buildStarterDiamondPattern('sunset', w, h);
  }

  // Area-averaged downscale to target drill grid
  const sampled = new Float32Array(w * h * 3);
  const hasAlpha = new Uint8Array(w * h);
  const scaleX = srcWidth / w;
  const scaleY = srcHeight / h;

  for (let gy = 0; gy < h; gy++) {
    const y0 = Math.floor(gy * scaleY);
    const y1 = Math.max(y0 + 1, Math.min(srcHeight, Math.ceil((gy + 1) * scaleY)));
    for (let gx = 0; gx < w; gx++) {
      const x0 = Math.floor(gx * scaleX);
      const x1 = Math.max(x0 + 1, Math.min(srcWidth, Math.ceil((gx + 1) * scaleX)));
      let rSum = 0;
      let gSum = 0;
      let bSum = 0;
      let aCount = 0;
      for (let sy = y0; sy < y1; sy++) {
        for (let sx = x0; sx < x1; sx++) {
          const p = (sy * srcWidth + sx) * 4;
          if (rgba[p + 3] >= 32) {
            rSum += rgba[p];
            gSum += rgba[p + 1];
            bSum += rgba[p + 2];
            aCount++;
          }
        }
      }
      const cellIdx = gy * w + gx;
      if (aCount > 0) {
        hasAlpha[cellIdx] = 1;
        sampled[cellIdx * 3] = rSum / aCount;
        sampled[cellIdx * 3 + 1] = gSum / aCount;
        sampled[cellIdx * 3 + 2] = bSum / aCount;
      }
    }
  }

  // Rank DMC colors by frequency on the downsampled grid to select top `maxColors`
  const allDmcIndices = DMC_DRILL_PALETTE.map((_, i) => i);
  const freq = new Int32Array(DMC_DRILL_PALETTE.length);
  for (let i = 0; i < w * h; i++) {
    if (!hasAlpha[i]) continue;
    const rgb: RGB = {
      r: sampled[i * 3],
      g: sampled[i * 3 + 1],
      b: sampled[i * 3 + 2],
    };
    const nearest = nearestAllowedDmcIndex(rgb, allDmcIndices);
    freq[nearest]++;
  }

  const allowedIndices = allDmcIndices
    .filter((i) => freq[i] > 0)
    .sort((a, b) => freq[b] - freq[a])
    .slice(0, maxColors);

  if (allowedIndices.length === 0) {
    allowedIndices.push(0, 1);
  }

  const cells = new Int16Array(w * h);
  cells.fill(-1);

  if (!dither) {
    for (let i = 0; i < w * h; i++) {
      if (!hasAlpha[i]) continue;
      cells[i] = nearestAllowedDmcIndex(
        { r: sampled[i * 3], g: sampled[i * 3 + 1], b: sampled[i * 3 + 2] },
        allowedIndices,
      );
    }
    return { columns: w, rows: h, cells };
  }

  const buf = new Float32Array(sampled);
  for (let gy = 0; gy < h; gy++) {
    for (let gx = 0; gx < w; gx++) {
      const i = gy * w + gx;
      if (!hasAlpha[i]) continue;
      const oldR = Math.max(0, Math.min(255, buf[i * 3]));
      const oldG = Math.max(0, Math.min(255, buf[i * 3 + 1]));
      const oldB = Math.max(0, Math.min(255, buf[i * 3 + 2]));

      const chosen = nearestAllowedDmcIndex({ r: oldR, g: oldG, b: oldB }, allowedIndices);
      cells[i] = chosen;
      const target = DMC_DRILL_PALETTE[chosen].rgb;

      const errR = oldR - target.r;
      const errG = oldG - target.g;
      const errB = oldB - target.b;

      const distribute = (nx: number, ny: number, weight: number) => {
        if (nx < 0 || nx >= w || ny < 0 || ny >= h) return;
        const ni = ny * w + nx;
        if (!hasAlpha[ni]) return;
        buf[ni * 3] += errR * weight;
        buf[ni * 3 + 1] += errG * weight;
        buf[ni * 3 + 2] += errB * weight;
      };

      distribute(gx + 1, gy, 7 / 16);
      distribute(gx - 1, gy + 1, 3 / 16);
      distribute(gx, gy + 1, 5 / 16);
      distribute(gx + 1, gy + 1, 1 / 16);
    }
  }

  return { columns: w, rows: h, cells };
}

export function summarizeDiamondMaterials(
  grid: DiamondGrid,
  shape: DrillShapeId,
): DiamondSummary {
  const counts = new Map<number, number>();
  let totalDrills = 0;

  for (let i = 0; i < grid.cells.length; i++) {
    const idx = grid.cells[i];
    if (idx >= 0 && idx < DMC_DRILL_PALETTE.length) {
      counts.set(idx, (counts.get(idx) ?? 0) + 1);
      totalDrills++;
    }
  }

  const rowsList: DiamondMaterialRow[] = Array.from(counts.entries())
    .map(([colorIndex, count]) => {
      const c = DMC_DRILL_PALETTE[colorIndex];
      const withSpareCount = Math.ceil(count * 1.15);
      const bags200 = Math.ceil(withSpareCount / 200);
      return {
        colorIndex,
        code: c.code,
        name: c.name,
        hex: c.hex,
        symbol: c.symbol,
        count,
        withSpareCount,
        bags200,
        percent: totalDrills > 0 ? Number(((count / totalDrills) * 100).toFixed(1)) : 0,
      };
    })
    .sort((a, b) => b.count - a.count);

  const pitchMm = DRILL_SPECS[shape].pitchMm;
  const widthCm = Number(((grid.columns * pitchMm) / 10).toFixed(1));
  const heightCm = Number(((grid.rows * pitchMm) / 10).toFixed(1));
  const widthIn = Number((widthCm / 2.54).toFixed(1));
  const heightIn = Number((heightCm / 2.54).toFixed(1));
  const totalBags200 = rowsList.reduce((acc, r) => acc + r.bags200, 0);

  return {
    columns: grid.columns,
    rows: grid.rows,
    totalDrills,
    colorCount: rowsList.length,
    shape,
    widthCm,
    heightCm,
    widthIn,
    heightIn,
    estimatedHours: Number((totalDrills / 500).toFixed(1)),
    totalBags200,
    rowsList,
  };
}

export function buildDiamondCsv(summary: DiamondSummary): string {
  const header = 'Symbol,DMC_Code,Color,Hex,Drills,With_15pct_Spare,Bags_200ct,Share%\n';
  const lines = summary.rowsList.map(
    (r) =>
      `"${r.symbol}",${r.code},"${r.name}",${r.hex},${r.count},${r.withSpareCount},${r.bags200},${r.percent}%`,
  );
  return header + lines.join('\n') + (lines.length ? '\n' : '');
}
