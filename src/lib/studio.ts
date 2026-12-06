// 已迁移到新版"工作室"设计的页面。仅剩 4 个 Minecraft 页面保持旧版 CRT 终端风（计划 12/20 GSC 观察期后迁移），
// Header/Footer 按这里的列表切换成 Studio 样式。
export const STUDIO_PATHS = new Set([
  '/',
  '/image-to-pixel-art',
  '/photo-to-pixel-art',
  '/picture-to-pixel-art',
  '/jpg-to-pixel-art',
  '/png-to-pixel-art',
  '/webp-to-pixel-art',
  '/pixel-art-converter',
  '/crochet-tapestry-pattern-maker',
  '/filet-crochet-pattern-maker',
  '/perler-bead-pattern-maker',
  '/kandi-pattern-maker',
  '/spreadsheet-pixel-art',
  '/tutorials',
  '/tutorials/how-to-make-pixel-art-in-minecraft',
  '/tutorials/minecraft-image-to-pixel-art-guide',
  '/privacy',
]);

export function isStudioPath(pathname: string | null | undefined) {
  if (!pathname) return false;
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return STUDIO_PATHS.has(normalized);
}

// Logo 的 2×2 四色块,同时是栏目颜色:图片工具 / 教程 / 调色板 / Minecraft
export const BRAND_PIXELS = ['#3346f0', '#ff5b3a', '#ffc527', '#22b35e'] as const;
