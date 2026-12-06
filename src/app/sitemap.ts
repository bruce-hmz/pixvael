import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const ROUTES = [
  '',
  '/image-to-pixel-art',
  '/minecraft-pixel-art',
  '/minecraft-pixel-art-generator',
  '/minecraft-banner-letters',
  '/minecraft-map-art-generator',
  '/jpg-to-pixel-art',
  '/png-to-pixel-art',
  '/webp-to-pixel-art',
  '/photo-to-pixel-art',
  '/picture-to-pixel-art',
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
];

// 站点级最后更新日期。每次内容更新后手动 bump。
// 之前用 new Date() 让 lastmod 每次 build 都变 → Google 学会忽略该字段;
// 改成固定日期让 Google 能正确判断页面新鲜度。
const LAST_UPDATED = '2026-12-06';

const HIGH_PRIORITY_ROUTES = new Set([
  '/minecraft-pixel-art-generator',
  '/minecraft-banner-letters',
  '/pixel-art-converter',
  '/image-to-pixel-art',
  '/perler-bead-pattern-maker',
  '/filet-crochet-pattern-maker',
  '/spreadsheet-pixel-art',
  '/kandi-pattern-maker',
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://pixvael.com';
  const lastModified = new Date(LAST_UPDATED);
  return ROUTES.map((r) => ({
    url: `${base}${r}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority:
      r === ''
        ? 1
        : r === '/privacy'
          ? 0.3
          : HIGH_PRIORITY_ROUTES.has(r)
            ? 0.9
            : 0.8,
  }));
}
