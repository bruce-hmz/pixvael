// Filet crochet domain engine: 3-dc / 4-dc mesh math, built-in 5x7 filet font,
// Otsu auto-thresholding for image-to-filet conversion, starter templates, and
// bottom-up RS/WS written row instructions. Zero runtime dependencies.

export type FiletMeshType = '3dc' | '4dc';

export type FiletGrid = {
  width: number;
  height: number;
  /** 0 = open mesh (empty square), 1 = solid block (filled square) */
  cells: Uint8Array;
};

export type FiletStats = {
  width: number;
  height: number;
  totalSquares: number;
  solidBlocks: number;
  openMeshes: number;
  foundationChain: number;
  turningChainOpen: number;
  turningChainSolid: number;
  totalDoubleCrochets: number;
  estimatedThreadMeters: number;
  estimatedWidthCm: number;
  estimatedHeightCm: number;
};

// Crisp 5x7 uppercase/numeric bitmap glyphs tuned for filet crochet readability.
// '#' = solid square, '.' = open square.
const FILET_FONT_5X7: Record<string, string[]> = {
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  C: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  G: ['.####', '#....', '#....', '#.###', '#...#', '#...#', '.###.'],
  H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  I: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '#####'],
  J: ['..###', '...#.', '...#.', '...#.', '#..#.', '#..#.', '.##..'],
  K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '##.##', '#...#'],
  X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
  Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
  '0': ['.###.', '#..##', '#.#.#', '#.#.#', '##..#', '#...#', '.###.'],
  '1': ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '#####'],
  '2': ['.###.', '#...#', '....#', '..##.', '.#...', '#....', '#####'],
  '3': ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
  '4': ['#...#', '#...#', '#...#', '#####', '....#', '....#', '....#'],
  '5': ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  '6': ['.###.', '#....', '####.', '#...#', '#...#', '#...#', '.###.'],
  '7': ['#####', '....#', '...#.', '..#..', '.#...', '.#...', '.#...'],
  '8': ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  '9': ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
  '&': ['.##..', '#..#.', '.##..', '.###.', '#..#.', '#..#.', '.##.#'],
  '-': ['.....', '.....', '.....', '#####', '.....', '.....', '.....'],
  '!': ['..#..', '..#..', '..#..', '..#..', '..#..', '.....', '..#..'],
  '♥': ['.#.#.', '#####', '#####', '#####', '.###.', '..#..', '.....'],
  ' ': ['...', '...', '...', '...', '...', '...', '...'],
};

export function createEmptyFiletGrid(width: number, height: number, fill: 0 | 1 = 0): FiletGrid {
  const w = Math.max(5, Math.min(100, Math.round(width)));
  const h = Math.max(5, Math.min(100, Math.round(height)));
  const cells = new Uint8Array(w * h);
  if (fill === 1) cells.fill(1);
  return { width: w, height: h, cells };
}

/**
 * Renders any short name or phrase into a crisp filet crochet chart with
 * optional decorative border frame and open/solid polarity.
 */
export function renderTextToFiletGrid(params: {
  text: string;
  padding?: number;
  addBorderFrame?: boolean;
  invert?: boolean;
}): FiletGrid {
  const cleaned = (params.text || 'HOME')
    .toUpperCase()
    .replace(/<3/g, '♥')
    .slice(0, 14);
  const chars = [...cleaned].map((ch) => FILET_FONT_5X7[ch] ?? FILET_FONT_5X7[' ']);
  const pad = Math.max(1, Math.min(6, Math.round(params.padding ?? 2)));
  const frameOffset = params.addBorderFrame ? 2 : 0;

  let glyphWidth = 0;
  chars.forEach((rows, idx) => {
    glyphWidth += rows[0].length + (idx < chars.length - 1 ? 1 : 0);
  });
  const glyphHeight = 7;

  const width = Math.max(11, glyphWidth + (pad + frameOffset) * 2);
  const height = glyphHeight + (pad + frameOffset) * 2;
  const cells = new Uint8Array(width * height);

  let cursorX = pad + frameOffset;
  const startY = pad + frameOffset;
  for (const glyph of chars) {
    for (let gy = 0; gy < glyph.length; gy++) {
      const rowStr = glyph[gy];
      for (let gx = 0; gx < rowStr.length; gx++) {
        if (rowStr[gx] === '#') {
          cells[(startY + gy) * width + (cursorX + gx)] = 1;
        }
      }
    }
    cursorX += glyph[0].length + 1;
  }

  if (params.addBorderFrame) {
    for (let x = 0; x < width; x++) {
      cells[x] = 1;
      cells[(height - 1) * width + x] = 1;
    }
    for (let y = 0; y < height; y++) {
      cells[y * width] = 1;
      cells[y * width + (width - 1)] = 1;
    }
  }

  if (params.invert) {
    for (let i = 0; i < cells.length; i++) {
      cells[i] = cells[i] === 1 ? 0 : 1;
    }
  }

  return { width, height, cells };
}

