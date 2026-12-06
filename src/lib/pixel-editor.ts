// 纯函数像素画编辑器引擎（无浏览器全局依赖，便于单测）。

export type EditorTool = 'pencil' | 'eraser' | 'fill' | 'eyedropper' | 'line';
export type SymmetryMode = 'none' | 'x' | 'y' | 'xy';
export type EditorPaletteId = 'pico8' | 'bright24' | 'gameboy';
export type StarterSpriteId =
  | 'heart'
  | 'sword'
  | 'cat'
  | 'mushroom'
  | 'ghost'
  | 'tree';

export type PixelGrid = {
  width: number;
  height: number;
  cells: (string | null)[];
};

export type Point = { x: number; y: number };

export const EDITOR_PALETTES: {
  id: EditorPaletteId;
  colors: readonly string[];
}[] = [
  {
    id: 'pico8',
    colors: [
      '#000000',
      '#1d2b53',
      '#7e2553',
      '#008751',
      '#ab5236',
      '#5f574f',
      '#c2c3c7',
      '#fff1e8',
      '#ff004d',
      '#ffa300',
      '#ffec27',
      '#00e436',
      '#29adff',
      '#83769c',
      '#ff77a8',
      '#ffccaa',
    ],
  },
  {
    id: 'bright24',
    colors: [
      '#17171a',
      '#4a4a55',
      '#9b9aa5',
      '#ffffff',
      '#d92d20',
      '#ff5b3a',
      '#ff8a3d',
      '#ffc527',
      '#fde047',
      '#84cc16',
      '#22b35e',
      '#10b981',
      '#06b6d4',
      '#38bdf8',
      '#3346f0',
      '#4f46e5',
      '#7c3aed',
      '#c026d3',
      '#ec4899',
      '#fda4af',
      '#fed7aa',
      '#d97706',
      '#92400e',
      '#451a03',
    ],
  },
  {
    id: 'gameboy',
    colors: ['#0f380f', '#306230', '#8bac0f', '#9bbc0f'],
  },
];

export function getEditorPalette(id: EditorPaletteId): readonly string[] {
  return (
    EDITOR_PALETTES.find((p) => p.id === id)?.colors ?? EDITOR_PALETTES[0].colors
  );
}

export function clampGridDimension(value: number): number {
  if (!Number.isFinite(value)) return 16;
  return Math.max(4, Math.min(128, Math.round(value)));
}

export function createEmptyGrid(width: number, height: number): PixelGrid {
  const w = clampGridDimension(width);
  const h = clampGridDimension(height);
  return {
    width: w,
    height: h,
    cells: new Array<string | null>(w * h).fill(null),
  };
}

