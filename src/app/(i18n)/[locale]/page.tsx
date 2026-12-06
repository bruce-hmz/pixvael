import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LocalizedToolPage } from '@/components/studio/LocalizedToolPage';
import { PixelStudio } from '@/components/studio/PixelStudio';
import {
  SHELL_COPY,
  buildLocalizedMetadata,
  getLocalizedPath,
  isNonDefaultLocale,
} from '@/lib/i18n';
import { getLocalizedPageSpec } from '@/lib/i18n-pages';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const spec = getLocalizedPageSpec(locale, '');
  return buildLocalizedMetadata({
    route: '',
    locale,
    title: spec.seoTitle,
    absoluteTitle: true,
    description: spec.seoDescription,
  });
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  const copy = SHELL_COPY[locale];

  return (
    <LocalizedToolPage
      locale={locale}
      route=""
      isHome
      topLinks={
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Link
            href={getLocalizedPath('/pixel-art-editor', locale)}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-st-line bg-st-surface px-4 py-2.5 text-sm font-semibold text-st-ink transition-colors hover:border-st-accent"
          >
            {copy.nav.editor}
          </Link>
          <Link
            href={getLocalizedPath('/minecraft-pixel-art-generator', locale)}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-st-line bg-st-surface px-4 py-2.5 text-sm font-semibold text-st-ink transition-colors hover:border-st-accent"
          >
            {copy.nav.minecraft}
          </Link>
        </div>
      }
      tool={<PixelStudio locale={locale} defaultPixelSize={12} defaultPaletteId="full" />}
    />
  );
}
