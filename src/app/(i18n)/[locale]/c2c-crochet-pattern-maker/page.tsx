import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { C2cCrochetStudio } from '@/components/studio/C2cCrochetStudio';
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
  const spec = getLocalizedPageSpec(locale, '/c2c-crochet-pattern-maker');
  return buildLocalizedMetadata({
    route: '/c2c-crochet-pattern-maker',
    locale,
    title: spec.seoTitle,
    absoluteTitle: spec.absoluteTitle,
    description: spec.seoDescription,
  });
}

export default async function LocalizedC2cCrochetPatternMakerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return (
    <LocalizedToolPage
      locale={locale}
      route="/c2c-crochet-pattern-maker"
      tool={<C2cCrochetStudio locale={locale} />}
    />
  );
}
