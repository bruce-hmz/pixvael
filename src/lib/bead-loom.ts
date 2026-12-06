// 纯函数米珠织布机（Bead Loom）图谱引擎（零 DOM 依赖）。
// 真实建模 Miyuki Delica 11/0（1.6×1.3mm 圆柱管珠）与 11/0 圆米珠（2.0×1.5mm）直排经纬网格，
// 包含 24 种常用 DB 色号、姓名手环 5×7 旋转字母、4 套精选预设花纹、照片转图谱、经纬线与克重计算及逐行取珠口诀。

import { rgbToHex, type CraftColor } from '@/lib/craft-patterns';

export type BeadLoomSizeId = 'delica-11' | 'seed-11';
export type LoomStarterId = 'southwest' | 'floral' | 'chevron' | 'checker';

export type BeadSizeSpec = {
  id: BeadLoomSizeId;
  beadWidthMm: number;
  beadHeightMm: number;
  beadsPerGram: number;
};

export const BEAD_SIZE_SPECS: Record<BeadLoomSizeId, BeadSizeSpec> = {
  'delica-11': {
    id: 'delica-11',
    beadWidthMm: 1.6,
    beadHeightMm: 1.3,
    beadsPerGram: 200,
  },
  'seed-11': {
    id: 'seed-11',
    beadWidthMm: 2.0,
    beadHeightMm: 1.5,
    beadsPerGram: 110,
  },
};

export type BeadLoomGrid = {
  /** Loom width in beads across (requires columns + 1 warp threads) */
  columns: number;
  /** Woven length in weft rows */
  rows: number;
  /** Index into MIYUKI_DELICA_PALETTE, or -1 for empty slot */
  cells: Int16Array;
};

export type LoomMaterialRow = {
  colorIndex: number;
  code: string;
  name: string;
  hex: string;
  count: number;
  percent: number;
  estimatedGrams: number;
};

export type LoomSummary = {
  totalBeads: number;
  warpThreadCount: number;
  braceletWidthMm: number;
  braceletLengthMm: number;
  braceletWidthInches: number;
  braceletLengthInches: number;
  estimatedWarpMeters: number;
  estimatedWeftMeters: number;
  rows: LoomMaterialRow[];
};

function delica(code: string, name: string, r: number, g: number, b: number): CraftColor {
  return { code, name, rgb: { r, g, b }, hex: rgbToHex({ r, g, b }) };
}

/** 24 curated real-world Miyuki Delica 11/0 color codes */
export const MIYUKI_DELICA_PALETTE: CraftColor[] = [
  delica('DB0010', 'Opaque Black', 24, 24, 28),
  delica('DB0200', 'Opaque White', 248, 249, 250),
  delica('DB0202', 'Pearl Cream', 242, 234, 214),
  delica('DB0031', '24kt Gold Plated', 218, 174, 52),
  delica('DB0041', 'Silver Lined', 194, 200, 208),
  delica('DB0723', 'Opaque Red', 202, 34, 42),
  delica('DB0651', 'Coral', 242, 108, 92),
  delica('DB0722', 'Opaque Orange', 238, 122, 34),
  delica('DB0721', 'Opaque Yellow', 246, 212, 46),
  delica('DB0729', 'Emerald', 24, 152, 88),
  delica('DB0733', 'Forest Green', 26, 98, 62),
  delica('DB0652', 'Mint', 132, 218, 188),
  delica('DB0724', 'Turquoise', 28, 178, 192),
  delica('DB0731', 'Deep Teal', 18, 114, 132),
  delica('DB0653', 'Sky Blue', 102, 178, 240),
  delica('DB0726', 'Cobalt Blue', 34, 72, 182),
  delica('DB0727', 'Violet', 118, 62, 174),
  delica('DB0728', 'Soft Pink', 244, 162, 194),
  delica('DB0732', 'Rose Magenta', 198, 46, 122),
  delica('DB0734', 'Burgundy', 118, 24, 46),
  delica('DB0735', 'Terracotta', 182, 86, 56),
  delica('DB0736', 'Chocolate', 94, 56, 36),
  delica('DB0737', 'Warm Sand', 214, 186, 144),
  delica('DB0738', 'Slate Gray', 104, 112, 124),
];

