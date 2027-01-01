import type { MetadataRoute } from 'next';
import {
  LOCALIZED_ROUTES,
  NON_DEFAULT_LOCALES,
  SITE_URL,
  buildHreflangAlternates,
  getLocalizedPath,
  isLocalizedRoute,
} from '@/lib/i18n';

export const dynamic = 'force-static';

const ENGLISH_ROUTES = [
  '',
  '/pixel-art-editor',
  '/pixel-art-templates',
  '/image-to-pixel-art',
  '/minecraft-pixel-art',
  '/minecraft-pixel-art-generator',
  '/minecraft-circle-generator',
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
  '/tutorials',
  '/tutorials/how-to-make-pixel-art-in-minecraft',
  '/tutorials/minecraft-image-to-pixel-art-guide',
  '/privacy',
];

const LAST_UPDATED = '2027-01-02';

const HIGH_PRIORITY_ROUTES = new Set([
  '/pixel-art-editor',
  '/pixel-art-templates',
  '/minecraft-pixel-art-generator',
  '/minecraft-circle-generator',
  '/minecraft-banner-letters',
  '/pixel-art-converter',
  '/image-to-pixel-art',
  '/perler-bead-pattern-maker',
  '/perler-bead-patterns',
  '/bead-loom-pattern-maker',
  '/pony-bead-pattern-generator',
  '/filet-crochet-pattern-maker',
  '/c2c-crochet-pattern-maker',
  '/mosaic-crochet-pattern-maker',
  '/cross-stitch-font-generator',
  '/diamond-painting-pattern-maker',
  '/knitting-graph-paper',
  '/spreadsheet-pixel-art',
  '/kandi-pattern-maker',
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(LAST_UPDATED);

  const enEntries: MetadataRoute.Sitemap = ENGLISH_ROUTES.map((r) => ({
    url: `${SITE_URL}${r}`,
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
    ...(isLocalizedRoute(r)
      ? { alternates: { languages: buildHreflangAlternates(r) } }
      : {}),
  }));

  const i18nEntries: MetadataRoute.Sitemap = [];
  for (const locale of NON_DEFAULT_LOCALES) {
    for (const route of LOCALIZED_ROUTES) {
      const path = getLocalizedPath(route, locale);
      i18nEntries.push({
        url: `${SITE_URL}${path}`,
        lastModified,
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 0.9 : HIGH_PRIORITY_ROUTES.has(route) ? 0.85 : 0.8,
        alternates: { languages: buildHreflangAlternates(route) },
      });
    }
  }

  return [...enEntries, ...i18nEntries];
}
