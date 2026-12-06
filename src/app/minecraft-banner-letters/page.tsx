import type { Metadata } from 'next';
import Link from 'next/link';
import { HowToSteps } from '@/components/HowToSteps';
import { JsonLd } from '@/components/JsonLd';
import { MinecraftBannerLetters } from '@/components/MinecraftBannerLetters';
import { FaqSection } from '@/components/PixelLanding';
import { BANNER_GLYPHS, BANNER_PATTERNS } from '@/lib/minecraft-banners';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildHowToSchema,
  buildWebAppSchema,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/minecraft-banner-letters';

const howTo = {
  name: 'How to make Minecraft banner letters in a Loom',
  steps: [
    {
      name: 'Craft a blank background banner',
      text: 'Combine 6 wool of your chosen background color and 1 stick on a Crafting Table to craft one blank banner per letter in your word.',
    },
    {
      name: 'Open a Loom with both dyes',
      text: 'Place the blank banner in the Loom along with your letter dye and your background dye. Every A–Z and 0–9 glyph uses only built-in Loom shapes — no Banner Pattern items required.',
    },
    {
      name: 'Apply the patterns in exact order',
      text: 'Follow Step 1 through Step N from left to right. Order matters because masking shapes (such as half fills and the outer border) erase earlier overlaps cleanly.',
    },
    {
      name: 'Hang or duplicate your letters',
      text: 'Place banners side by side on a wall or ground to spell signs, or combine any finished banner with a blank banner of the same base color on a Crafting Table to copy it for free.',
    },
  ],
};

const faqs = [
  {
    question: 'Is there an official letter pattern in Minecraft?',
    answer:
      'No. Vanilla Minecraft has never added A–Z letter patterns to the Loom. Every Minecraft banner alphabet is built by layering standard heraldic stripes, diagonals, halves, and a background-colored border to mask out the letter silhouette.',
  },
  {
    question: 'Do all A–Z and 0–9 banner letters work in Survival mode?',
    answer:
      'Yes. Minecraft limits Survival Loom crafting to 6 pattern layers per banner, and every single letter A–Z, digit 0–9, and symbol on this page uses between 2 and 6 standard Loom layers — with zero rare Banner Pattern items like Skull, Creeper, or Thing.',
  },
  {
    question: 'Do these banner letter recipes work on both Java and Bedrock Edition?',
    answer:
      'Yes. The Loom pattern layers and 16 dye colors are identical across Java Edition and Bedrock Edition (PC, Console, Mobile). The /give command generator outputs Java Edition commands for both 1.20.5–1.21+ data components and legacy 1.13–1.20.4 NBT.',
  },
  {
    question: 'Why does almost every letter end with a Border pattern in the background color?',
    answer:
      'Without a final Bordure (outer border) in the background color, vertical and horizontal stripes touch the very edge of the banner and blur together when you hang letters side by side. Adding the background border creates clean spacing between every letter.',
  },
  {
    question: 'How do I copy a finished banner letter without using more dye?',
    answer:
      'Place your finished letter banner next to a blank banner of the exact same base color anywhere in a Crafting Table grid. You get two identical copies of the letter and keep the original — great for repeated letters like E, L, or S in long server signs.',
  },
  {
    question: 'Why did my /give banner command fail in Minecraft 1.21?',
    answer:
      'Minecraft 1.20.5 replaced legacy NBT ({BlockEntityTag:{Patterns:[...]}}) with item data components ([minecraft:banner_patterns=[...]]). Make sure the 1.20.5 – 1.21+ toggle is selected above when copying commands for modern Java versions.',
  },
  {
    question: 'Can I put a banner letter onto a Minecraft shield?',
    answer:
      'Yes. Combine any finished banner letter with a plain Shield on a Crafting Table. Keep in mind that shield textures render at slightly lower resolution than full hanging banners, so bold high-contrast dye pairs (like White on Black or Yellow on Blue) read clearest.',
  },
  {
    question: 'How many blocks of wool and dye do I need for a banner word?',
    answer:
      'Each letter banner requires 6 matching wool and 1 stick for the base, plus 2 to 6 dye items depending on the letter. Type your full word in the tool above and the Survival Shopping List automatically totals the exact wool, sticks, and dyes for both colors.',
  },
  {
    question: 'How do I make a space between two words in banner signs?',
    answer:
      'Either leave an empty block gap on your wall between words, or hang a blank banner in your background color (0 Loom steps) so the sign stays continuous like a marquee board.',
  },
];

