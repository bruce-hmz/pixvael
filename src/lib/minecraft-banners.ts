export type MinecraftDyeId =
  | 'white'
  | 'light_gray'
  | 'gray'
  | 'black'
  | 'brown'
  | 'red'
  | 'orange'
  | 'yellow'
  | 'lime'
  | 'green'
  | 'cyan'
  | 'light_blue'
  | 'blue'
  | 'purple'
  | 'magenta'
  | 'pink';

export type MinecraftDye = {
  id: MinecraftDyeId;
  name: string;
  hex: string;
  /** Official legacy Java Edition color index (0-15) used in <=1.20.4 NBT. */
  legacyIndex: number;
};

export const MINECRAFT_DYES: MinecraftDye[] = [
  { id: 'white', name: 'White', hex: '#F9FFFE', legacyIndex: 0 },
  { id: 'light_gray', name: 'Light Gray', hex: '#9D9D97', legacyIndex: 8 },
  { id: 'gray', name: 'Gray', hex: '#474F52', legacyIndex: 7 },
  { id: 'black', name: 'Black', hex: '#1D1D21', legacyIndex: 15 },
  { id: 'brown', name: 'Brown', hex: '#835432', legacyIndex: 12 },
  { id: 'red', name: 'Red', hex: '#B02E26', legacyIndex: 14 },
  { id: 'orange', name: 'Orange', hex: '#F9801D', legacyIndex: 1 },
  { id: 'yellow', name: 'Yellow', hex: '#FED83D', legacyIndex: 4 },
  { id: 'lime', name: 'Lime', hex: '#80C71F', legacyIndex: 5 },
  { id: 'green', name: 'Green', hex: '#5E7C16', legacyIndex: 13 },
  { id: 'cyan', name: 'Cyan', hex: '#169C9C', legacyIndex: 9 },
  { id: 'light_blue', name: 'Light Blue', hex: '#3AB3DA', legacyIndex: 3 },
  { id: 'blue', name: 'Blue', hex: '#3C44AA', legacyIndex: 11 },
  { id: 'purple', name: 'Purple', hex: '#8932B8', legacyIndex: 10 },
  { id: 'magenta', name: 'Magenta', hex: '#C74EBD', legacyIndex: 2 },
  { id: 'pink', name: 'Pink', hex: '#F38BAA', legacyIndex: 6 },
];

export const DYE_BY_ID: Record<MinecraftDyeId, MinecraftDye> = Object.fromEntries(
  MINECRAFT_DYES.map((dye) => [dye.id, dye]),
) as Record<MinecraftDyeId, MinecraftDye>;

export type BannerPatternId =
  | 'stripe_top'
  | 'stripe_bottom'
  | 'stripe_left'
  | 'stripe_right'
  | 'stripe_center'
  | 'stripe_middle'
  | 'stripe_downright'
  | 'stripe_downleft'
  | 'cross'
  | 'straight_cross'
  | 'half_horizontal'
  | 'half_horizontal_bottom'
  | 'half_vertical'
  | 'square_top_left'
  | 'square_bottom_right'
  | 'border';

export type BannerPatternMeta = {
  id: BannerPatternId;
  /** Java 1.20.5+ pattern identifier (without minecraft: prefix). */
  javaId: BannerPatternId;
  /** Legacy Java <=1.20.4 short pattern code. */
  legacyCode: string;
  /** Official Loom UI name shown to players in Minecraft. */
  loomName: string;
  /** Short plain-English description of the shape. */
  shortLabel: string;
};