export function getSymmetricPoints(
  x: number,
  y: number,
  width: number,
  height: number,
  symmetry: SymmetryMode,
): Point[] {
  const candidates: Point[] = [{ x, y }];
  const mx = width - 1 - x;
  const my = height - 1 - y;

  if (symmetry === 'x' || symmetry === 'xy') {
    candidates.push({ x: mx, y });
  }
  if (symmetry === 'y' || symmetry === 'xy') {
    candidates.push({ x, y: my });
  }
  if (symmetry === 'xy') {
    candidates.push({ x: mx, y: my });
  }

  const seen = new Set<string>();
  const out: Point[] = [];
  for (const pt of candidates) {
    if (pt.x < 0 || pt.x >= width || pt.y < 0 || pt.y >= height) continue;
    const key = `${pt.x},${pt.y}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(pt);
  }
  return out;
}

export function bresenhamLine(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
): Point[] {
  const points: Point[] = [];
  let cx = Math.round(x0);
  let cy = Math.round(y0);
  const tx = Math.round(x1);
  const ty = Math.round(y1);
  const dx = Math.abs(tx - cx);
  const dy = Math.abs(ty - cy);
  const sx = cx < tx ? 1 : -1;
  const sy = cy < ty ? 1 : -1;
  let err = dx - dy;

  while (true) {
    points.push({ x: cx, y: cy });
    if (cx === tx && cy === ty) break;
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      cx += sx;
    }
    if (e2 < dx) {
      err += dx;
      cy += sy;
    }
  }
  return points;
}

export function applyPointsToGrid(
  grid: PixelGrid,
  points: Point[],
  color: string | null,
  symmetry: SymmetryMode,
): PixelGrid {
  let nextCells: (string | null)[] | null = null;
  for (const pt of points) {
    const targets = getSymmetricPoints(
      pt.x,
      pt.y,
      grid.width,
      grid.height,
      symmetry,
    );
    for (const target of targets) {
      const idx = target.y * grid.width + target.x;
      const current = (nextCells ?? grid.cells)[idx];
      if (current === color) continue;
      if (!nextCells) nextCells = grid.cells.slice();
      nextCells[idx] = color;
    }
  }
  if (!nextCells) return grid;
  return { width: grid.width, height: grid.height, cells: nextCells };
}

function floodFillSingleSeed(
  cells: (string | null)[],
  width: number,
  height: number,
  startX: number,
  startY: number,
  fillColor: string | null,
): boolean {
  if (startX < 0 || startX >= width || startY < 0 || startY >= height) {
    return false;
  }
  const startIdx = startY * width + startX;
  const targetColor = cells[startIdx];
  if (targetColor === fillColor) return false;

  const queue: number[] = [startIdx];
  cells[startIdx] = fillColor;
  let head = 0;

  while (head < queue.length) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;

    if (x > 0) {
      const left = idx - 1;
      if (cells[left] === targetColor) {
        cells[left] = fillColor;
        queue.push(left);
      }
    }
    if (x + 1 < width) {
      const right = idx + 1;
      if (cells[right] === targetColor) {
        cells[right] = fillColor;
        queue.push(right);
      }
    }
    if (y > 0) {
      const up = idx - width;
      if (cells[up] === targetColor) {
        cells[up] = fillColor;
        queue.push(up);
      }
    }
    if (y + 1 < height) {
      const down = idx + width;
      if (cells[down] === targetColor) {
        cells[down] = fillColor;
        queue.push(down);
      }
    }
  }
  return true;
}

export function floodFillGrid(
  grid: PixelGrid,
  startX: number,
  startY: number,
  fillColor: string | null,
  symmetry: SymmetryMode,
): PixelGrid {
  const seeds = getSymmetricPoints(
    startX,
    startY,
    grid.width,
    grid.height,
    symmetry,
  );
  const nextCells = grid.cells.slice();
  let changed = false;
  for (const seed of seeds) {
    if (
      floodFillSingleSeed(
        nextCells,
        grid.width,
        grid.height,
        seed.x,
        seed.y,
        fillColor,
      )
    ) {
      changed = true;
    }
  }
  return changed
    ? { width: grid.width, height: grid.height, cells: nextCells }
    : grid;
}

export function resizeGrid(
  grid: PixelGrid,
  newWidth: number,
  newHeight: number,
): PixelGrid {
  const w = clampGridDimension(newWidth);
  const h = clampGridDimension(newHeight);
  if (w === grid.width && h === grid.height) return grid;

  const cells = new Array<string | null>(w * h).fill(null);
  const copyW = Math.min(w, grid.width);
  const copyH = Math.min(h, grid.height);
  for (let y = 0; y < copyH; y += 1) {
    for (let x = 0; x < copyW; x += 1) {
      cells[y * w + x] = grid.cells[y * grid.width + x];
    }
  }
  return { width: w, height: h, cells };
}

type StarterSpriteDef = {
  id: StarterSpriteId;
  rows: readonly string[];
  legend: Record<string, string>;
};

export const STARTER_SPRITES: readonly StarterSpriteDef[] = [
  {
    id: 'heart',
    legend: {
      B: '#1d2b53',
      R: '#ff004d',
      P: '#ff77a8',
      W: '#fff1e8',
    },
    rows: [
      '................',
      '..BBBB....BBBB..',
      '.BRRRRB..BRRRRB.',
      'BRWWRRRBBRRRRRRB',
      'BRWRRRRRRRRRRRRB',
      'BRRRRRRRRRRRRRRB',
      'BRRRRRRRRRRRRPRB',
      'BRRRRRRRRRRRPRRB',
      '.BRRRRRRRRRPRRB.',
      '..BRRRRRRRPRRB..',
      '...BRRRRRPRRB...',
      '....BRRRPRRB....',
      '.....BRPRRB.....',
      '......BRRB......',
      '.......BB.......',
      '................',
    ],
  },
  {
    id: 'sword',
    legend: {
      B: '#1d2b53',
      L: '#fff1e8',
      S: '#c2c3c7',
      D: '#5f574f',
      G: '#ffa300',
      Y: '#ffec27',
      H: '#ab5236',
    },
    rows: [
      '............BBBB',
      '...........BLLSB',
      '..........BLLLSB',
      '.........BLLLSB.',
      '........BLLLSB..',
      '.......BLLLSB...',
      '..BB..BLLLSB....',
      '.BGYBBLLLSB.....',
      '..BGYBLLSB......',
      '...BGGGSB.......',
      '..BHHBGYB.......',
      '.BHHB.BGYB......',
      'BYYB...BB.......',
      'BYYB............',
      '.BB.............',
      '................',
    ],
  },
  {
    id: 'cat',
    legend: {
      B: '#17171a',
      O: '#ffa300',
      C: '#ffccaa',
      W: '#fff1e8',
      P: '#ff77a8',
      E: '#00e436',
    },
    rows: [
      '................',
      '..BB........BB..',
      '.BPPB......BPPB.',
      '.BOOBBBBBBBBOOB.',
      '.BOOOOOOOOOOOOB.',
      'BOOOOOOOOOOOOOOB',
      'BOOEBOOOOOOOBEOB',
      'BOOOBOOOOOOBOOOB',
      'BOOOOOOPOOOOOOOB',
      'BOOOOWWWWWBOOOOB',
      '.BOCCCCCCCCCCOB.',
      '..BBBBBBBBBBBB..',
      '..BOOOCCCCOOOB..',
      '..BOOOCCCCOOOB..',
      '...BBBBBBBBBB...',
      '................',
    ],
  },
  {
    id: 'mushroom',
    legend: {
      B: '#1d2b53',
      R: '#ff004d',
      W: '#fff1e8',
      C: '#ffccaa',
    },
    rows: [
      '.....BBBBBB.....',
      '...BBRRRRRRBB...',
      '..BRWWRRRRWWB...',
      '.BRWWWRRRWWWWRB.',
      '.BRWWRRRRRRWWRB.',
      'BRRRRRWWWRRRRRRB',
      'BRRRRWWWWWRRRRRB',
      'BRRRRRWWWRRRRRRB',
      'BRRRRRRRRRRRRRRB',
      '.BBBBBBBBBBBBBB.',
      '...BCCCCCCCCB...',
      '...BCBCCCCBCB...',
      '...BCCCCCCCCB...',
      '...BCCCCCCCCB...',
      '....BBBBBBBB....',
      '................',
    ],
  },
  {
    id: 'ghost',
    legend: {
      B: '#1d2b53',
      C: '#29adff',
      L: '#fff1e8',
      D: '#1d2b53',
    },
    rows: [
      '.....BBBBBB.....',
      '...BBCCCCCCBB...',
      '..BCCCCCCCCCCB..',
      '.BCCCCCCCCCCCCB.',
      '.BCLLCCCCCCLLCB.',
      'BCLDDCCCCCLDDCBB',
      'BCLDDCCCCCLDDCCB',
      'BCCLLCCCCCCLLCCB',
      'BCCCCCCCCCCCCCCB',
      'BCCCCCCCCCCCCCCB',
      'BCCCCCCCCCCCCCCB',
      'BCCCCCCCCCCCCCCB',
      'BCCBCCCCCCCCBCCB',
      'BCBB.BCCCCB.BBCB',
      '.BB...BBBB...BB.',
      '................',
    ],
  },
  {
    id: 'tree',
    legend: {
      B: '#1d2b53',
      G: '#008751',
      L: '#00e436',
      T: '#ab5236',
      Y: '#ffec27',
    },
    rows: [
      '.......YY.......',
      '......YYYY......',
      '.......YY.......',
      '......BGGB......',
      '.....BGLGGB.....',
      '....BGLLLGG.....',
      '.....BGGGGGB....',
      '...BBGLLLLGGBB..',
      '..BGLLGGGLLLGB..',
      '...BGGGGGGGGB...',
      '.BBGGLLLLLLGGBB.',
      'BGLLLLGGGGLLLLGB',
      '.BBBBBBBBBBBBBB.',
      '......BTTB......',
      '......BTTB......',
      '.....BBBBBB.....',
    ],
  },
];

export function decodeStarterSprite(id: StarterSpriteId): PixelGrid {
  const sprite =
    STARTER_SPRITES.find((s) => s.id === id) ?? STARTER_SPRITES[0];
  const height = sprite.rows.length;
  const width = sprite.rows[0]?.length ?? 16;
  const cells = new Array<string | null>(width * height).fill(null);

  for (let y = 0; y < height; y += 1) {
    const row = sprite.rows[y] ?? '';
    for (let x = 0; x < width; x += 1) {
      const ch = row[x];
      if (ch && ch !== '.' && sprite.legend[ch]) {
        cells[y * width + x] = sprite.legend[ch];
      }
    }
  }
  return { width, height, cells };
}

export function renderGridToCanvas(
  grid: PixelGrid,
  canvas: HTMLCanvasElement,
  options: {
    scale: number;
    background: 'transparent' | 'white';
    showGrid?: boolean;
  },
): void {
  const scale = Math.max(1, Math.round(options.scale));
  canvas.width = grid.width * scale;
  canvas.height = grid.height * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (options.background === 'white') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  for (let y = 0; y < grid.height; y += 1) {
    for (let x = 0; x < grid.width; x += 1) {
      const color = grid.cells[y * grid.width + x];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x * scale, y * scale, scale, scale);
    }
  }

  if (options.showGrid && scale >= 6) {
    ctx.save();
    ctx.strokeStyle = 'rgba(23, 23, 26, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 1; x < grid.width; x += 1) {
      const px = x * scale + 0.5;
      ctx.moveTo(px, 0);
      ctx.lineTo(px, canvas.height);
    }
    for (let y = 1; y < grid.height; y += 1) {
      const py = y * scale + 0.5;
      ctx.moveTo(0, py);
      ctx.lineTo(canvas.width, py);
    }
    ctx.stroke();
    ctx.restore();
  }
}
