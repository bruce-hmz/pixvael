'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { PIXVAEL_EVENTS, trackEvent } from '@/lib/analytics';
import {
  LOCALES,
  LOCALE_INFO,
  SHELL_COPY,
  getLocalizedPath,
  isLocale,
  isLocalizedRoute,
  stripLocaleFromPath,
  type Locale,
} from '@/lib/i18n';
import { prepareLanguageSwitch } from '@/lib/studio-language';
import { BRAND_PIXELS, isStudioPath } from '@/lib/studio';

function trackMinecraftNav(isMinecraftPage: boolean) {
  if (!isMinecraftPage) {
    trackEvent(PIXVAEL_EVENTS.modeSwitched, {
      from_step: 'pixel',
      to_step: 'build',
      switch_location: 'header_nav',
    });
  }
}

export function Header({ locale }: { locale?: Locale }) {
  const pathname = usePathname() ?? '';
  const router = useRouter();
  const parsed = stripLocaleFromPath(pathname);
  const activeLocale = locale ?? parsed.locale;
  const basePath = parsed.basePath;
  const copy = SHELL_COPY[activeLocale] ?? SHELL_COPY.en;

  const isEditorPage = basePath.startsWith('/pixel-art-editor');
  const isMinecraftPage =
    basePath.includes('minecraft') && !basePath.startsWith('/tutorials');
  const isCraftPage =
    basePath.startsWith('/crochet-tapestry-pattern-maker') ||
    basePath.startsWith('/filet-crochet-pattern-maker') ||
    basePath.startsWith('/perler-bead-pattern-maker') ||
    basePath.startsWith('/kandi-pattern-maker');

  const links = [
    {
      href: getLocalizedPath('/pixel-art-editor', activeLocale),
      baseHref: '/pixel-art-editor',
      label: copy.nav.editor,
      short: copy.nav.editorShort,
      active: isEditorPage,
      desktopOnly: false,
    },
    {
      href: getLocalizedPath('/pixel-art-converter', activeLocale),
      baseHref: '/pixel-art-converter',
      label: copy.nav.converter,
      short: copy.nav.converterShort,
      active:
        isStudioPath(pathname) &&
        !isEditorPage &&
        !isCraftPage &&
        !isMinecraftPage &&
        !basePath.startsWith('/tutorials') &&
        basePath !== '/privacy',
      desktopOnly: false,
    },
    {
      href: getLocalizedPath('/perler-bead-pattern-maker', activeLocale),
      baseHref: '/perler-bead-pattern-maker',
      label: copy.nav.perler,
      short: copy.nav.perlerShort,
      active:
        basePath.startsWith('/perler-bead-pattern-maker') ||
        basePath.startsWith('/kandi-pattern-maker'),
      desktopOnly: false,
    },
    {
      href: getLocalizedPath(
        activeLocale === 'en'
          ? '/crochet-tapestry-pattern-maker'
          : '/filet-crochet-pattern-maker',
        activeLocale,
      ),
      baseHref: '/crochet-tapestry-pattern-maker',
      label: copy.nav.crochet,
      short: copy.nav.crochetShort,
      active:
        basePath.startsWith('/crochet-tapestry-pattern-maker') ||
        basePath.startsWith('/filet-crochet-pattern-maker'),
      desktopOnly: false,
    },
    {
      href: getLocalizedPath('/minecraft-pixel-art-generator', activeLocale),
      baseHref: '/minecraft-pixel-art-generator',
      label: copy.nav.minecraft,
      short: copy.nav.minecraftShort,
      active: isMinecraftPage,
      desktopOnly: false,
    },
    {
      href: '/tutorials',
      baseHref: '/tutorials',
      label: copy.nav.tutorials,
      short: null,
      active: basePath.startsWith('/tutorials'),
      desktopOnly: true,
    },
  ];

  const visibleLinks =
    activeLocale === 'en' ? links : links.filter((l) => l.baseHref !== '/tutorials');

  const homeHref = getLocalizedPath('', activeLocale);

  return (
    <header className="border-b border-st-line bg-st-surface text-st-ink">
      <a
        href="#main-content"
        className="fixed left-3 top-3 z-[10001] -translate-y-20 rounded-lg bg-st-invert px-4 py-3 text-sm font-semibold text-st-on-invert transition-transform focus:translate-y-0"
      >
        {copy.skipToContent}
      </a>
      <div className="mx-auto flex min-h-16 max-w-[1280px] items-center gap-x-3 px-4 py-2.5 sm:gap-x-6 sm:px-8">
        <Link
          href={homeHref}
          className="flex min-h-11 shrink-0 items-center gap-2.5 text-st-ink"
          aria-label={copy.homeAria}
        >
          <span className="grid w-[22px] grid-cols-2 gap-[2px]" aria-hidden="true">
            {BRAND_PIXELS.map((color) => (
              <span key={color} className="h-[10px]" style={{ background: color }} />
            ))}
          </span>
          <span className="font-pixel text-[22px] font-semibold leading-none">
            Pixvael
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="flex min-w-0 items-center gap-0.5 overflow-x-auto text-[14px] font-medium sm:gap-1 sm:text-[15px]"
        >
          {visibleLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              data-active={link.active ? 'true' : undefined}
              onClick={
                link.baseHref === '/minecraft-pixel-art-generator'
                  ? () => trackMinecraftNav(isMinecraftPage)
                  : undefined
              }
              className={`min-h-11 items-center whitespace-nowrap rounded-lg px-2 text-st-ink-2 transition-colors hover:text-st-ink data-[active=true]:bg-st-accent-tint data-[active=true]:text-st-accent-text sm:px-2.5 ${
                link.desktopOnly ? 'hidden xl:flex' : 'flex'
              }`}
            >
              {link.short && link.short !== link.label ? (
                <>
                  <span className="lg:hidden">{link.short}</span>
                  <span className="hidden lg:inline">{link.label}</span>
                </>
              ) : (
                link.label
              )}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-3">
          <span className="hidden items-center gap-1.5 text-xs text-st-ink-2 xl:flex">
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            {copy.runsInBrowser}
          </span>

          <select
            aria-label={copy.languageLabel}
            value={activeLocale}
            onChange={(event) => {
              const next = event.target.value;
              if (!isLocale(next)) return;
              const target = isLocalizedRoute(basePath)
                ? getLocalizedPath(basePath, next)
                : getLocalizedPath('', next);
              if (prepareLanguageSwitch(target, activeLocale)) router.push(target);
            }}
            className="min-h-10 cursor-pointer rounded-lg border border-st-line bg-st-surface px-2.5 py-1.5 text-xs font-semibold text-st-ink transition-colors hover:border-st-accent sm:text-sm"
          >
            {LOCALES.map((loc) => (
              <option key={loc} value={loc}>
                {LOCALE_INFO[loc].native}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
