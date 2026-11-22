'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isStudioPath } from '@/lib/studio';

const FOOTER_LINKS = [
  { href: '/image-to-pixel-art', label: 'Image to Pixel Art' },
  { href: '/crochet-tapestry-pattern-maker', label: 'Crochet Tapestry' },
  { href: '/perler-bead-pattern-maker', label: 'Perler Beads' },
  { href: '/minecraft-pixel-art-generator', label: 'Minecraft Generator' },
  { href: '/minecraft-map-art-generator', label: 'Map Art' },
  { href: '/minecraft-pixel-art#tool', label: 'Build Planner' },
  { href: '/tutorials', label: 'Tutorials' },
  { href: '/privacy', label: 'Privacy' },
];

// 目录站徽章/友链走马灯：这些目录的免费收录以"挂它们的徽章或反链"为条件（互惠交换）。
// 只收录官方提供的徽章代码/链接文字，全部为 follow 链接（对方要求）。
const FOOTER_BADGES: {
  href: string;
  label: string;
  img?: string;
  imgAlt?: string;
  imgW?: number;
  imgH?: number;
}[] = [
  {
    href: 'https://doforai.tools',
    label: 'doforai.tools',
    img: 'https://doforai.tools/badge/feature-badge-white.webp',
    imgAlt: 'Featured on doforai.tools',
    imgW: 172,
    imgH: 54,
  },
  {
    href: 'https://adsly.io',
    label: 'Adsly',
    img: 'https://adsly.io/badges/adsly-badge-dark-d9a0415fd08039966494a8f7ecf6a730.svg?vsn=d',
    imgAlt: 'Featured on Adsly',
    imgW: 134,
    imgH: 44,
  },
  { href: 'https://indietools.work/', label: 'Indie Tools' },
  { href: 'https://www.indietool.io', label: 'indietool.io' },
  { href: 'https://www.aitoolslist.top/', label: 'AI Tools List' },
  { href: 'https://tooltrove.net', label: 'ToolTrove' },
  { href: 'https://www.cloudsai.cn/', label: 'Clouds AI时代' },
  { href: 'https://kf369.cn/', label: '库房369' },
];

function BadgeMarquee() {
  const items = (dup: boolean) => (
    <ul
      className="flex w-max shrink-0 items-center gap-5 px-3"
      aria-hidden={dup || undefined}
    >
      {FOOTER_BADGES.map((b) => (
        <li key={b.href} className="flex items-center">
          <a
            href={b.href}
            target="_blank"
            rel="noopener"
            title={`Listed on ${b.label}`}
            className="flex h-7 items-center gap-1.5 rounded bg-white/90 px-1.5 text-[11px] font-semibold text-neutral-800 transition-colors hover:bg-white"
          >
            {b.img ? (
              // eslint-disable-next-line @next/next/no-img-element -- 外站徽章图,静态导出下配 remotePatterns 不值得
              <img
                src={b.img}
                alt={b.imgAlt}
                width={b.imgW}
                height={b.imgH}
                loading="lazy"
                className="h-5 w-auto"
              />
            ) : (
              b.label
            )}
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className="badge-marquee overflow-hidden border-t border-[var(--line)]/40 bg-black/25"
      aria-label="Directories Pixvael is listed on"
    >
      <div className="badge-marquee-track flex w-max py-1">
        {items(false)}
        {items(true)}
      </div>
    </div>
  );
}

function StudioFooter() {
  return (
    <footer className="border-t border-st-line bg-st-surface text-sm text-st-ink-2">
      <BadgeMarquee />
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-7 gap-y-2 px-4 py-7 sm:px-8">
        <span className="font-pixel text-lg font-semibold text-st-ink">Pixvael</span>
        <nav aria-label="Pixvael tools" className="flex flex-wrap gap-x-5 gap-y-1">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-9 items-center hover:text-st-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <span className="lg:ml-auto">Your images stay on your device.</span>
      </div>
    </footer>
  );
}

export function Footer() {
  const pathname = usePathname();
  if (isStudioPath(pathname)) return <StudioFooter />;

  return (
    <footer className="relative z-[10000] border-t border-[var(--line)] bg-[rgba(5,8,6,0.92)] text-[11px] text-[var(--paper-muted)] backdrop-blur sm:fixed sm:inset-x-0 sm:bottom-0">
      <BadgeMarquee />
      <div className="mx-auto flex h-[30px] max-w-[1180px] items-center justify-between gap-3 px-3 font-mono">
        <div className="flex min-w-0 items-center gap-3">
          <span className="bg-[rgba(51,255,51,0.18)] px-2 py-1 text-[var(--pixel-lime)]">
            pixvael
          </span>
          <span className="hidden sm:inline">~/canvas</span>
          <span className="text-[var(--pixel-lime)]">● ready</span>
        </div>
        <nav
          className="flex items-center gap-3 md:gap-4"
          aria-label="Pixvael tools"
        >
          <Link
            href="/image-to-pixel-art"
            className="hover:text-[var(--pixel-lime)]"
          >
            Image converter
          </Link>
          <Link
            href="/perler-bead-pattern-maker"
            className="hover:text-[var(--pixel-lime)]"
          >
            Perler beads
          </Link>
          <Link
            href="/crochet-tapestry-pattern-maker"
            className="hover:text-[var(--pixel-lime)]"
          >
            Crochet
          </Link>
          <Link
            href="/minecraft-pixel-art#tool"
            className="hover:text-[var(--pixel-lime)]"
          >
            Build planner
          </Link>
          <Link
            href="/minecraft-pixel-art-generator"
            className="hover:text-[var(--pixel-lime)]"
          >
            Generator
          </Link>
          <Link
            href="/image-to-minecraft-pixel-art"
            className="hover:text-[var(--pixel-lime)]"
          >
            Image→MC
          </Link>
          <Link
            href="/minecraft-pixel-art-maker"
            className="hover:text-[var(--pixel-lime)]"
          >
            Maker
          </Link>
          <Link
            href="/minecraft-pixel-art-converter"
            className="hover:text-[var(--pixel-lime)]"
          >
            Converter
          </Link>
          <Link
            href="/tutorials"
            className="hover:text-[var(--pixel-lime)]"
          >
            Tutorials
          </Link>
          <Link
            href="/privacy"
            className="hidden md:inline hover:text-[var(--pixel-lime)]"
          >
            Privacy
          </Link>
          <span className="hidden md:inline">100%</span>
        </nav>
      </div>
    </footer>
  );
}
