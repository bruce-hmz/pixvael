import { stripLocaleFromPath } from '@/lib/i18n';

// 全站已统一为"工作室"（Studio）设计：包含首页、像素工具、编辑器、手工工具、教程、隐私、全部 Minecraft 页面及多语言页面。
export const STUDIO_PATHS = new Set([
  '/',
  '/pixel-art-editor',
  '/pixel-art-templates',
  '/image-to-pixel-art',
  '/photo-to-pixel-art',
  '/picture-to-pixel-art',
  '/jpg-to-pixel-art',
  '/png-to-pixel-art',
  '/webp-to-pixel-art',
  '/pixel-art-converter',
  '/crochet-tapestry-pattern-maker',
  '/filet-crochet-pattern-maker',
  '/c2c-crochet-pattern-maker',
  '/mosaic-crochet-pattern-maker',
  '/cross-stitch-font-generator',
  '/perler-bead-pattern-maker',
  '/perler-bead-patterns',
  '/bead-loom-pattern-maker',
  '/pony-bead-pattern-generator',
  '/diamond-painting-pattern-maker',
  '/knitting-graph-paper',
  '/kandi-pattern-maker',
  '/spreadsheet-pixel-art',
  '/minecraft-pixel-art-generator',
  '/minecraft-circle-generator',
  '/minecraft-pixel-art',
  '/minecraft-map-art-generator',
  '/minecraft-banner-letters',
  '/tutorials',
  '/tutorials/how-to-make-pixel-art-in-minecraft',
  '/tutorials/minecraft-image-to-pixel-art-guide',
  '/privacy',
]);

export function isStudioPath(pathname: string | null | undefined) {
  if (!pathname) return false;
  const { basePath } = stripLocaleFromPath(pathname);
  return STUDIO_PATHS.has(basePath);
}

// Logo 的 2×2 四色块,同时是栏目颜色:图片工具 / 教程 / 调色板 / Minecraft
export const BRAND_PIXELS = ['#3346f0', '#ff5b3a', '#ffc527', '#22b35e'] as const;
