import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import {
  StudioFaq,
  StudioHero,
  StudioHowTo,
  StudioInfoGrid,
  StudioPage,
  StudioProse,
  StudioRelatedTools,
} from '@/components/studio/StudioSections';
import { TemplateGallery } from '@/components/studio/TemplateGallery';
import { buildLocalizedMetadata } from '@/lib/i18n';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
  type HowTo,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/perler-bead-patterns';

export const metadata: Metadata = buildLocalizedMetadata({
  route: '/perler-bead-patterns',
  locale: 'en',
  title: '18 Free Perler Bead Patterns — Easy 29×29 Pegboard Templates',
  absoluteTitle: true,
  description:
    '18 free easy Perler & Hama bead patterns sized for a single 29×29 pegboard — cute animals, retro hearts, RPG swords & holiday sprites with exact bead counts and printable PNGs.',
});

const howTo: HowTo = {
  name: 'How to make a free Perler bead pattern on a 29×29 pegboard',
  steps: [
    {
      name: 'Choose an easy bead pattern',
      text: 'Filter 18 beginner-friendly 16×16 designs across Cute & Animals, Gaming & RPG, Food & Icons, and Holiday & Seasonal.',
    },
    {
      name: 'Open 1:1 on a 29×29 pegboard',
      text: 'Click Open in Perler Maker to place every pixel onto one peg without blurry resampling and compute exact Perler color codes.',
    },
    {
      name: 'Swap colors to match your bead tray',
      text: 'Touch up single pegs, delete stray beads with the Empty brush, or switch colors to use beads you already own.',
    },
    {
      name: 'Download printable PNG and bead tally CSV',
      text: 'Export a crisp numbered pegboard grid and exact color shopping list with zero watermarks.',
    },
  ],
};

const faqs = [
  {
    question: 'Do all 18 Perler bead patterns fit on a standard 29×29 pegboard?',
    answer:
      'Yes. Every template is 16×16 beads or smaller, so each one centers cleanly inside a single standard 1×1 (29×29) square pegboard with comfortable ironing margin.',
  },
  {
    question: 'How does Pixvael keep template beads sharp without stray colors?',
    answer:
      'Unlike photo converters that blur edges across pegs, opening any template sends the exact 16×16 pixel grid 1:1 onto the 29×29 pegboard — 1 pixel equals 1 bead.',
  },
  {
    question: 'Do these templates work with Hama, Artkal, and IKEA Pyssla beads?',
    answer:
      'Yes. Standard 5mm square pegboards for Perler, Hama Midi, Artkal, and Pyssla share the same grid geometry, and every pattern uses 3 to 7 common bead shades.',
  },
  {
    question: 'Can I see exact bead counts per color before beading?',
    answer:
      'Yes. Clicking Open in Perler Maker immediately calculates total beads, Perler color codes (such as P01 White and P18 Black), and a downloadable CSV tally.',
  },
];

export default function PerlerBeadPatternsPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Free Perler bead patterns"
        description="18 easy fuse bead templates sized to fit a single 29×29 pegboard cleanly. Open any design 1:1 in the Perler Maker for exact color codes, bead counts, and watermark-free printable charts."
        facts={['Fits 1×1 (29×29) pegboard', 'Exact Perler bead counts', 'Printable PNG & CSV']}
        breadcrumbs={[{ name: 'Perler Bead Patterns', href: '/perler-bead-patterns' }]}
        note="100% free, zero watermarks, browser-local. One click loads 1:1 on a 29×29 board."
      />

      <TemplateGallery mode="perler" locale="en" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Clean 1-pixel-to-1-bead charts made for real pegboards">
        <p>
          Resizing screenshots onto a bead board often creates muddy anti-aliased
          edges and forces you to buy 15 extra bead shades. Every template above
          is hand-pixelated on a 16×16 grid using just 3 to 7 high-contrast
          shades so you can open it directly inside the{' '}
          <Link href="/perler-bead-pattern-maker">Perler Bead Pattern Maker</Link>{' '}
          at 1:1 peg scale.
        </p>
        <p className="mt-4">
          Want to edit the pixel outline first or draw your own charm from scratch?
          Click Edit Pixels on any card to open the{' '}
          <Link href="/pixel-art-editor">Pixvael Pixel Art Editor</Link>, or
          browse the{' '}
          <Link href="/pixel-art-templates">pixel art templates hub</Link> and{' '}
          <Link href="/kandi-pattern-maker">Kandi pony bead cuff maker</Link>.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: '1×1 pegboard',
            title: 'Zero board-seam guesswork',
            body: 'All 18 patterns measure 16×16 or smaller, leaving clean room around the edges on a single 29×29 square board.',
          },
          {
            label: 'shopping list',
            title: 'Exact bead tally per color',
            body: 'Know whether you have enough P18 Black or P01 White beads before pouring your pegboard.',
          },
          {
            label: 'editable',
            title: 'Swap bead colors in seconds',
            body: 'Click any peg in the maker to customize hair, eyes, or festive accents with zero paywalls.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Free Perler Bead Patterns',
          description:
            '18 free beginner-friendly Perler & Hama bead patterns sized for 29×29 pegboards with exact bead tallies and watermark-free printable charts.',
          url: pageUrl,
          featureList: [
            '18 curated 16×16 Perler and Hama bead templates',
            '1:1 lossless placement onto 29×29 pegboards',
            'Automatic Perler color code matching and bead counts',
            'Watermark-free printable PNG and CSV export',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Perler Bead Patterns', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} title="Free Perler bead patterns FAQ" />
      <StudioRelatedTools currentPath="/perler-bead-patterns" />
    </StudioPage>
  );
}