/** Standard Otsu automatic luminance threshold (0..255) for crisp silhouette charts */
export function computeOtsuThreshold(rgba: Uint8ClampedArray): number {
  const hist = new Int32Array(256);
  let total = 0;
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] < 128) continue;
    const lum = Math.round(0.299 * rgba[i] + 0.587 * rgba[i + 1] + 0.114 * rgba[i + 2]);
    hist[Math.max(0, Math.min(255, lum))]++;
    total++;
  }
  if (total === 0) return 128;

  let sumAll = 0;
  for (let t = 0; t < 256; t++) sumAll += t * hist[t];

  let sumB = 0;
  let wB = 0;
  let maxBetween = -1;
  let bestThreshold = 128;

  for (let t = 0; t < 256; t++) {
    wB += hist[t];
    if (wB === 0) continue;
    const wF = total - wB;
    if (wF === 0) break;
    sumB += t * hist[t];
    const mB = sumB / wB;
    const mF = (sumAll - sumB) / wF;
    const between = wB * wF * (mB - mF) * (mB - mF);
    if (between > maxBetween) {
      maxBetween = between;
      bestThreshold = t;
    }
  }
  return bestThreshold;
}

/** Converts an RGBA pixel buffer (already resampled to target grid size) into a binary filet mesh */
export function imageRgbaToFiletGrid(params: {
  rgba: Uint8ClampedArray;
  width: number;
  height: number;
  threshold: number;
  invert?: boolean;
}): FiletGrid {
  const { rgba, width, height, threshold, invert = false } = params;
  if (width <= 0 || height <= 0) {
    throw new RangeError(`Invalid filet grid dimensions: ${width}x${height}`);
  }
  if (rgba.length !== width * height * 4) {
    throw new RangeError(`RGBA length ${rgba.length} does not match ${width}x${height}`);
  }
  const cells = new Uint8Array(width * height);
  for (let i = 0; i < width * height; i++) {
    const a = rgba[i * 4 + 3];
    if (a < 128) {
      cells[i] = invert ? 1 : 0;
      continue;
    }
    const lum = 0.299 * rgba[i * 4] + 0.587 * rgba[i * 4 + 1] + 0.114 * rgba[i * 4 + 2];
    const isSolid = lum <= threshold;
    cells[i] = (invert ? !isSolid : isSolid) ? 1 : 0;
  }
  return { width, height, cells };
}

export type FiletTemplateId = 'heart' | 'star' | 'rose' | 'home' | 'blank';

export function createFiletTemplate(template: FiletTemplateId): FiletGrid {
  if (template === 'home') {
    return renderTextToFiletGrid({ text: 'HOME', padding: 2, addBorderFrame: true });
  }
  if (template === 'blank') {
    return createEmptyFiletGrid(25, 25, 0);
  }
  if (template === 'heart') {
    const rows = [
      '.........................',
      '.#######################.',
      '.#.....................#.',
      '.#....#####...#####....#.',
      '.#...#######.#######...#.',
      '.#..#################..#.',
      '.#..#################..#.',
      '.#..#################..#.',
      '.#...###############...#.',
      '.#....#############....#.',
      '.#.....###########.....#.',
      '.#......#########......#.',
      '.#.......#######.......#.',
      '.#........#####........#.',
      '.#.........###.........#.',
      '.#..........#..........#.',
      '.#.....................#.',
      '.#######################.',
      '.........................',
    ];
    return parseAsciiFilet(rows);
  }
  if (template === 'star') {
    const rows = [
      '.......................',
      '.#####################.',
      '.#...................#.',
      '.#.........#.........#.',
      '.#........###........#.',
      '.#........###........#.',
      '.#.......#####.......#.',
      '.#.#################.#.',
      '.#...#############...#.',
      '.#.....#########.....#.',
      '.#......#######......#.',
      '.#.....####.####.....#.',
      '.#....###.....###....#.',
      '.#...##.........##...#.',
      '.#...................#.',
      '.#####################.',
      '.......................',
    ];
    return parseAsciiFilet(rows);
  }
  // Minimal classic rose motif for filet runners
  const rows = [
    '.......................',
    '.#####################.',
    '.#...................#.',
    '.#.......#####.......#.',
    '.#.....##.###.##.....#.',
    '.#....#.##...##.#....#.',
    '.#....#.#.###.#.#....#.',
    '.#.....#..###..#.....#.',
    '.#......#######......#.',
    '.#........###........#.',
    '.#.....##..#..##.....#.',
    '.#....####.#.####....#.',
    '.#.....##..#..##.....#.',
    '.#.........#.........#.',
    '.#........###........#.',
    '.#...................#.',
    '.#####################.',
    '.......................',
  ];
  return parseAsciiFilet(rows);
}

function parseAsciiFilet(rows: string[]): FiletGrid {
  const height = rows.length;
  const width = rows[0].length;
  const cells = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      cells[y * width + x] = rows[y][x] === '#' ? 1 : 0;
    }
  }
  return { width, height, cells };
}

/**
 * Computes exact foundation chain, turning chain, double-crochet count,
 * and finished dimensions for 3-dc (2 sts/mesh) or 4-dc (3 sts/mesh) filet crochet.
 */
