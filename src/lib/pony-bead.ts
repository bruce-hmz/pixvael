// 纯函数 9×6mm Pony Bead（塑料大孔珠 / BeadTin 色卡）图谱引擎（零 DOM 依赖）。
// 真实建模 9×6mm 桶形珠（宽 6.0mm × 孔高 9.0mm）的 Flat Square 与 Brick Stagger 两种串珠结构，
// 包含 24 种 BeadTin 实测色号（Opaque/Neon/Pastel/Pearl/Glitter）、4 套预设图样、5×7 字母手环、
// 照片转图谱（支持误差扩散抖动）、500 粒装采购袋数与弹力绳长度计算及逐行串珠口诀。

import { rgbToHex, type CraftColor } from '@/lib/craft-patterns';

export type PonyBeadGridMode = 'flat' | 'brick';
export type PonyStarterId = 'rainbow-heart' | 'kandi-smiley' | 'pixel-mushroom' | 'checker-plaid';
export type PonyBeadFinish = 'Opaque' | 'Neon' | 'Pastel' | 'Pearl' | 'Glitter';

export type PonyBeadColor = CraftColor & {
  finish: PonyBeadFinish;
};

export const PONY_BEAD_SPEC = {
  beadWidthMm: 6.0,
  beadHeightMm: 9.0,
  beadsPerBag: 500,
} as const;

export type PonyBeadGrid = {
  columns: number;
  rows: number;
  gridMode: PonyBeadGridMode;
  /** Index into BEADTIN_PONY_PALETTE, or -1 for empty slot */
  cells: Int16Array;
};

export type PonyMaterialRow = {
  colorIndex: number;
  code: string;
  name: string;
  finish: PonyBeadFinish;
  hex: string;
  count: number;
  percent: number;
  estimatedBags500: number;
};

export type PonySummary = {
  totalBeads: number;
  widthMm: number;
  heightMm: number;
  widthInches: number;
  heightInches: number;
  estimatedCordMeters: number;
  rows: PonyMaterialRow[];
};

function ponyColor(
  code: string,
  name: string,
  finish: PonyBeadFinish,
  r: number,
  g: number,
  b: number,
): PonyBeadColor {
  return { code, name, finish, rgb: { r, g, b }, hex: rgbToHex({ r, g, b }) };
}

/** 24 curated 9×6mm BeadTin-style Pony Bead colors */
export const BEADTIN_PONY_PALETTE: PonyBeadColor[] = [
  ponyColor('BT-001', 'Opaque Black', 'Opaque', 22, 22, 26),
  ponyColor('BT-002', 'Opaque White', 'Opaque', 248, 249, 250),
  ponyColor('BT-010', 'Opaque Red', 'Opaque', 210, 32, 42),
  ponyColor('BT-024', 'Neon Orange', 'Neon', 255, 112, 24),
  ponyColor('BT-032', 'Opaque Yellow', 'Opaque', 248, 210, 36),
  ponyColor('BT-040', 'Kelly Green', 'Opaque', 24, 152, 76),
  ponyColor('BT-045', 'Neon Green', 'Neon', 94, 226, 52),
  ponyColor('BT-052', 'Turquoise', 'Opaque', 24, 178, 196),
  ponyColor('BT-058', 'Cobalt Blue', 'Opaque', 32, 76, 192),
  ponyColor('BT-064', 'Royal Purple', 'Opaque', 114, 52, 178),
  ponyColor('BT-071', 'Bubblegum Pink', 'Opaque', 248, 146, 188),
  ponyColor('BT-075', 'Hot Pink', 'Neon', 242, 44, 134),
  ponyColor('BT-082', 'Pastel Lavender', 'Pastel', 194, 168, 238),
  ponyColor('BT-084', 'Pastel Mint', 'Pastel', 152, 232, 202),
  ponyColor('BT-086', 'Pastel Yellow', 'Pastel', 252, 238, 152),
  ponyColor('BT-088', 'Pastel Peach', 'Pastel', 252, 188, 154),
  ponyColor('BT-090', 'Pastel Sky', 'Pastel', 148, 206, 248),
  ponyColor('BT-092', 'Silver Glitter', 'Glitter', 184, 192, 204),
  ponyColor('BT-094', 'Gold Pearl', 'Pearl', 218, 176, 62),
  ponyColor('BT-096', 'Glow Ivory', 'Pearl', 238, 234, 212),
  ponyColor('BT-101', 'Chocolate', 'Opaque', 96, 56, 36),
  ponyColor('BT-105', 'Warm Tan', 'Opaque', 212, 178, 136),
  ponyColor('BT-108', 'Slate Gray', 'Opaque', 108, 114, 126),
  ponyColor('BT-112', 'Burgundy', 'Opaque', 124, 24, 48),
];

