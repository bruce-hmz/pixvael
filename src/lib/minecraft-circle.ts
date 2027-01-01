export type MinecraftShape = 'circle' | 'ellipse' | 'sphere' | 'dome';
export type CircleFillMode = 'thin' | 'thick' | 'filled' | 'ring';

export interface MinecraftBlockPreset {
  id: string;
  mcId: string;
  hex: string;
  borderHex: string;
  names: {
    en: string;
    ja: string;
    ko: string;
    es: string;
    'pt-BR': string;
    de: string;
    fr: string;
  };
}

export const MINECRAFT_CIRCLE_BLOCKS: MinecraftBlockPreset[] = [
  {
    id: 'stone-bricks',
    mcId: 'minecraft:stone_bricks',
    hex: '#7c7e80',
    borderHex: '#595b5d',
    names: {
      en: 'Stone Bricks',
      ja: '石レンガ',
      ko: '석재 벽돌',
      es: 'Ladrillos de piedra',
      'pt-BR': 'Tijolos de pedra',
      de: 'Steinziegel',
      fr: 'Pierre taillée',
    },
  },
  {
    id: 'quartz',
    mcId: 'minecraft:quartz_block',
    hex: '#ebe6df',
    borderHex: '#c8c0b4',
    names: {
      en: 'Quartz Block',
      ja: 'クォーツブロック',
      ko: '석영 블록',
      es: 'Bloque de cuarzo',
      'pt-BR': 'Bloco de quartzo',
      de: 'Quarzblock',
      fr: 'Bloc de quartz',
    },
  },
  {
    id: 'oak-planks',
    mcId: 'minecraft:oak_planks',
    hex: '#b38b52',
    borderHex: '#876434',
    names: {
      en: 'Oak Planks',
      ja: 'オークの板材',
      ko: '참나무 판자',
      es: 'Tablones de roble',
      'pt-BR': 'Tábuas de carvalho',
      de: 'Eichenholzbretter',
      fr: 'Planches de chêne',
    },
  },
  {
    id: 'deepslate-bricks',
    mcId: 'minecraft:deepslate_bricks',
    hex: '#46474b',
    borderHex: '#2b2c30',
    names: {
      en: 'Deepslate Bricks',
      ja: '深層岩レンガ',
      ko: '심층암 벽돌',
      es: 'Ladrillos de pizarra',
      'pt-BR': 'Tijolos de ardósia',
      de: 'Tiefenschieferziegel',
      fr: 'Ardoise des abîmes',
    },
  },
  {
    id: 'glass',
    mcId: 'minecraft:light_blue_stained_glass',
    hex: '#7cb8db',
    borderHex: '#4f8db3',
    names: {
      en: 'Stained Glass',
      ja: '色付きガラス',
      ko: '색유리',
      es: 'Cristal tintado',
      'pt-BR': 'Vidro tingido',
      de: 'Gefärbtes Glas',
      fr: 'Verre teinté',
    },
  },
  {
    id: 'copper',
    mcId: 'minecraft:cut_copper',
    hex: '#c06b4f',
    borderHex: '#8c4832',
    names: {
      en: 'Cut Copper',
      ja: '切り込み入りの銅',
      ko: '깎인 구리',
      es: 'Cobre cortado',
      'pt-BR': 'Cobre lapidado',
      de: 'Geschnittenes Kupfer',
      fr: 'Cuivre taillé',
    },
  },
  {
    id: 'prismarine',
    mcId: 'minecraft:prismarine_bricks',
    hex: '#5da694',
    borderHex: '#3c7769',
    names: {
      en: 'Prismarine Bricks',
      ja: 'プリズマリンレンガ',
      ko: '프리즈마린 벽돌',
      es: 'Ladrillos de prismarina',
      'pt-BR': 'Tijolos de prismarinho',
      de: 'Prismarinziegel',
      fr: 'Briques de prismarine',
    },
  },
  {
    id: 'obsidian',
    mcId: 'minecraft:obsidian',
    hex: '#281f38',
    borderHex: '#150f20',
    names: {
      en: 'Obsidian',
      ja: '黒曜石',
      ko: '흑요석',
      es: 'Obsidiana',
      'pt-BR': 'Obsidiana',
      de: 'Obsidian',
      fr: 'Obsidienne',
    },
  },
];

