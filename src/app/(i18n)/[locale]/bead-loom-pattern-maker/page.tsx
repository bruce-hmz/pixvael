import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BeadLoomStudio } from '@/components/studio/BeadLoomStudio';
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
  const spec = getLocalizedPageSpec(locale, '/bead-loom-pattern-maker');
  return buildLocalizedMetadata({
    route: '/bead-loom-pattern-maker',
    locale,
    title: spec.seoTitle,
    absoluteTitle: spec.absoluteTitle,
    description: spec.seoDescription,
  });
}

export default async function LocalizedBeadLoomPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return (
    <LocalizedToolPage
      locale={locale}
      route="/bead-loom-pattern-maker"
      tool={<BeadLoomStudio locale={locale} />}
    />
  );
}
