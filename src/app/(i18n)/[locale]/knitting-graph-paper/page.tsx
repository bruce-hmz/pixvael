import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { KnittingGraphPaperStudio } from '@/components/studio/KnittingGraphPaperStudio';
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
  const spec = getLocalizedPageSpec(locale, '/knitting-graph-paper');
  return buildLocalizedMetadata({
    route: '/knitting-graph-paper',
    locale,
    title: spec.seoTitle,
    absoluteTitle: spec.absoluteTitle,
    description: spec.seoDescription,
  });
}

export default async function LocalizedKnittingGraphPaperPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return (
    <LocalizedToolPage
      locale={locale}
      route="/knitting-graph-paper"
      tool={<KnittingGraphPaperStudio locale={locale} />}
    />
  );
}
