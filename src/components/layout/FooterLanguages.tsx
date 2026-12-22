'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LOCALES, LOCALE_INFO, getLocalizedPath, stripLocaleFromPath, type Locale } from '@/lib/i18n';
import { prepareLanguageSwitch } from '@/lib/studio-language';

export function FooterLanguages({ locale }: { locale: Locale }) {
  const { basePath } = stripLocaleFromPath(usePathname());
  const route = basePath === '/pixel-art-converter' ? basePath : '';
  return LOCALES.map((loc) => {
    const target = getLocalizedPath(route, loc);
    return (
      <Link
        key={loc}
        href={target}
        hrefLang={loc}
        onNavigate={(event) => {
          if (loc !== locale && !prepareLanguageSwitch(target, locale)) event.preventDefault();
        }}
        className={
          loc === locale
            ? 'font-semibold text-st-accent-text'
            : 'text-st-ink-2 transition-colors hover:text-st-ink'
        }
      >
        {LOCALE_INFO[loc].native}
      </Link>
    );
  });
}