export function clampPonyColumns(value: number): number {
  if (!Number.isFinite(value)) return 16;
  return Math.max(6, Math.min(40, Math.round(value)));
}

export function clampPonyRows(value: number): number {
  if (!Number.isFinite(value)) return 14;
  return Math.max(6, Math.min(40, Math.round(value)));
}

function perceptualDistSq(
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

function nearestPaletteIndex(r: number, g: number, b: number, allowed: number[]): number {
  let bestIdx = allowed[0] ?? 0;
  let bestDist = Infinity;
  for (const idx of allowed) {
    const d = perceptualDistSq(r, g, b, BEADTIN_PONY_PALETTE[idx].rgb);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = idx;
    }
  }
  return bestIdx;
}

export function buildStarterPonyPattern(
  starter: PonyStarterId,
  columns = 16,
  rows = 14,
  gridMode: PonyBeadGridMode = 'flat',
): PonyBeadGrid {
  const cols = clampPonyColumns(columns);
  const totalRows = clampPonyRows(rows);
  const cells = new Int16Array(cols * totalRows);

  const BLACK = 0;
  const WHITE = 1;
  const RED = 2;
  const ORANGE = 3;
  const YELLOW = 4;
  const GREEN = 5;
  const TURQUOISE = 7;
  const BLUE = 8;
  const PURPLE = 9;
  const PINK = 10;
  const HOT_PINK = 11;
  const LAVENDER = 12;
  const MINT = 13;
  const TAN = 21;

  const midC = (cols - 1) / 2;
  const midR = (totalRows - 1) / 2;

  for (let r = 0; r < totalRows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const idx = r * cols + c;
      if (starter === 'rainbow-heart') {
        const nx = (c - midC) / (cols * 0.42);
        const ny = -(r - midR) / (totalRows * 0.42);
        const heartEq = Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * ny * ny * ny;
        if (heartEq <= 0) {
          const rainbow = [RED, ORANGE, YELLOW, GREEN, TURQUOISE, BLUE, PURPLE];
          cells[idx] = rainbow[Math.min(rainbow.length - 1, Math.floor((r / totalRows) * rainbow.length))];
        } else if (heartEq <= 0.25) {
          cells[idx] = BLACK;
        } else {
          cells[idx] = WHITE;
        }
      } else if (starter === 'kandi-smiley') {
        const dx = (c - midC) / (cols * 0.42);
        const dy = (r - midR) / (totalRows * 0.42);
        const dist = Math.hypot(dx, dy);
        if (dist > 0.95) {
          cells[idx] = LAVENDER;
        } else if (dist > 0.8) {
          cells[idx] = BLACK;
        } else {
          const leftEye = Math.hypot(dx + 0.32, dy + 0.22) < 0.16;
          const rightEye = Math.hypot(dx - 0.32, dy + 0.22) < 0.16;
          const smile = dist > 0.38 && dist < 0.56 && dy > 0.12;
          cells[idx] = leftEye || rightEye || smile ? BLACK : YELLOW;
        }
      } else if (starter === 'pixel-mushroom') {
        const dx = (c - midC) / (cols * 0.44);
        const dy = (r - midR) / (totalRows * 0.44);
        if (dy < 0.15) {
          const cap = Math.hypot(dx, (dy + 0.15) * 1.15);
          if (cap > 0.95) cells[idx] = MINT;
          else if (cap > 0.8) cells[idx] = BLACK;
          else if (Math.hypot(dx + 0.38, dy + 0.25) < 0.22 || Math.hypot(dx - 0.35, dy + 0.3) < 0.2) {
            cells[idx] = WHITE;
          } else {
            cells[idx] = RED;
          }
        } else {
          if (Math.abs(dx) > 0.52 || dy > 0.85) cells[idx] = MINT;
          else if (Math.abs(dx) > 0.38 || dy > 0.72) cells[idx] = BLACK;
          else if (dy > 0.25 && dy < 0.48 && (Math.abs(dx + 0.16) < 0.08 || Math.abs(dx - 0.16) < 0.08)) {
            cells[idx] = BLACK;
          } else {
            cells[idx] = TAN;
          }
        }
      } else {
        // checker-plaid
        const isBorder = r === 0 || r === totalRows - 1 || c === 0 || c === cols - 1;
        if (isBorder) {
          cells[idx] = BLACK;
        } else {
          cells[idx] = (Math.floor(r / 2) + Math.floor(c / 2)) % 2 === 0 ? HOT_PINK : PINK;
        }
      }
    }
  }

  return { columns: cols, rows: totalRows, gridMode, cells };
}

