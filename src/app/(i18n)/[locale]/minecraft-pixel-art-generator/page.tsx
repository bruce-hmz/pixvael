import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PixelConverter } from '@/components/PixelConverter';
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
  const spec = getLocalizedPageSpec(locale, '/minecraft-pixel-art-generator');
  return buildLocalizedMetadata({
    route: '/minecraft-pixel-art-generator',
    locale,
    title: spec.seoTitle,
    absoluteTitle: spec.absoluteTitle,
    description: spec.seoDescription,
    ogImage: '/hero-minecraft.jpg',
  });
}

export default async function LocalizedMinecraftGeneratorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return (
    <LocalizedToolPage
      locale={locale}
      route="/minecraft-pixel-art-generator"
      tool={
        <PixelConverter
          mode="minecraft"
          minecraftTool="generator"
          defaultPixelSize={12}
          defaultPaletteId="full"
          locale={locale}
        />
      }
    />
  );
}