export const BANNER_PATTERNS: Record<BannerPatternId, BannerPatternMeta> = {
  stripe_top: {
    id: 'stripe_top',
    javaId: 'stripe_top',
    legacyCode: 'ts',
    loomName: 'Chief (Top Stripe)',
    shortLabel: 'Top bar',
  },
  stripe_bottom: {
    id: 'stripe_bottom',
    javaId: 'stripe_bottom',
    legacyCode: 'bs',
    loomName: 'Base (Bottom Stripe)',
    shortLabel: 'Bottom bar',
  },
  stripe_left: {
    id: 'stripe_left',
    javaId: 'stripe_left',
    legacyCode: 'ls',
    loomName: 'Pale Dexter (Left Stripe)',
    shortLabel: 'Left bar',
  },
  stripe_right: {
    id: 'stripe_right',
    javaId: 'stripe_right',
    legacyCode: 'rs',
    loomName: 'Pale Sinister (Right Stripe)',
    shortLabel: 'Right bar',
  },
  stripe_center: {
    id: 'stripe_center',
    javaId: 'stripe_center',
    legacyCode: 'cs',
    loomName: 'Pale (Center Vertical)',
    shortLabel: 'Center vertical',
  },
  stripe_middle: {
    id: 'stripe_middle',
    javaId: 'stripe_middle',
    legacyCode: 'ms',
    loomName: 'Fess (Center Horizontal)',
    shortLabel: 'Middle bar',
  },
  stripe_downright: {
    id: 'stripe_downright',
    javaId: 'stripe_downright',
    legacyCode: 'drs',
    loomName: 'Bend (Top-Left to Bottom-Right)',
    shortLabel: 'Diagonal \\',
  },
  stripe_downleft: {
    id: 'stripe_downleft',
    javaId: 'stripe_downleft',
    legacyCode: 'dls',
    loomName: 'Bend Sinister (Top-Right to Bottom-Left)',
    shortLabel: 'Diagonal /',
  },
  cross: {
    id: 'cross',
    javaId: 'cross',
    legacyCode: 'cr',
    loomName: 'Saltire (X Cross)',
    shortLabel: 'Diagonal X',
  },
  straight_cross: {
    id: 'straight_cross',
    javaId: 'straight_cross',
    legacyCode: 'sc',
    loomName: 'Cross (+)',
    shortLabel: 'Straight +',
  },
  half_horizontal: {
    id: 'half_horizontal',
    javaId: 'half_horizontal',
    legacyCode: 'hh',
    loomName: 'Per Fess (Top Half)',
    shortLabel: 'Top half',
  },
  half_horizontal_bottom: {
    id: 'half_horizontal_bottom',
    javaId: 'half_horizontal_bottom',
    legacyCode: 'hhb',
    loomName: 'Per Fess Inverted (Bottom Half)',
    shortLabel: 'Bottom half',
  },
  half_vertical: {
    id: 'half_vertical',
    javaId: 'half_vertical',
    legacyCode: 'vh',
    loomName: 'Per Pale (Left Half)',
    shortLabel: 'Left half',
  },
  square_top_left: {
    id: 'square_top_left',
    javaId: 'square_top_left',
    legacyCode: 'tl',
    loomName: 'Chief Dexter Canton (Top-Left Square)',
    shortLabel: 'Top-left corner',
  },
  square_bottom_right: {
    id: 'square_bottom_right',
    javaId: 'square_bottom_right',
    legacyCode: 'br',
    loomName: 'Base Sinister Canton (Bottom-Right Square)',
    shortLabel: 'Bottom-right corner',
  },
  border: {
    id: 'border',
    javaId: 'border',
    legacyCode: 'bo',
    loomName: 'Bordure (Border)',
    shortLabel: 'Outer border',
  },
};

export type BannerStepSpec = {
  pattern: BannerPatternId;
  role: 'fg' | 'bg';
};

export type BannerGlyph = {
  char: string;
  category: 'letter' | 'digit' | 'symbol';
  steps: BannerStepSpec[];
};

const fg = (pattern: BannerPatternId): BannerStepSpec => ({ pattern, role: 'fg' });
const bg = (pattern: BannerPatternId): BannerStepSpec => ({ pattern, role: 'bg' });