export function clampLoomColumns(value: number): number {
  if (!Number.isFinite(value)) return 11;
  return Math.max(5, Math.min(36, Math.round(value)));
}

export function clampLoomRows(value: number): number {
  if (!Number.isFinite(value)) return 44;
  return Math.max(12, Math.min(120, Math.round(value)));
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
    const d = perceptualDistSq(r, g, b, MIYUKI_DELICA_PALETTE[idx].rgb);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = idx;
    }
  }
  return bestIdx;
}

export function buildStarterLoomPattern(
  starter: LoomStarterId,
  columns = 11,
  rows = 44,
): BeadLoomGrid {
  const cols = clampLoomColumns(columns);
  const totalRows = clampLoomRows(rows);
  const cells = new Int16Array(cols * totalRows);

  const BLACK = 0;
  const WHITE = 1;
  const CREAM = 2;
  const GOLD = 3;
  const RED = 5;
  const CORAL = 6;
  const ORANGE = 7;
  const YELLOW = 8;
  const EMERALD = 9;
  const TURQUOISE = 12;
  const TEAL = 13;
  const COBALT = 15;
  const VIOLET = 16;
  const PINK = 17;

  const midCol = Math.floor(cols / 2);

  for (let r = 0; r < totalRows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const idx = r * cols + c;
      if (starter === 'southwest') {
        if (c === 0 || c === cols - 1) {
          cells[idx] = BLACK;
          continue;
        }
        const localR = r % 14;
        const dist = Math.abs(c - midCol) + Math.abs(localR - 6.5);
        if (dist <= 2.1) cells[idx] = GOLD;
        else if (dist <= 3.6) cells[idx] = RED;
        else if (dist <= 5.2) cells[idx] = BLACK;
        else if (dist <= 6.8) cells[idx] = TURQUOISE;
        else cells[idx] = CREAM;
      } else if (starter === 'floral') {
        if (c === 0 || c === cols - 1) {
          cells[idx] = EMERALD;
          continue;
        }
        const localR = r % 10;
        const dc = Math.abs(c - midCol);
        const dr = Math.abs(localR - 4);
        if (dc === 0 && dr === 0) cells[idx] = YELLOW;
        else if (dc + dr === 1 || (dc === 1 && dr === 1)) cells[idx] = WHITE;
        else if (dc === 2 && (localR === 7 || localR === 8)) cells[idx] = EMERALD;
        else if (dc === 0 && localR >= 7) cells[idx] = EMERALD;
        else cells[idx] = TEAL;
      } else if (starter === 'chevron') {
        const stripeColors = [CORAL, ORANGE, YELLOW, EMERALD, TURQUOISE, COBALT, VIOLET, PINK];
        const band = Math.floor((r + Math.abs(c - midCol)) / 2) % stripeColors.length;
        cells[idx] = stripeColors[band];
      } else {
        // checker
        if (c === 0 || c === cols - 1) {
          cells[idx] = GOLD;
        } else {
          cells[idx] = (Math.floor(r / 2) + Math.floor((c - 1) / 2)) % 2 === 0 ? BLACK : WHITE;
        }
      }
    }
  }

  return { columns: cols, rows: totalRows, cells };
}

// 5x7 清晰像素字模（每行 5 格，高 7 格），顺时针旋转 90° 织入竖排织布机手环时，佩戴后自然从左向右读。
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

export function normalizeLoomWord(input: string, maxChars = 16): string {
  const upper = input.toUpperCase();
  let out = '';
  for (const ch of upper) {
    if (ch in FONT_5X7) {
      out += ch;
      if (out.length >= maxChars) break;
    }
  }
  return out.trim() || 'LOVE';
}