export const metadata: Metadata = {
  title: {
    absolute: 'Minecraft Banner Letters — Full A–Z Alphabet, Loom Steps & /give',
  },
  description:
    'Spell any word in Minecraft banner letters. Full A–Z and 0–9 survival Loom alphabet with step-by-step dye recipes, 16 colors, material totals, and Java 1.21+ /give commands.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Minecraft Banner Letters — Full A–Z Alphabet, Loom Steps & /give',
    description:
      'Type any word to generate Minecraft banner letters in 16 dye colors with exact Survival Loom steps (<=6 layers), dye counts, PNG export, and Java 1.21+ /give commands.',
    url: pageUrl,
    images: [{ url: '/hero-minecraft.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-minecraft.jpg'] },
};

export default function MinecraftBannerLettersPage() {
  const referenceGlyphs = BANNER_GLYPHS.filter((g) => g.char !== ' ');

  return (
    <div className="page-shell">
      <section className="rail-frame px-4 py-8">
        <nav
          aria-label="Breadcrumb"
          className="font-mono text-xs text-[var(--paper-muted)]"
        >
          <Link href="/" className="hover:text-[var(--pixel-lime)]">
            Home
          </Link>
          {' / '}
          <Link
            href="/minecraft-pixel-art-generator"
            className="hover:text-[var(--pixel-lime)]"
          >
            Minecraft Pixel Art Generator
          </Link>
          {' / '}
          <span className="text-[var(--paper)]">Banner Letters</span>
        </nav>

        <div className="mt-4 max-w-4xl">
          <p className="terminal-label">/ minecraft banner letters</p>
          <h1 className="crt-title mt-4 break-words text-[clamp(2.8rem,6vw,5rem)]">
            Minecraft banner letters
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--paper)] sm:text-lg">
            Type any word or server sign to preview every letter banner in your
            own two Minecraft dye colors. Get exact Survival-legal Loom steps
            (6 patterns or fewer), full wool &amp; dye shopping totals, PNG
            reference download, and copy-ready Java 1.21+ <code>/give</code>{' '}
            commands.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="status-chip">A–Z + 0–9 alphabet</span>
            <span className="status-chip">16 Minecraft dyes</span>
            <span className="status-chip">≤ 6 Survival Loom steps</span>
            <span className="status-chip">Java 1.21+ /give</span>
          </div>
        </div>

        <div className="mt-8">
          <MinecraftBannerLetters />
        </div>
      </section>

      <HowToSteps howTo={howTo} />

      <section className="pixel-panel mt-16 p-6 sm:p-8">
        <p className="terminal-label">how banner lettering works</p>
        <h2 className="mt-4 text-3xl font-black text-[var(--paper)]">
          There is no built-in letter pattern in Minecraft
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-[var(--paper-muted)]">
          Vanilla Minecraft gives the Loom heraldic stripes, halves, diagonals,
          corners, and borders — never an alphabet. Players spell shop signs,
          base labels, guild halls, and storage rooms by combining those basic
          shapes in a strict order: first laying down the strokes of the letter
          in your foreground dye, then using background-colored halves and a
          final outer border (<em>Bordure</em>) to mask away extra overlap and
          leave crisp padding around each character.
        </p>
        <p className="mt-4 max-w-4xl text-base leading-7 text-[var(--paper-muted)]">
          Because the Survival Loom caps every banner at{' '}
          <strong className="text-[var(--paper)]">6 pattern layers</strong>, a
          good banner alphabet has to fit even complex letters like B, G, P, Q,
          R, and digits 0–9 within 6 steps without relying on rare Pattern items
          such as Creeper Charge or Skull Charge. Every recipe on this page uses
          strictly built-in Loom shapes so you can craft entire words early in
          any Survival world — or paste the generated <code>/give</code>{' '}
          commands straight into Creative mode or command blocks.
        </p>
      </section>

      <section className="pixel-panel mt-8 p-6 sm:p-8">
        <p className="terminal-label">quick loom reference</p>
        <h2 className="mt-4 text-3xl font-black text-[var(--paper)]">
          Complete A–Z &amp; 0–9 Minecraft banner letter recipes
        </h2>
        <p className="mt-3 max-w-4xl text-sm leading-6 text-[var(--paper-muted)]">
          Start with a blank banner in your background color. In the table below,{' '}
          <strong className="text-[var(--paper)]">[FG]</strong> uses your letter
          dye and <strong className="text-[var(--paper)]">[BG]</strong> uses
          your background dye to mask cleanly.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-[var(--line-bright)] text-[var(--pixel-lime)]">
                <th className="px-3 py-2">Char</th>
                <th className="px-3 py-2">Steps</th>
                <th className="px-3 py-2">Loom pattern order (left → right)</th>
              </tr>
            </thead>
            <tbody>
              {referenceGlyphs.map((glyph) => (
                <tr
                  key={glyph.char}
                  className="border-b border-[var(--line)]/60 text-[var(--paper-muted)]"
                >
                  <td className="px-3 py-2 text-sm font-black text-[var(--paper)]">
                    {glyph.char}
                  </td>
                  <td className="px-3 py-2 text-[var(--pixel-lime)]">
                    {glyph.steps.length}
                  </td>
                  <td className="px-3 py-2 leading-5">
                    {glyph.steps
                      .map(
                        (s, i) =>
                          `${i + 1}. [${s.role.toUpperCase()}] ${BANNER_PATTERNS[s.pattern].loomName}`,
                      )
                      .join(' → ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="pixel-panel mt-8 p-6 sm:p-8">
        <p className="terminal-label">keep building</p>
        <h2 className="mt-4 text-2xl font-black text-[var(--paper)]">
          More Minecraft &amp; pixel art tools on Pixvael
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              href: '/minecraft-pixel-art-generator',
              label: 'block art',
              title: 'Minecraft Pixel Art Generator',
              body: 'Turn any image into 52 real blocks, edit cell by cell, and export .litematic, .mcstructure, or .schematic.',
            },
            {
              href: '/minecraft-pixel-art',
              label: 'planner',
              title: 'Minecraft Build Planner',
              body: 'Split large survival builds into 8×8 or 16×16 zones with saved local progress and stack counts.',
            },
            {
              href: '/minecraft-map-art-generator',
              label: 'map art',
              title: 'Minecraft Map Art Generator',
              body: '128 × 128 flat Java map canvas with square crop controls and native .litematic export.',
            },
            {
              href: '/pixel-art-converter',
              label: '2d pixel art',
              title: 'Pixel Art Converter',
              body: 'Convert photos into clean retro pixel art with Game Boy, PICO-8, and custom palettes.',
            },
            {
              href: '/perler-bead-pattern-maker',
              label: 'beads',
              title: 'Perler Bead Pattern Maker',
              body: '29×29 pegboard fuse bead charts with 32 bead colors and printable count CSV.',
            },
            {
              href: '/tutorials/how-to-make-pixel-art-in-minecraft',
              label: 'guide',
              title: 'How to Make Pixel Art in Minecraft',
              body: 'Step-by-step beginner guide to sizing, survival materials, and hand-building from blueprints.',
            },
          ].map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="pixel-panel-raised block p-4 transition-colors hover:border-[var(--pixel-lime)]"
            >
              <p className="font-mono text-[11px] uppercase text-[var(--pixel-lime)]">
                {tool.label}
              </p>
              <h3 className="mt-1.5 text-base font-black text-[var(--paper)]">
                {tool.title}
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-[var(--paper-muted)]">
                {tool.body}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <FaqSection faqs={faqs} faqTitle="Questions about Minecraft banner letters" />

      <JsonLd data={buildHowToSchema(howTo)} />
      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Minecraft Banner Letters Generator',
          description:
            'Interactive Minecraft banner letters generator with full A–Z and 0–9 survival Loom steps, 16 dye colors, material counts, PNG reference download, and Java 1.21+ /give commands.',
          url: pageUrl,
          featureList: [
            'Full A–Z and 0–9 survival Loom alphabet',
            '16 official Minecraft dye colors',
            'Step-by-step progressive Loom previews',
            'Word wool, stick, and dye calculator',
            'Java 1.20.5–1.21+ and legacy /give commands',
            'Downloadable word banner PNG reference',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          {
            name: 'Minecraft Pixel Art Generator',
            url: 'https://pixvael.com/minecraft-pixel-art-generator',
          },
          { name: 'Minecraft Banner Letters', url: pageUrl },
        ])}
      />
    </div>
  );
}