// 全部字母、数字与符号均严格控制在 <=6 层原版织布机规则内，无需任何稀缺旗帜图案物品。
export const BANNER_GLYPHS: BannerGlyph[] = [
  { char: 'A', category: 'letter', steps: [fg('stripe_right'), fg('stripe_left'), fg('stripe_middle'), fg('stripe_top'), bg('border')] },
  { char: 'B', category: 'letter', steps: [fg('stripe_right'), fg('stripe_bottom'), fg('stripe_top'), fg('stripe_middle'), bg('border'), fg('stripe_left')] },
  { char: 'C', category: 'letter', steps: [fg('stripe_top'), fg('stripe_bottom'), fg('stripe_left'), bg('border')] },
  { char: 'D', category: 'letter', steps: [fg('stripe_right'), fg('stripe_bottom'), fg('stripe_top'), bg('border'), fg('stripe_left')] },
  { char: 'E', category: 'letter', steps: [fg('stripe_left'), fg('stripe_top'), fg('stripe_middle'), fg('stripe_bottom'), bg('border')] },
  { char: 'F', category: 'letter', steps: [fg('stripe_middle'), fg('stripe_top'), fg('stripe_left'), bg('border')] },
  { char: 'G', category: 'letter', steps: [fg('stripe_right'), bg('half_horizontal'), fg('stripe_bottom'), fg('stripe_left'), fg('stripe_top'), bg('border')] },
  { char: 'H', category: 'letter', steps: [fg('stripe_middle'), fg('stripe_left'), fg('stripe_right'), bg('border')] },
  { char: 'I', category: 'letter', steps: [fg('stripe_center'), fg('stripe_top'), fg('stripe_bottom'), bg('border')] },
  { char: 'J', category: 'letter', steps: [fg('stripe_left'), bg('half_horizontal'), fg('stripe_bottom'), fg('stripe_right'), bg('border')] },
  { char: 'K', category: 'letter', steps: [fg('cross'), bg('half_vertical'), fg('stripe_left'), bg('border')] },
  { char: 'L', category: 'letter', steps: [fg('stripe_bottom'), fg('stripe_left'), bg('border')] },
  { char: 'M', category: 'letter', steps: [fg('cross'), bg('half_horizontal_bottom'), fg('stripe_left'), fg('stripe_right'), bg('border')] },
  { char: 'N', category: 'letter', steps: [fg('stripe_left'), fg('stripe_right'), fg('stripe_downright'), bg('border')] },
  { char: 'O', category: 'letter', steps: [fg('stripe_left'), fg('stripe_right'), fg('stripe_top'), fg('stripe_bottom'), bg('border')] },
  { char: 'P', category: 'letter', steps: [fg('stripe_right'), bg('half_horizontal_bottom'), fg('stripe_top'), fg('stripe_middle'), fg('stripe_left'), bg('border')] },
  { char: 'Q', category: 'letter', steps: [fg('stripe_left'), fg('stripe_right'), fg('stripe_top'), fg('stripe_bottom'), fg('square_bottom_right'), bg('border')] },
  { char: 'R', category: 'letter', steps: [fg('stripe_right'), bg('half_horizontal_bottom'), fg('stripe_top'), fg('stripe_downright'), fg('stripe_left'), bg('border')] },
  { char: 'S', category: 'letter', steps: [fg('stripe_bottom'), fg('stripe_top'), fg('stripe_downright'), bg('border')] },
  { char: 'T', category: 'letter', steps: [fg('stripe_top'), fg('stripe_center'), bg('border')] },
  { char: 'U', category: 'letter', steps: [fg('stripe_left'), fg('stripe_right'), fg('stripe_bottom'), bg('border')] },
  { char: 'V', category: 'letter', steps: [fg('stripe_left'), fg('stripe_downleft'), bg('border')] },
  { char: 'W', category: 'letter', steps: [fg('cross'), bg('half_horizontal'), fg('stripe_left'), fg('stripe_right'), bg('border')] },
  { char: 'X', category: 'letter', steps: [fg('cross'), bg('border')] },
  { char: 'Y', category: 'letter', steps: [fg('stripe_downright'), bg('half_horizontal_bottom'), fg('stripe_downleft'), bg('border')] },
  { char: 'Z', category: 'letter', steps: [fg('stripe_top'), fg('stripe_bottom'), fg('stripe_downleft'), bg('border')] },
  { char: '0', category: 'digit', steps: [fg('stripe_left'), fg('stripe_right'), fg('stripe_top'), fg('stripe_bottom'), fg('stripe_downleft'), bg('border')] },
  { char: '1', category: 'digit', steps: [fg('square_top_left'), fg('stripe_center'), fg('stripe_bottom'), bg('border')] },
  { char: '2', category: 'digit', steps: [fg('stripe_top'), fg('stripe_right'), bg('half_horizontal_bottom'), fg('stripe_downleft'), fg('stripe_bottom'), bg('border')] },
  { char: '3', category: 'digit', steps: [fg('stripe_top'), fg('stripe_middle'), fg('stripe_bottom'), fg('stripe_right'), bg('border')] },
  { char: '4', category: 'digit', steps: [fg('stripe_left'), bg('half_horizontal_bottom'), fg('stripe_middle'), fg('stripe_right'), bg('border')] },
  { char: '5', category: 'digit', steps: [fg('stripe_left'), bg('half_horizontal_bottom'), fg('stripe_top'), fg('stripe_downright'), fg('stripe_bottom'), bg('border')] },
  { char: '6', category: 'digit', steps: [fg('stripe_right'), bg('half_horizontal'), fg('stripe_middle'), fg('stripe_bottom'), fg('stripe_left'), bg('border')] },
  { char: '7', category: 'digit', steps: [fg('stripe_top'), fg('stripe_downleft'), bg('border')] },
  { char: '8', category: 'digit', steps: [fg('stripe_left'), fg('stripe_right'), fg('stripe_top'), fg('stripe_middle'), fg('stripe_bottom'), bg('border')] },
  { char: '9', category: 'digit', steps: [fg('stripe_left'), bg('half_horizontal_bottom'), fg('stripe_top'), fg('stripe_middle'), fg('stripe_right'), bg('border')] },
  { char: '-', category: 'symbol', steps: [fg('stripe_middle'), bg('border')] },
  { char: '+', category: 'symbol', steps: [fg('straight_cross'), bg('border')] },
  { char: '?', category: 'symbol', steps: [fg('stripe_top'), fg('stripe_right'), bg('half_horizontal_bottom'), fg('stripe_downleft'), bg('border')] },
  { char: ' ', category: 'symbol', steps: [] },
];

