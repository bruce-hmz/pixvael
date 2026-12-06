import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocumentShell } from '@/components/layout/DocumentShell';
import {
  LOCALE_INFO,
  NON_DEFAULT_LOCALES,
  SITE_URL,
  isNonDefaultLocale,
} from '@/lib/i18n';

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const ogLocale = isNonDefaultLocale(locale)
    ? LOCALE_INFO[locale].ogLocale
    : 'en_US';
  return {
    title: {
      default: 'Pixvael',
      template: '%s | Pixvael',
    },
    metadataBase: new URL(SITE_URL),
    openGraph: {
      siteName: 'Pixvael',
      locale: ogLocale,
      type: 'website',
    },
  };
}

export default async function LocalizedRootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) {
    notFound();
  }
  return <DocumentShell locale={locale}>{children}</DocumentShell>;
}
