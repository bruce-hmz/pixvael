import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { DiamondPaintingStudio } from '@/components/studio/DiamondPaintingStudio';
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

const pageUrl = 'https://pixvael.com/diamond-painting-pattern-maker';

export const metadata: Metadata = buildLocalizedMetadata({
  route: '/diamond-painting-pattern-maker',
  locale: 'en',
  title: 'Free Diamond Painting Pattern Maker — Photo to DMC Drill Chart',
  absoluteTitle: true,
  description:
    'Free online diamond painting pattern maker. Convert photos or edit starter kits into square (2.5mm) or round (2.8mm) DMC drill charts with 200-drill bag counts and watermark-free PNG/CSV export.',
});

const howTo: HowTo = {
  name: 'How to create a custom DMC diamond painting pattern',
  steps: [
    {
      name: 'Pick a starter kit or upload your own photo',
      text: 'Start from 4 built-in diamond art motifs or upload any JPG, PNG, or WebP photo directly in your browser with zero server uploads.',
    },
    {
      name: 'Choose Square (2.5mm) or Round (2.8mm) drills and canvas size',
      text: 'Select a standard canvas preset (15×15 cm, 20×20 cm, 20×30 cm, 30×40 cm) or set custom drill dimensions. Pixvael computes exact physical dimensions and drill counts.',
    },
    {
      name: 'Refine DMC colors, symbols, and single-color focus',
      text: 'Adjust max DMC colors (6–36), toggle Floyd-Steinberg dithering, click any cell to touch up drills, or highlight a single DMC code while kitting.',
    },
    {
      name: 'Export printable 10×10 DMC chart PNG and drill bag CSV',
      text: 'Download a crisp watermark-free chart with 10×10 gridlines, numbered rulers, DMC symbols, and a 200-drill bag shopping CSV with +15% spare drills.',
    },
  ],
};

const faqs = [
  {
    question: 'What is the difference between square (2.5mm) and round (2.8mm) diamond drills?',
    answer:
      'Square drills measure 2.5×2.5 mm and snap edge-to-edge for a full-coverage mosaic (40 drills per 10 cm). Round drills have a 2.8 mm pitch (~35.7 drills per 10 cm) and are faster to place with a slightly softer canvas sparkle.',
  },
  {
    question: 'How many DMC drill colors and symbols are included?',
    answer:
      'Pixvael maps your artwork to 48 real-world DMC diamond painting color codes (including 310 Black, B5200 Snow White, and vibrant jewel tones), each paired with a distinct high-contrast chart symbol.',
  },
  {
    question: 'How does the 200-drill bag calculator work?',
    answer:
      'Every DMC color row counts exact drills on your canvas, adds a +15% spare drill buffer for popped or misshapen drills, and divides by standard 200-drill resealable bags so you know exactly how many packs to order.',
  },
  {
    question: 'Is the printable diamond painting chart free and watermark-free?',
    answer:
      'Yes. Everything runs 100% locally in your browser—no account, no server upload, and no watermark on your printable 10×10 DMC symbol PNG or CSV drill inventory.',
  },
];

export default function DiamondPaintingPatternMakerPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Diamond painting pattern maker"
        description="Convert photos or customize starter kits into printable DMC diamond painting charts right in your browser. Switch between 2.5mm square and 2.8mm round drills, estimate 200-drill bags with +15% spare, and export watermark-free PNG & CSV."
        facts={['48 DMC drill codes & symbols', 'Square 2.5mm & Round 2.8mm', 'free · no watermark']}
        breadcrumbs={[
          { name: 'Diamond Painting Pattern Maker', href: '/diamond-painting-pattern-maker' },
        ]}
        note="100% browser-local. Models true 2.5mm square and 2.8mm round drill pitches with zero uploads."
      />

      <DiamondPaintingStudio locale="en" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Purpose-built for DMC diamond drills, not generic pixel grids">
        <p>
          A real diamond painting chart needs more than resized pixels: it
          depends on physical drill pitch (2.5 mm square vs. 2.8 mm round),
          high-contrast symbols printed inside every cell, 10×10 grid rulers for
          sectioning release paper, and a reliable +15% spare drill count per
          DMC bag. Pixvael handles all of that locally in one workspace.
        </p>
        <p className="mt-4">
          Enjoy grid-based crafts? Try our{' '}
          <Link href="/cross-stitch-font-generator">Cross stitch font generator</Link>
          , design fuse bead boards in the{' '}
          <Link href="/perler-bead-pattern-maker">Perler bead pattern maker</Link>
          , or build woven bracelets with the{' '}
          <Link href="/bead-loom-pattern-maker">Bead loom pattern maker</Link>.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'dmc drills',
            title: '48 real DMC codes & chart symbols',
            body: 'Quantize any photo to real DMC drill numbers with distinct symbols and toggle single-color highlight mode while placing.',
          },
          {
            label: 'square & round',
            title: 'True 2.5mm & 2.8mm canvas sizing',
            body: 'Switch between square and round drills on 15×15 to 30×40 cm presets or custom dimensions with instant cm/inch totals.',
          },
          {
            label: 'kit ready',
            title: '200-drill bag CSV & 10×10 PNG',
            body: 'Export a watermark-free 10×10 symbol chart with DMC legend plus a +15% spare bag shopping list CSV.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Diamond Painting Pattern Maker',
          description:
            'Free browser-based diamond painting pattern generator with 48 DMC drill codes, square (2.5mm) and round (2.8mm) drill sizing, 200-drill bag calculator, and watermark-free PNG/CSV export.',
          url: pageUrl,
          featureList: [
            '48 real DMC diamond drill codes with high-contrast chart symbols',
            'Authentic 2.5mm square and 2.8mm round drill pitch sizing',
            '4 starter diamond art kits plus photo-to-DMC converter with dithering',
            'Single-color DMC highlight mode and click-to-paint canvas',
            'Watermark-free 10×10 printable PNG chart and +15% spare CSV bag list',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Diamond Painting Pattern Maker', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} title="Diamond painting pattern maker FAQ" />
      <StudioRelatedTools currentPath="/diamond-painting-pattern-maker" />
    </StudioPage>
  );
}