export interface CircleBlueprintOptions {
  shape: MinecraftShape;
  width: number;
  height: number;
  fillMode: CircleFillMode;
  thickness?: number;
}

export interface CircleLayer {
  layerNumber: number;
  width: number;
  height: number;
  cells: boolean[][];
  blockCount: number;
  stacks64: number;
  remainder: number;
  segments: number[];
}

export interface CircleBlueprint {
  shape: MinecraftShape;
  width: number;
  height: number;
  fillMode: CircleFillMode;
  thickness: number;
  isOddCenterX: boolean;
  isOddCenterY: boolean;
  layers: CircleLayer[];
  totalBlocks: number;
  totalStacks64: number;
  totalRemainder: number;
  shulkerBoxes: number;
}

export function clampDimension(value: number, min = 3, max = 64): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function isInsideEllipse(
  x: number,
  y: number,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
): boolean {
  if (rx <= 0 || ry <= 0) return false;
  const nx = (x - cx) / rx;
  const ny = (y - cy) / ry;
  return nx * nx + ny * ny <= 1 + 1e-9;
}

function isInsideSphere(
  x: number,
  y: number,
  z: number,
  cx: number,
  cy: number,
  cz: number,
  r: number,
): boolean {
  if (r <= 0) return false;
  const nx = (x - cx) / r;
  const ny = (y - cy) / r;
  const nz = (z - cz) / r;
  return nx * nx + ny * ny + nz * nz <= 1 + 1e-9;
}

export function extractTopQuadrantSegments(cells: boolean[][]): number[] {
  const height = cells.length;
  if (height === 0) return [];
  const width = cells[0].length;
  const halfH = Math.ceil(height / 2);
  const startX = Math.floor(width / 2);
  const segments: number[] = [];

  for (let y = 0; y < halfH; y += 1) {
    let run = 0;
    for (let x = startX; x < width; x += 1) {
      if (cells[y][x]) {
        run += 1;
      } else if (run > 0) {
        segments.push(run);
        run = 0;
      }
    }
    if (run > 0) {
      segments.push(run);
    }
  }
  return segments;
}

function countBlocks(cells: boolean[][]): number {
  let count = 0;
  for (let y = 0; y < cells.length; y += 1) {
    for (let x = 0; x < cells[y].length; x += 1) {
      if (cells[y][x]) count += 1;
    }
  }
  return count;
}

function build2DLayer(
  width: number,
  height: number,
  fillMode: CircleFillMode,
  thickness: number,
): boolean[][] {
  const cx = (width - 1) / 2;
  const cy = (height - 1) / 2;
  const rx = width / 2;
  const ry = height / 2;
  const innerRx = Math.max(0, rx - thickness);
  const innerRy = Math.max(0, ry - thickness);

  const cells: boolean[][] = Array.from({ length: height }, () =>
    Array.from({ length: width }, () => false),
  );

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const inside = isInsideEllipse(x, y, cx, cy, rx, ry);
      if (!inside) continue;

      if (fillMode === 'filled') {
        cells[y][x] = true;
      } else if (fillMode === 'ring') {
        cells[y][x] = !isInsideEllipse(x, y, cx, cy, innerRx, innerRy);
      } else if (fillMode === 'thin') {
        const hasOutside4 =
          !isInsideEllipse(x - 1, y, cx, cy, rx, ry) ||
          !isInsideEllipse(x + 1, y, cx, cy, rx, ry) ||
          !isInsideEllipse(x, y - 1, cx, cy, rx, ry) ||
          !isInsideEllipse(x, y + 1, cx, cy, rx, ry);
        cells[y][x] = hasOutside4;
      } else {
        // thick: 8-connected boundary check so there are no diagonal gaps
        let hasOutside8 = false;
        for (let dy = -1; dy <= 1 && !hasOutside8; dy += 1) {
          for (let dx = -1; dx <= 1; dx += 1) {
            if (dx === 0 && dy === 0) continue;
            if (!isInsideEllipse(x + dx, y + dy, cx, cy, rx, ry)) {
              hasOutside8 = true;
              break;
            }
          }
        }
        cells[y][x] = hasOutside8;
      }
    }
  }

  return cells;
}

