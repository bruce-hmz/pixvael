import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FiletCrochetStudio } from '@/components/studio/FiletCrochetStudio';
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
  const spec = getLocalizedPageSpec(locale, '/filet-crochet-pattern-maker');
  return buildLocalizedMetadata({
    route: '/filet-crochet-pattern-maker',
    locale,
    title: spec.seoTitle,
    absoluteTitle: spec.absoluteTitle,
    description: spec.seoDescription,
  });
}

export default async function LocalizedFiletCrochetPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return (
    <LocalizedToolPage
      locale={locale}
      route="/filet-crochet-pattern-maker"
      tool={<FiletCrochetStudio locale={locale} />}
    />
  );
}
