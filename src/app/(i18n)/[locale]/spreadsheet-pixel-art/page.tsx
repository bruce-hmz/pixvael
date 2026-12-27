import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocalizedToolPage } from '@/components/studio/LocalizedToolPage';
import { SpreadsheetPixelStudio } from '@/components/studio/SpreadsheetPixelStudio';
import { buildLocalizedMetadata, isNonDefaultLocale } from '@/lib/i18n';
import { getLocalizedPageSpec } from '@/lib/i18n-pages';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const spec = getLocalizedPageSpec(locale, '/spreadsheet-pixel-art');
  return buildLocalizedMetadata({
    route: '/spreadsheet-pixel-art',
    locale,
    title: spec.seoTitle,
    absoluteTitle: spec.absoluteTitle,
    description: spec.seoDescription,
  });
}

export default async function LocalizedSpreadsheetPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return (
    <LocalizedToolPage
      locale={locale}
      route="/spreadsheet-pixel-art"
      tool={<SpreadsheetPixelStudio locale={locale} />}
    />
  );
}
