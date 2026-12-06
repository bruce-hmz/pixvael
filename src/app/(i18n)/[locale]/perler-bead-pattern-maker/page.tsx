import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CraftPatternStudio } from '@/components/studio/CraftPatternStudio';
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
  const spec = getLocalizedPageSpec(locale, '/perler-bead-pattern-maker');
  return buildLocalizedMetadata({
    route: '/perler-bead-pattern-maker',
    locale,
    title: spec.seoTitle,
    absoluteTitle: spec.absoluteTitle,
    description: spec.seoDescription,
  });
}

export default async function LocalizedPerlerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return (
    <LocalizedToolPage
      locale={locale}
      route="/perler-bead-pattern-maker"
      tool={<CraftPatternStudio mode="perler" locale={locale} />}
    />
  );
}
