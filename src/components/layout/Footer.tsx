import Link from 'next/link';

const FOOTER_GROUPS = [
  {
    heading: 'Pixel Art Converters',
    links: [
      { href: '/', label: 'Image to Pixel Art' },
      { href: '/pixel-art-converter', label: 'Pixel Art Converter' },
      { href: '/image-to-pixel-art', label: 'Pixel Art Studio' },
      { href: '/photo-to-pixel-art', label: 'Photo to Pixel Art' },
      { href: '/picture-to-pixel-art', label: 'Picture to Pixel Art' },
      { href: '/jpg-to-pixel-art', label: 'JPG to Pixel Art' },
      { href: '/png-to-pixel-art', label: 'PNG to Pixel Art' },
      { href: '/webp-to-pixel-art', label: 'WebP to Pixel Art' },
      { href: '/spreadsheet-pixel-art', label: 'Spreadsheet Pixel Art (.xlsx)' },
    ],
  },
  {
    heading: 'Minecraft Pixel Art',
    links: [
      { href: '/minecraft-pixel-art-generator', label: 'Minecraft Pixel Art Generator' },
      { href: '/minecraft-banner-letters', label: 'Minecraft Banner Letters' },
      { href: '/minecraft-pixel-art', label: 'Minecraft Build Planner' },
      { href: '/minecraft-map-art-generator', label: 'Minecraft Map Art Generator' },
    ],
  },
  {
    heading: 'Craft Patterns & Guides',
    links: [
      { href: '/perler-bead-pattern-maker', label: 'Perler Bead Pattern Maker' },
      { href: '/kandi-pattern-maker', label: 'Kandi Pattern Maker' },
      { href: '/crochet-tapestry-pattern-maker', label: 'Crochet Tapestry Pattern Maker' },
      { href: '/filet-crochet-pattern-maker', label: 'Filet Crochet Pattern Maker' },
      { href: '/tutorials', label: 'Minecraft Pixel Art Tutorials' },
      {
        href: '/tutorials/how-to-make-pixel-art-in-minecraft',
        label: 'How to Make Pixel Art in Minecraft',
      },
      {
        href: '/tutorials/minecraft-image-to-pixel-art-guide',
        label: 'Minecraft Image to Pixel Art Guide',
      },
      { href: '/privacy', label: 'Privacy Policy' },
    ],
  },
];

// 目录站验证徽章/互惠友链：每个目录仅渲染 1 次，
// 保留全部官方要求的 href、target 与 rel="noopener"（dofollow）属性。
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

function DirectoryBadges() {
  return (
    <div
      className="border-b border-st-line bg-st-sunken/70 px-4 py-3 sm:px-8"
      aria-label="Directories Pixvael is listed on"
    >
      <ul className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-3">
        {FOOTER_BADGES.map((b) => (
          <li key={b.href} className="flex items-center">
            <a
              href={b.href}
              target="_blank"
              rel="noopener"
              title={`Listed on ${b.label}`}
              className="flex h-7 items-center gap-1.5 rounded bg-white/95 px-2 text-[11px] font-semibold text-neutral-800 transition-colors hover:bg-white"
            >
              {b.img ? (
                // eslint-disable-next-line @next/next/no-img-element -- 外站徽章图,静态导出下配 remotePatterns 不值得
                <img
                  src={b.img}
                  alt={b.imgAlt}
                  width={b.imgW}
                  height={b.imgH}
                  loading="lazy"
                  decoding="async"
                  className="h-5 w-auto"
                />
              ) : (
                b.label
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-st-line bg-st-surface text-sm text-st-ink-2">
      <DirectoryBadges />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-pixel text-xl font-semibold text-st-ink">
              Pixvael
            </Link>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-st-ink-3">
              Free browser-based image to pixel art converter, image pixelator,
              Perler bead pattern maker, and Minecraft block art generator. Your
              images stay on your device — no signup, no upload, no watermark.
            </p>
          </div>
          {FOOTER_GROUPS.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink">
                {group.heading}
              </p>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-st-ink-2 transition-colors hover:text-st-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-st-line pt-5 text-xs text-st-ink-3">
          <span>Pixvael · Deterministic Canvas Pixelator (No AI)</span>
          <span>100% local processing · Zero uploads</span>
        </div>
      </div>
    </footer>
  );
}