function build3DLayers(
  diameter: number,
  fillMode: CircleFillMode,
  thickness: number,
  isDome: boolean,
): CircleLayer[] {
  const c = (diameter - 1) / 2;
  const r = diameter / 2;
  const innerR = Math.max(0, r - thickness);
  const startY = isDome ? Math.floor(diameter / 2) : 0;
  const layers: CircleLayer[] = [];

  for (let y = startY; y < diameter; y += 1) {
    const cells: boolean[][] = Array.from({ length: diameter }, () =>
      Array.from({ length: diameter }, () => false),
    );

    for (let z = 0; z < diameter; z += 1) {
      for (let x = 0; x < diameter; x += 1) {
        const inside = isInsideSphere(x, y, z, c, c, c, r);
        if (!inside) continue;

        if (fillMode === 'filled') {
          cells[z][x] = true;
        } else if (fillMode === 'ring') {
          cells[z][x] = !isInsideSphere(x, y, z, c, c, c, innerR);
        } else if (fillMode === 'thin') {
          const hasOutside6 =
            !isInsideSphere(x - 1, y, z, c, c, c, r) ||
            !isInsideSphere(x + 1, y, z, c, c, c, r) ||
            !isInsideSphere(x, y - 1, z, c, c, c, r) ||
            !isInsideSphere(x, y + 1, z, c, c, c, r) ||
            !isInsideSphere(x, y, z - 1, c, c, c, r) ||
            !isInsideSphere(x, y, z + 1, c, c, c, r);
          cells[z][x] = hasOutside6;
        } else {
          let hasOutside26 = false;
          for (let dy = -1; dy <= 1 && !hasOutside26; dy += 1) {
            for (let dz = -1; dz <= 1 && !hasOutside26; dz += 1) {
              for (let dx = -1; dx <= 1; dx += 1) {
                if (dx === 0 && dy === 0 && dz === 0) continue;
                if (!isInsideSphere(x + dx, y + dy, z + dz, c, c, c, r)) {
                  hasOutside26 = true;
                  break;
                }
              }
            }
          }
          cells[z][x] = hasOutside26;
        }
      }
    }

    const blockCount = countBlocks(cells);
    layers.push({
      layerNumber: layers.length + 1,
      width: diameter,
      height: diameter,
      cells,
      blockCount,
      stacks64: Math.floor(blockCount / 64),
      remainder: blockCount % 64,
      segments: extractTopQuadrantSegments(cells),
    });
  }

  return layers;
}

export function generateCircleBlueprint(
  options: CircleBlueprintOptions,
): CircleBlueprint {
  const width = clampDimension(options.width, 3, 64);
  const height =
    options.shape === 'ellipse'
      ? clampDimension(options.height, 3, 64)
      : width;
  const thickness = clampDimension(options.thickness ?? 2, 2, 12);

  let layers: CircleLayer[];
  if (options.shape === 'sphere' || options.shape === 'dome') {
    layers = build3DLayers(
      width,
      options.fillMode,
      thickness,
      options.shape === 'dome',
    );
  } else {
    const cells = build2DLayer(width, height, options.fillMode, thickness);
    const blockCount = countBlocks(cells);
    layers = [
      {
        layerNumber: 1,
        width,
        height,
        cells,
        blockCount,
        stacks64: Math.floor(blockCount / 64),
        remainder: blockCount % 64,
        segments: extractTopQuadrantSegments(cells),
      },
    ];
  }

  const totalBlocks = layers.reduce((sum, layer) => sum + layer.blockCount, 0);
  const totalStacks64 = Math.floor(totalBlocks / 64);
  const totalRemainder = totalBlocks % 64;
  const shulkerBoxes = Math.ceil(totalBlocks / (27 * 64));

  return {
    shape: options.shape,
    width,
    height,
    fillMode: options.fillMode,
    thickness,
    isOddCenterX: width % 2 === 1,
    isOddCenterY: height % 2 === 1,
    layers,
    totalBlocks,
    totalStacks64,
    totalRemainder,
    shulkerBoxes,
  };
}

export function buildCircleBlueprintCsv(blueprint: CircleBlueprint): string {
  const header = 'Layer,Width,Height,Blocks,Stacks64,Remainder,QuadrantSegments';
  const rows = blueprint.layers.map((layer) => {
    const seg = layer.segments.join(' ');
    return `${layer.layerNumber},${layer.width},${layer.height},${layer.blockCount},${layer.stacks64},${layer.remainder},"${seg}"`;
  });
  return [header, ...rows].join('\n');
}