export const GLYPH_BY_CHAR: Record<string, BannerGlyph> = Object.fromEntries(
  BANNER_GLYPHS.map((glyph) => [glyph.char, glyph]),
);

export type ResolvedBannerLayer = {
  pattern: BannerPatternId;
  color: MinecraftDyeId;
  hex: string;
  loomName: string;
  shortLabel: string;
  legacyCode: string;
};

export function normalizeBannerWord(input: string, maxLength = 20): string {
  const upper = input.toUpperCase();
  let result = '';
  for (const ch of upper) {
    if (ch in GLYPH_BY_CHAR) {
      result += ch;
      if (result.length >= maxLength) break;
    }
  }
  return result;
}

export function resolveBannerLayers(
  char: string,
  fgColor: MinecraftDyeId,
  bgColor: MinecraftDyeId,
): ResolvedBannerLayer[] {
  const glyph = GLYPH_BY_CHAR[char.toUpperCase()];
  if (!glyph) return [];
  return glyph.steps.map((step) => {
    const color = step.role === 'fg' ? fgColor : bgColor;
    const meta = BANNER_PATTERNS[step.pattern];
    return {
      pattern: step.pattern,
      color,
      hex: DYE_BY_ID[color].hex,
      loomName: meta.loomName,
      shortLabel: meta.shortLabel,
      legacyCode: meta.legacyCode,
    };
  });
}

export type BannerWordMaterials = {
  bannerCount: number;
  baseColor: MinecraftDyeId;
  woolCount: number;
  stickCount: number;
  dyeCounts: { color: MinecraftDyeId; name: string; hex: string; count: number }[];
  totalSteps: number;
};

export function calculateWordMaterials(
  text: string,
  fgColor: MinecraftDyeId,
  bgColor: MinecraftDyeId,
): BannerWordMaterials {
  const normalized = normalizeBannerWord(text);
  const counts = new Map<MinecraftDyeId, number>();
  let totalSteps = 0;

  for (const ch of normalized) {
    const layers = resolveBannerLayers(ch, fgColor, bgColor);
    totalSteps += layers.length;
    for (const layer of layers) {
      counts.set(layer.color, (counts.get(layer.color) ?? 0) + 1);
    }
  }

  const dyeCounts = Array.from(counts.entries())
    .map(([color, count]) => ({
      color,
      name: DYE_BY_ID[color].name,
      hex: DYE_BY_ID[color].hex,
      count,
    }))
    .sort((a, b) => b.count - a.count);

  const bannerCount = normalized.length;
  return {
    bannerCount,
    baseColor: bgColor,
    woolCount: bannerCount * 6,
    stickCount: bannerCount,
    dyeCounts,
    totalSteps,
  };
}

export type GiveCommandFormat = '1.20.5+' | 'legacy';

