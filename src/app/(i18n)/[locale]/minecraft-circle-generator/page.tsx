import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocalizedToolPage } from '@/components/studio/LocalizedToolPage';
import { MinecraftCircleStudio } from '@/components/studio/MinecraftCircleStudio';
import { buildLocalizedMetadata, isNonDefaultLocale } from '@/lib/i18n';
import { getLocalizedPageSpec } from '@/lib/i18n-pages';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const spec = getLocalizedPageSpec(locale, '/minecraft-circle-generator');
  return buildLocalizedMetadata({
    route: '/minecraft-circle-generator',
    locale,
    title: spec.seoTitle,
    absoluteTitle: spec.absoluteTitle,
    description: spec.seoDescription,
  });
}

export default async function LocalizedMinecraftCirclePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return (
    <LocalizedToolPage
      locale={locale}
      route="/minecraft-circle-generator"
      tool={<MinecraftCircleStudio locale={locale} />}
    />
  );
}
