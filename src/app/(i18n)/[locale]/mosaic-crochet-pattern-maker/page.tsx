import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MosaicCrochetStudio } from '@/components/studio/MosaicCrochetStudio';
import { LocalizedToolPage } from '@/components/studio/LocalizedToolPage';
import { buildLocalizedMetadata, isNonDefaultLocale } from '@/lib/i18n';
import { getLocalizedPageSpec } from '@/lib/i18n-pages';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const spec = getLocalizedPageSpec(locale, '/mosaic-crochet-pattern-maker');
  return buildLocalizedMetadata({
    route: '/mosaic-crochet-pattern-maker',
    locale,
    title: spec.seoTitle,
    absoluteTitle: spec.absoluteTitle,
    description: spec.seoDescription,
  });
}

export default async function LocalizedMosaicCrochetPatternMakerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return (
    <LocalizedToolPage
      locale={locale}
      route="/mosaic-crochet-pattern-maker"
      tool={<MosaicCrochetStudio locale={locale} />}
    />
  );
}