export function buildBannerGiveCommand(
  char: string,
  fgColor: MinecraftDyeId,
  bgColor: MinecraftDyeId,
  format: GiveCommandFormat = '1.20.5+',
): string {
  const layers = resolveBannerLayers(char, fgColor, bgColor);
  if (layers.length === 0) {
    return `/give @p minecraft:${bgColor}_banner 1`;
  }
  if (format === 'legacy') {
    const patterns = layers
      .map((layer) => `{Pattern:"${layer.legacyCode}",Color:${DYE_BY_ID[layer.color].legacyIndex}}`)
      .join(',');
    return `/give @p minecraft:${bgColor}_banner{BlockEntityTag:{Patterns:[${patterns}]}} 1`;
  }
  const patterns = layers
    .map((layer) => `{pattern:"minecraft:${layer.pattern}",color:"${layer.color}"}`)
    .join(',');
  return `/give @p minecraft:${bgColor}_banner[minecraft:banner_patterns=[${patterns}]] 1`;
}

// 20x40 标准 Minecraft 旗帜正面的几何路径，供 SVG 与 Canvas 共用。
export type BannerSvgShape =
  | { kind: 'rect'; x: number; y: number; w: number; h: number }
  | { kind: 'polygon'; points: string }
  | { kind: 'border'; thickness: number };

export function patternShapes20x40(pattern: BannerPatternId): BannerSvgShape[] {
  switch (pattern) {
    case 'stripe_top':
      return [{ kind: 'rect', x: 0, y: 0, w: 20, h: 10 }];
    case 'stripe_bottom':
      return [{ kind: 'rect', x: 0, y: 30, w: 20, h: 10 }];
    case 'stripe_left':
      return [{ kind: 'rect', x: 0, y: 0, w: 6, h: 40 }];
    case 'stripe_right':
      return [{ kind: 'rect', x: 14, y: 0, w: 6, h: 40 }];
    case 'stripe_center':
      return [{ kind: 'rect', x: 7, y: 0, w: 6, h: 40 }];
    case 'stripe_middle':
      return [{ kind: 'rect', x: 0, y: 16, w: 20, h: 8 }];
    case 'stripe_downright':
      return [{ kind: 'polygon', points: '0,0 5,0 20,32 20,40 15,40 0,8' }];
    case 'stripe_downleft':
      return [{ kind: 'polygon', points: '15,0 20,0 20,8 5,40 0,40 0,32' }];
    case 'cross':
      return [
        { kind: 'polygon', points: '0,0 5,0 20,32 20,40 15,40 0,8' },
        { kind: 'polygon', points: '15,0 20,0 20,8 5,40 0,40 0,32' },
      ];
    case 'straight_cross':
      return [
        { kind: 'rect', x: 7, y: 0, w: 6, h: 40 },
        { kind: 'rect', x: 0, y: 16, w: 20, h: 8 },
      ];
    case 'half_horizontal':
      return [{ kind: 'rect', x: 0, y: 0, w: 20, h: 20 }];
    case 'half_horizontal_bottom':
      return [{ kind: 'rect', x: 0, y: 20, w: 20, h: 20 }];
    case 'half_vertical':
      return [{ kind: 'rect', x: 0, y: 0, w: 10, h: 40 }];
    case 'square_top_left':
      return [{ kind: 'rect', x: 0, y: 0, w: 10, h: 14 }];
    case 'square_bottom_right':
      return [{ kind: 'rect', x: 10, y: 26, w: 10, h: 14 }];
    case 'border':
      return [{ kind: 'border', thickness: 2 }];
  }
}

export function drawBanner20x40(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  bgColor: MinecraftDyeId,
  layers: ResolvedBannerLayer[],
) {
  const sx = width / 20;
  const sy = height / 40;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = DYE_BY_ID[bgColor].hex;
  ctx.fillRect(0, 0, width, height);

  for (const layer of layers) {
    ctx.fillStyle = layer.hex;
    for (const shape of patternShapes20x40(layer.pattern)) {
      if (shape.kind === 'rect') {
        ctx.fillRect(shape.x * sx, shape.y * sy, shape.w * sx, shape.h * sy);
      } else if (shape.kind === 'border') {
        const t = shape.thickness;
        ctx.fillRect(0, 0, width, t * sy);
        ctx.fillRect(0, (40 - t) * sy, width, t * sy);
        ctx.fillRect(0, 0, t * sx, height);
        ctx.fillRect((20 - t) * sx, 0, t * sx, height);
      } else {
        const pts = shape.points.split(' ').map((pair) => {
          const [px, py] = pair.split(',').map(Number);
          return [px * sx, py * sy] as const;
        });
        ctx.beginPath();
        pts.forEach(([px, py], i) => {
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  ctx.restore();
}