export function buildWordLoomPattern(params: {
  word: string;
  textColorIndex?: number;
  bgColorIndex?: number;
  borderColorIndex?: number;
  columns?: number;
}): BeadLoomGrid {
  const cleaned = normalizeLoomWord(params.word, 16);
  const textColor = params.textColorIndex ?? 0; // DB0010 Black
  const bgColor = params.bgColorIndex ?? 2; // DB0202 Cream
  const borderColor = params.borderColorIndex ?? 12; // DB0724 Turquoise
  const cols = Math.max(9, clampLoomColumns(params.columns ?? 11));

  // 每个字符沿织布机纵向占 5 行 + 1 行间距；两端各留 5 行装饰菱形帽
  const capRows = 5;
  const charStride = 6;
  const rows = clampLoomRows(capRows * 2 + cleaned.length * charStride + 1);
  const cells = new Int16Array(cols * rows).fill(bgColor);

  // 左右边框列
  for (let r = 0; r < rows; r += 1) {
    cells[r * cols] = borderColor;
    cells[r * cols + (cols - 1)] = borderColor;
  }

  // 两端小菱形装饰
  const mid = Math.floor(cols / 2);
  for (const centerRow of [2, rows - 3]) {
    for (let r = centerRow - 1; r <= centerRow + 1; r += 1) {
      for (let c = mid - 1; c <= mid + 1; c += 1) {
        if (Math.abs(r - centerRow) + Math.abs(c - mid) <= 1 && c > 0 && c < cols - 1) {
          cells[r * cols + c] = borderColor;
        }
      }
    }
  }

  // 居中写入旋转 90° 的字符（字高 7 占据 cols 中间的 7 列）
  const glyphColStart = Math.floor((cols - 7) / 2);
  for (let i = 0; i < cleaned.length; i += 1) {
    const glyph = FONT_5X7[cleaned[i]] ?? FONT_5X7[' '];
    const rowStart = capRows + 1 + i * charStride;
    for (let gx = 0; gx < 5; gx += 1) {
      const targetRow = rowStart + gx;
      if (targetRow < 0 || targetRow >= rows) continue;
      for (let gy = 0; gy < 7; gy += 1) {
        if (glyph[gy]?.[gx] !== '#') continue;
        // 顺时针 90°：字顶朝右 (cols-1)，手腕佩戴时自然横排从左到右阅读
        const targetCol = glyphColStart + (6 - gy);
        if (targetCol > 0 && targetCol < cols - 1) {
          cells[targetRow * cols + targetCol] = textColor;
        }
      }
    }
  }

  return { columns: cols, rows, cells };
}

export function convertRgbaToLoomGrid(params: {
  rgba: Uint8ClampedArray;
  srcWidth: number;
  srcHeight: number;
  columns: number;
  rows: number;
  maxColors?: number;
  dither?: boolean;
}): BeadLoomGrid {
  const cols = clampLoomColumns(params.columns);
  const totalRows = clampLoomRows(params.rows);
  const maxColors = Math.max(2, Math.min(MIYUKI_DELICA_PALETTE.length, params.maxColors ?? 8));
  const allIndices = MIYUKI_DELICA_PALETTE.map((_, idx) => idx);

  // 先下采样至目标织布机经纬分辨率
  const work = new Float32Array(cols * totalRows * 3);
  const alphaMask = new Uint8Array(cols * totalRows);

  for (let r = 0; r < totalRows; r += 1) {
    const sy = Math.min(params.srcHeight - 1, Math.floor(((r + 0.5) / totalRows) * params.srcHeight));
    for (let c = 0; c < cols; c += 1) {
      const sx = Math.min(params.srcWidth - 1, Math.floor(((c + 0.5) / cols) * params.srcWidth));
      const si = (sy * params.srcWidth + sx) * 4;
      const cellIdx = r * cols + c;
      alphaMask[cellIdx] = params.rgba[si + 3] >= 128 ? 1 : 0;
      work[cellIdx * 3] = params.rgba[si];
      work[cellIdx * 3 + 1] = params.rgba[si + 1];
      work[cellIdx * 3 + 2] = params.rgba[si + 2];
    }
  }

  // 第一遍统计最常用色，按 maxColors 裁剪调色板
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
        const target = MIYUKI_DELICA_PALETTE[matched].rgb;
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

  return { columns: cols, rows: totalRows, cells };
}