export function calculateFiletStats(grid: FiletGrid, meshType: FiletMeshType): FiletStats {
  const stepPerSquare = meshType === '3dc' ? 2 : 3;
  let solidBlocks = 0;
  let openMeshes = 0;
  for (let i = 0; i < grid.cells.length; i++) {
    if (grid.cells[i] === 1) solidBlocks++;
    else openMeshes++;
  }
  // Each row starts with 1 anchor dc, then each solid square adds `stepPerSquare` dcs
  // while each open mesh adds 1 dc (plus 1 or 2 chains).
  const totalDoubleCrochets =
    grid.height + solidBlocks * stepPerSquare + openMeshes;
  const foundationChain = grid.width * stepPerSquare + 1;
  const turningChainOpen = meshType === '3dc' ? 4 : 5;
  const turningChainSolid = 3;

  // Approximate #10 cotton crochet thread consumption (~0.028m per dc + chain allowance)
  const totalChains = openMeshes * (stepPerSquare - 1) + foundationChain;
  const estimatedThreadMeters = Math.max(
    5,
    Math.round((totalDoubleCrochets * 0.028 + totalChains * 0.011) * 10) / 10,
  );

  // Typical #10 thread + 1.75mm hook gauge: ~0.65cm per 3-dc square, ~0.85cm per 4-dc square
  const cmPerSquare = meshType === '3dc' ? 0.65 : 0.85;
  return {
    width: grid.width,
    height: grid.height,
    totalSquares: grid.width * grid.height,
    solidBlocks,
    openMeshes,
    foundationChain,
    turningChainOpen,
    turningChainSolid,
    totalDoubleCrochets,
    estimatedThreadMeters,
    estimatedWidthCm: Math.round(grid.width * cmPerSquare * 10) / 10,
    estimatedHeightCm: Math.round(grid.height * cmPerSquare * 10) / 10,
  };
}

/**
 * Generates authentic bottom-up filet crochet written instructions.
 * Odd rows (Row 1, 3, ...) are worked Right Side right-to-left (←).
 * Even rows (Row 2, 4, ...) are worked Wrong Side left-to-right (→).
 */
export function generateFiletRowInstructions(
  grid: FiletGrid,
  meshType: FiletMeshType,
): string[] {
  const step = meshType === '3dc' ? 2 : 3;
  const rows: string[] = [];

  for (let rowNum = 1; rowNum <= grid.height; rowNum++) {
    const y = grid.height - rowNum;
    const isRS = rowNum % 2 === 1;
    const runs: string[] = [];
    let current = -1;
    let runLen = 0;
    let rowSolid = 0;
    let rowOpen = 0;

    const pushRun = () => {
      if (runLen <= 0) return;
      runs.push(`${runLen} ${current === 1 ? 'solid' : 'open'}`);
    };

    for (let colStep = 0; colStep < grid.width; colStep++) {
      const x = isRS ? grid.width - 1 - colStep : colStep;
      const val = grid.cells[y * grid.width + x];
      if (val === 1) rowSolid++;
      else rowOpen++;
      if (val === current) {
        runLen++;
      } else {
        pushRun();
        current = val;
        runLen = 1;
      }
    }
    pushRun();
    const rowDc = 1 + rowSolid * step + rowOpen;
    rows.push(
      `Row ${rowNum} (${isRS ? 'RS ←' : 'WS →'}): ${runs.join(', ')} [${rowDc} dc]`,
    );
  }
  return rows;
}

export function buildFiletPatternTxt(grid: FiletGrid, meshType: FiletMeshType): string {
  const stats = calculateFiletStats(grid, meshType);
  const rows = generateFiletRowInstructions(grid, meshType);
  const meshDesc =
    meshType === '3dc'
      ? '3-dc classic mesh (open = ch 1, skip 1, dc; solid = 2 dc in next 2 sts)'
      : '4-dc airy mesh (open = ch 2, skip 2, dc; solid = 3 dc in next 3 sts)';
  const firstSquareIsSolid = grid.cells[(grid.height - 1) * grid.width + (grid.width - 1)] === 1;
  const startChain =
    stats.foundationChain + (firstSquareIsSolid ? 2 : meshType === '3dc' ? 3 : 4);

  return [
    'PIXVAEL FILET CROCHET PATTERN',
    `Grid: ${grid.width} squares wide x ${grid.height} rows tall (${stats.totalSquares} squares)`,
    `Mesh style: ${meshDesc}`,
    `Foundation chain: Ch ${stats.foundationChain} (+ ${firstSquareIsSolid ? '2' : meshType === '3dc' ? '3' : '4'} turning ch = ${startChain} total chains to start Row 1)`,
    `Totals: ${stats.solidBlocks} solid blocks, ${stats.openMeshes} open meshes, ~${stats.totalDoubleCrochets} dc (~${stats.estimatedThreadMeters} m of #10 cotton thread)`,
    '',
    'ROW-BY-ROW INSTRUCTIONS (worked bottom-up):',
    ...rows,
  ].join('\n');
}