const FONT_5X7: Record<string, readonly string[]> = {
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  C: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  G: ['.####', '#....', '#....', '#.###', '#...#', '#...#', '.####'],
  H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  I: ['.###.', '..#..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  J: ['..###', '...#.', '...#.', '...#.', '#..#.', '#..#.', '.##..'],
  K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#...#', '#...#', '#...#', '#...#'],
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#...#', '#...#', '#.#.#', '##.##', '#...#'],
  X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
  Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
  '0': ['.###.', '#..##', '#.#.#', '#.#.#', '##..#', '#...#', '.###.'],
  '1': ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  '2': ['.###.', '#...#', '....#', '..##.', '.#...', '#....', '#####'],
  '3': ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
  '4': ['#...#', '#...#', '#...#', '#####', '....#', '....#', '....#'],
  '5': ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  '6': ['.###.', '#....', '####.', '#...#', '#...#', '#...#', '.###.'],
  '7': ['#####', '....#', '...#.', '..#..', '.#...', '.#...', '.#...'],
  '8': ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  '9': ['.###.', '#...#', '#...#', '.####', '....#', '...#.', '.##..'],
  '♥': ['.....', '.#.#.', '#####', '#####', '.###.', '..#..', '.....'],
  ' ': ['.....', '.....', '.....', '.....', '.....', '.....', '.....'],
};

export function normalizePonyWord(input: string, maxChars = 10): string {
  const upper = input.toUpperCase();
  let out = '';
  for (const ch of upper) {
    if (ch in FONT_5X7) {
      out += ch;
      if (out.length >= maxChars) break;
    }
  }
  return out.trim() || 'KANDI';
}

export function buildWordPonyPattern(params: {
  word: string;
  textColorIndex?: number;
  bgColorIndex?: number;
  borderColorIndex?: number;
  rows?: number;
}): PonyBeadGrid {
  const cleaned = normalizePonyWord(params.word, 10);
  const textColor = params.textColorIndex ?? 0; // BT-001 Black
  const bgColor = params.bgColorIndex ?? 1; // BT-002 White
  const borderColor = params.borderColorIndex ?? 11; // BT-075 Hot Pink
  const rows = Math.max(9, clampPonyRows(params.rows ?? 11));
  const cols = clampPonyColumns(Math.max(12, cleaned.length * 6 + 3));
  const cells = new Int16Array(cols * rows).fill(bgColor);

  // Top & bottom border rows
  for (let c = 0; c < cols; c += 1) {
    cells[c] = borderColor;
    cells[(rows - 1) * cols + c] = borderColor;
  }

  const rowStart = Math.floor((rows - 7) / 2);
  const colStart = Math.floor((cols - (cleaned.length * 6 - 1)) / 2);

  for (let i = 0; i < cleaned.length; i += 1) {
    const glyph = FONT_5X7[cleaned[i]] ?? FONT_5X7[' '];
    const baseC = colStart + i * 6;
    for (let gy = 0; gy < 7; gy += 1) {
      const targetRow = rowStart + gy;
      if (targetRow <= 0 || targetRow >= rows - 1) continue;
      for (let gx = 0; gx < 5; gx += 1) {
        if (glyph[gy]?.[gx] !== '#') continue;
        const targetCol = baseC + gx;
        if (targetCol >= 0 && targetCol < cols) {
          cells[targetRow * cols + targetCol] = textColor;
        }
      }
    }
  }

  return { columns: cols, rows, gridMode: 'flat', cells };
}

export function convertRgbaToPonyGrid(params: {
  rgba: Uint8ClampedArray;
  srcWidth: number;
  srcHeight: number;
  columns: number;
  rows: number;
  maxColors?: number;
  dither?: boolean;
  gridMode?: PonyBeadGridMode;
}): PonyBeadGrid {
  const cols = clampPonyColumns(params.columns);
  const totalRows = clampPonyRows(params.rows);
  const gridMode = params.gridMode ?? 'flat';
  const maxColors = Math.max(2, Math.min(BEADTIN_PONY_PALETTE.length, params.maxColors ?? 8));
  const allIndices = BEADTIN_PONY_PALETTE.map((_, idx) => idx);

  const work = new Float32Array(cols * totalRows * 3);
  const alphaMask = new Uint8Array(cols * totalRows);

  for (let r = 0; r < totalRows; r += 1) {
    const sy = Math.min(
      params.srcHeight - 1,
      Math.floor(((r + 0.5) / totalRows) * params.srcHeight),
    );
    const staggerOffset = gridMode === 'brick' && r % 2 === 1 ? 0.5 : 0;
    for (let c = 0; c < cols; c += 1) {
      const normX = Math.min(0.999, (c + 0.5 + staggerOffset) / (cols + (gridMode === 'brick' ? 0.5 : 0)));
      const sx = Math.min(params.srcWidth - 1, Math.floor(normX * params.srcWidth));
      const si = (sy * params.srcWidth + sx) * 4;
      const cellIdx = r * cols + c;
      alphaMask[cellIdx] = params.rgba[si + 3] >= 128 ? 1 : 0;
      work[cellIdx * 3] = params.rgba[si];
      work[cellIdx * 3 + 1] = params.rgba[si + 1];
      work[cellIdx * 3 + 2] = params.rgba[si + 2];
    }
  }

  const freq = new Map<number, number>();
  for (let i = 0; i < cols * totalRows; i += 1) {
    if (!alphaMask[i]) continue;
    const match = nearestPaletteIndex(work[i * 3], work[i * 3 + 1], work[i * 3 + 2], allIndices);
    freq.set(match, (freq.get(match) ?? 0) + 1);
  }
  const activeIndices = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxColors)
    .map(([idx]) => idx);
  const allowed = activeIndices.length > 0 ? activeIndices : [0, 1];

  const cells = new Int16Array(cols * totalRows).fill(-1);
  for (let r = 0; r < totalRows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const i = r * cols + c;
      if (!alphaMask[i]) {
        cells[i] = -1;
        continue;
      }
      const cr = Math.max(0, Math.min(255, work[i * 3]));
      const cg = Math.max(0, Math.min(255, work[i * 3 + 1]));
      const cb = Math.max(0, Math.min(255, work[i * 3 + 2]));
      const matched = nearestPaletteIndex(cr, cg, cb, allowed);
      cells[i] = matched;

      if (params.dither) {
        const target = BEADTIN_PONY_PALETTE[matched].rgb;
        const er = cr - target.r;
        const eg = cg - target.g;
        const eb = cb - target.b;
        const spread = [
          [1, 0, 7 / 16],
          [-1, 1, 3 / 16],
          [0, 1, 5 / 16],
          [1, 1, 1 / 16],
        ] as const;
        for (const [dx, dy, weight] of spread) {
          const nx = c + dx;
          const ny = r + dy;
          if (nx < 0 || nx >= cols || ny < 0 || ny >= totalRows) continue;
          const ni = ny * cols + nx;
          if (!alphaMask[ni]) continue;
          work[ni * 3] += er * weight;
          work[ni * 3 + 1] += eg * weight;
          work[ni * 3 + 2] += eb * weight;
        }
      }
    }
  }

  return { columns: cols, rows: totalRows, gridMode, cells };
}