export function summarizeLoomMaterials(
  grid: BeadLoomGrid,
  beadSize: BeadLoomSizeId = 'delica-11',
): LoomSummary {
  const spec = BEAD_SIZE_SPECS[beadSize];
  const counts = new Map<number, number>();
  let totalBeads = 0;

  for (let i = 0; i < grid.cells.length; i += 1) {
    const idx = grid.cells[i];
    if (idx < 0 || idx >= MIYUKI_DELICA_PALETTE.length) continue;
    totalBeads += 1;
    counts.set(idx, (counts.get(idx) ?? 0) + 1);
  }

  const rows: LoomMaterialRow[] = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([colorIndex, count]) => {
      const color = MIYUKI_DELICA_PALETTE[colorIndex];
      return {
        colorIndex,
        code: color.code,
        name: color.name,
        hex: color.hex,
        count,
        percent: totalBeads > 0 ? Math.round((count / totalBeads) * 1000) / 10 : 0,
        estimatedGrams: Math.max(0.1, Math.round((count / spec.beadsPerGram) * 10) / 10),
      };
    });

  const braceletWidthMm = Math.round(grid.columns * spec.beadWidthMm * 10) / 10;
  const braceletLengthMm = Math.round(grid.rows * spec.beadHeightMm * 10) / 10;
  const warpThreadCount = grid.columns + 1;
  // 每根经线预留 300mm 上机绑结与收尾余量
  const estimatedWarpMeters =
    Math.round(((warpThreadCount * (braceletLengthMm + 300)) / 1000) * 100) / 100;
  // 每行纬线穿过 2 遍（底穿+顶穿）+ 预留 350mm 换线余量
  const estimatedWeftMeters =
    Math.round((((grid.rows * braceletWidthMm * 2.2) + 350) / 1000) * 100) / 100;

  return {
    totalBeads,
    warpThreadCount,
    braceletWidthMm,
    braceletLengthMm,
    braceletWidthInches: Math.round((braceletWidthMm / 25.4) * 100) / 100,
    braceletLengthInches: Math.round((braceletLengthMm / 25.4) * 100) / 100,
    estimatedWarpMeters,
    estimatedWeftMeters,
    rows,
  };
}

export function formatLoomRowFormula(grid: BeadLoomGrid, rowIndex: number): string {
  if (rowIndex < 0 || rowIndex >= grid.rows) return '';
  const runs: string[] = [];
  let runIdx = grid.cells[rowIndex * grid.columns];
  let runLen = 1;

  const pushRun = (colorIdx: number, len: number) => {
    const label =
      colorIdx >= 0 && colorIdx < MIYUKI_DELICA_PALETTE.length
        ? MIYUKI_DELICA_PALETTE[colorIdx].code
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

export function buildLoomRowWordChart(grid: BeadLoomGrid): string[] {
  const out: string[] = [];
  for (let r = 0; r < grid.rows; r += 1) {
    out.push(formatLoomRowFormula(grid, r));
  }
  return out;
}

export function buildLoomMaterialsCsv(summary: LoomSummary): string {
  const header = 'Code,Color,Hex,Beads,Share%,EstGrams';
  const lines = summary.rows.map(
    (r) => `${r.code},"${r.name}",${r.hex},${r.count},${r.percent}%,${r.estimatedGrams}g`,
  );
  return [header, ...lines].join('\n');
}
