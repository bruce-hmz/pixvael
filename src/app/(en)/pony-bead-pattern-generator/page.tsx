import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { PonyBeadStudio } from '@/components/studio/PonyBeadStudio';
import {
  StudioFaq,
  StudioHero,
  StudioHowTo,
  StudioInfoGrid,
  StudioPage,
  StudioProse,
  StudioRelatedTools,
} from '@/components/studio/StudioSections';
import { buildLocalizedMetadata } from '@/lib/i18n';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
  type HowTo,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/pony-bead-pattern-generator';

export const metadata: Metadata = buildLocalizedMetadata({
  route: '/pony-bead-pattern-generator',
  locale: 'en',
  title: 'Free Pony Bead Pattern Generator — 9×6mm BeadTin Chart & Kandi Maker',
  absoluteTitle: true,
  description:
    'Free online pony bead pattern generator for 9×6mm Kandi bracelets, keychains, and bead tapestries. Convert photos, design word cuffs, count BeadTin colors, and export PNG/CSV.',
});

const howTo: HowTo = {
  name: 'How to create a 9×6mm pony bead pattern',
  steps: [
    {
      name: 'Pick Motifs, Name/Word, or Photo mode',
      text: 'Start from 4 pony bead templates (Rainbow Heart, Kandi Smiley, Pixel Mushroom, Neon Checker), spell a custom word band, or upload any JPG/PNG/WebP image.',
    },
    {
      name: 'Choose Flat Grid or Brick Stagger layout',
      text: 'Switch between Flat Grid (keychains, charms, wall panels) and Brick Stagger (interlocking bracelets). Pixvael models real 9×6mm barrel proportions.',
    },
    {
      name: 'Paint with 24 BeadTin colors and track rows',
      text: 'Click any bead to paint with Opaque, Neon, Pastel, Pearl, or Glitter BeadTin shades, toggle Mirror L/R symmetry, and step through the live stringing row tracker.',
    },
    {
      name: 'Export printable PNG chart, BeadTin CSV, or stringing guide',
      text: 'Download a watermark-free chart with a 1-inch print scale bar, 500-bead bag estimates, stretch cord meters, and copyable row-by-row pickup formulas.',
    },
  ],
};

const faqs = [
  {
    question: 'What size are standard pony beads in this pattern generator?',
    answer:
      'Standard barrel pony beads measure 9 mm in diameter by 6 mm wide along the stringing axis. Pixvael renders true 6×9 mm (2:3) proportions so hearts, smiley faces, and letters do not stretch vertically when strung.',
  },
  {
    question: 'Should I use Flat Grid or Brick Stagger for pony bead patterns?',
    answer:
      'Use Flat Grid for square-stitch pony bead keychains, coasters, and wall tapestries where columns align straight up and down. Switch to Brick Stagger for interlocking bracelets and flat banners where alternating rows shift by half a bead.',
  },
  {
    question: 'How many 500-bead BeadTin bags do I need?',
    answer:
      'Pixvael automatically counts every BeadTin color in your design and calculates how many standard 500-bead bags you need, alongside estimated 0.8–1.0 mm stretch cord length in meters.',
  },
  {
    question: 'Is this pony bead pattern generator free without watermarks?',
    answer:
      'Yes. Everything runs locally in your browser with zero uploads, zero signup, and watermark-free PNG chart and CSV exports.',
  },
];

export default function PonyBeadPatternGeneratorPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Pony bead pattern generator"
        description="Design 9×6 mm pony bead keychains, Kandi bracelets, and bead tapestries right in your browser. Convert photos to BeadTin colors, spell custom words, calculate 500-bead bags and cord length, and export watermark-free PNG charts."
        facts={['24 BeadTin 9×6mm colors', 'Flat & Brick layouts', 'free · no watermark']}
        breadcrumbs={[
          { name: 'Pony Bead Pattern Generator', href: '/pony-bead-pattern-generator' },
        ]}
        note="100% browser-local. Models authentic 9×6 mm barrel bead proportions with 1-inch print scale calibration."
      />

      <PonyBeadStudio locale="en" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Purpose-built for 9×6mm barrel pony beads, not square pixels">
        <p>
          Unlike square fuse beads, standard 9×6 mm pony beads are taller than
          they are wide when strung in rows. Designing a pony bead keychain or
          wall tapestry on a generic 1:1 pixel grid distorts circles and text
          once assembled. Pixvael models true 6×9 mm barrel geometry, supports
          both Flat Square and Brick Stagger layouts, and computes exact
          500-bead bag quantities per BeadTin shade.
        </p>
        <p className="mt-4">
          Working on tubular Peyote or Multi-Stitch wrist cuffs? Try our{' '}
          <Link href="/kandi-pattern-maker">Kandi pattern maker</Link>.
          Weaving tiny Miyuki Delica 11/0 bracelets on a loom? Switch to the{' '}
          <Link href="/bead-loom-pattern-maker">Bead loom pattern maker</Link>,
          or iron fuse-bead charms on our{' '}
          <Link href="/perler-bead-pattern-maker">Perler bead pattern maker</Link>
          .
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'beadtin palette',
            title: '24 Opaque, Neon & Pastel shades',
            body: 'Quantize photos or paint directly with 24 curated BeadTin 9×6mm codes and see exact bead counts plus 500-piece bag estimates.',
          },
          {
            label: 'stringing guide',
            title: 'Live row tracker & pickup runs',
            body: 'Step row-by-row with the active coral highlight and read left-to-right bead counts (e.g. 3×BT-001, 4×BT-075) without losing your place.',
          },
          {
            label: 'print ready',
            title: 'Watermark-free PNG & CSV export',
            body: 'Export crisp printable charts with a 1-inch (25.4 mm) calibration bar, color legend, and a BeadTin shopping list CSV.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Pony Bead Pattern Generator',
          description:
            'Free browser-based 9×6mm pony bead pattern generator with Flat & Brick layouts, word mode, photo converter, BeadTin color list, and PNG/CSV export.',
          url: pageUrl,
          featureList: [
            'Authentic 9×6mm barrel pony bead aspect ratio (Flat Grid & Brick Stagger)',
            '24 BeadTin-style Opaque, Neon, Pastel, Pearl, and Glitter colors',
            'Photo-to-pony-bead converter with Floyd-Steinberg dithering and color cap',
            'Custom 5×7 word/name pony bead band generator',
            'Watermark-free printable PNG chart with 1-inch scale bar and CSV shopping list',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Pony Bead Pattern Generator', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} title="Pony bead pattern generator FAQ" />
      <StudioRelatedTools currentPath="/pony-bead-pattern-generator" />
    </StudioPage>
  );
}
