import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocalizedToolPage } from '@/components/studio/LocalizedToolPage';
import { PixelStudio } from '@/components/studio/PixelStudio';
import { buildLocalizedMetadata, isNonDefaultLocale } from '@/lib/i18n';
import { getLocalizedPageSpec } from '@/lib/i18n-pages';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const spec = getLocalizedPageSpec(locale, '/pixel-art-converter');
  return buildLocalizedMetadata({
    route: '/pixel-art-converter',
    locale,
    title: spec.seoTitle,
    absoluteTitle: spec.absoluteTitle,
    description: spec.seoDescription,
  });
}

export default async function LocalizedPixelArtConverterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return (
    <LocalizedToolPage
      locale={locale}
      route="/pixel-art-converter"
      tool={<PixelStudio locale={locale} defaultPixelSize={12} defaultPaletteId="full" />}
    />
  );
}