export function summarizePonyMaterials(grid: PonyBeadGrid): PonySummary {
  const counts = new Map<number, number>();
  let totalBeads = 0;

  for (let i = 0; i < grid.cells.length; i += 1) {
    const idx = grid.cells[i];
    if (idx < 0 || idx >= BEADTIN_PONY_PALETTE.length) continue;
    totalBeads += 1;
    counts.set(idx, (counts.get(idx) ?? 0) + 1);
  }

  const rows: PonyMaterialRow[] = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([colorIndex, count]) => {
      const color = BEADTIN_PONY_PALETTE[colorIndex];
      return {
        colorIndex,
        code: color.code,
        name: color.name,
        finish: color.finish,
        hex: color.hex,
        count,
        percent: totalBeads > 0 ? Math.round((count / totalBeads) * 1000) / 10 : 0,
        estimatedBags500: Math.max(1, Math.ceil(count / PONY_BEAD_SPEC.beadsPerBag)),
      };
    });

  const extraHalf = grid.gridMode === 'brick' && grid.rows > 1 ? 0.5 : 0;
  const widthMm = Math.round((grid.columns + extraHalf) * PONY_BEAD_SPEC.beadWidthMm * 10) / 10;
  const heightMm = Math.round(grid.rows * PONY_BEAD_SPEC.beadHeightMm * 10) / 10;
  // 每行穿绳长度约 widthMm × 1.8（含上下折返）+ 350mm 绑结收尾余量
  const estimatedCordMeters =
    Math.round(((grid.rows * widthMm * 1.8 + 350) / 1000) * 100) / 100;

  return {
    totalBeads,
    widthMm,
    heightMm,
    widthInches: Math.round((widthMm / 25.4) * 100) / 100,
    heightInches: Math.round((heightMm / 25.4) * 100) / 100,
    estimatedCordMeters,
    rows,
  };
}

