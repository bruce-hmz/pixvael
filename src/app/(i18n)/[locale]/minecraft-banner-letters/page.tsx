import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MinecraftBannerLetters } from '@/components/MinecraftBannerLetters';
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
  const spec = getLocalizedPageSpec(locale, '/minecraft-banner-letters');
  return buildLocalizedMetadata({
    route: '/minecraft-banner-letters',
    locale,
    title: spec.seoTitle,
    absoluteTitle: spec.absoluteTitle,
    description: spec.seoDescription,
    ogImage: '/hero-minecraft.jpg',
  });
}

export default async function LocalizedMinecraftBannerLettersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return (
    <LocalizedToolPage
      locale={locale}
      route="/minecraft-banner-letters"
      tool={<MinecraftBannerLetters locale={locale} />}
    />
  );
}