export function formatPonyRowFormula(grid: PonyBeadGrid, rowIndex: number): string {
  if (rowIndex < 0 || rowIndex >= grid.rows) return '';
  const runs: string[] = [];
  let runIdx = grid.cells[rowIndex * grid.columns];
  let runLen = 1;

  const pushRun = (colorIdx: number, len: number) => {
    const label =
      colorIdx >= 0 && colorIdx < BEADTIN_PONY_PALETTE.length
        ? BEADTIN_PONY_PALETTE[colorIdx].code
        : 'EMPTY';
    runs.push(`${len}×${label}`);
  };

  for (let c = 1; c < grid.columns; c += 1) {
    const curr = grid.cells[rowIndex * grid.columns + c];
    if (curr === runIdx) {
      runLen += 1;
    } else {
      pushRun(runIdx, runLen);
      runIdx = curr;
      runLen = 1;
    }
  }
  pushRun(runIdx, runLen);
  return `Row ${rowIndex + 1}: ${runs.join(', ')}`;
}

export function buildPonyRowWordChart(grid: PonyBeadGrid): string[] {
  const out: string[] = [];
  for (let r = 0; r < grid.rows; r += 1) {
    out.push(formatPonyRowFormula(grid, r));
  }
  return out;
}

export function buildPonyMaterialsCsv(summary: PonySummary): string {
  const header = 'Code,Color,Finish,Hex,Beads,Share%,Bags500';
  const lines = summary.rows.map(
    (r) => `${r.code},"${r.name}",${r.finish},${r.hex},${r.count},${r.percent}%,${r.estimatedBags500}`,
  );
  return [header, ...lines].join('\n');
}
