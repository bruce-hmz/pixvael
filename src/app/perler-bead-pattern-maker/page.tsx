import type { Metadata } from 'next';
import Link from 'next/link';
import { CraftPatternStudio } from '@/components/studio/CraftPatternStudio';
import {
  StudioFaq,
  StudioHero,
  StudioHowTo,
  StudioInfoGrid,
  StudioPage,
  StudioProse,
} from '@/components/studio/StudioSections';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
  type HowTo,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/perler-bead-pattern-maker';

const faqs = [
  {
    question: 'What size is a standard Perler bead pegboard?',
    answer:
      'A standard large square Perler pegboard is 29 × 29 pegs (841 beads maximum). Pixvael includes one-click presets for 1×1 (29×29), 2×1 (58×29), 2×2 (58×58), and 3×3 (87×87) interlocking boards with orange divider lines at every 29th peg.',
  },
  {
    question: 'Does it preserve transparent PNG backgrounds as empty pegs?',
    answer:
      'Yes. Transparent pixels in PNG or WebP images stay empty on the pegboard instead of filling with white beads, and you can also select the Empty brush to erase unwanted background beads.',
  },
  {
    question: 'How accurate are the Perler bead color codes?',
    answer:
      'The converter matches every pixel to a curated 32-color standard Perler-compatible palette (such as P01 White, P18 Black, P05 Red, P03 Yellow, and P62 Turquoise) using perceptual RGB distance, then tallies exact bead counts per color.',
  },
  {
    question: 'Is there any file upload or watermark on exports?',
    answer:
      'No. All conversion, peg editing, and printable PNG/CSV exports run directly in your browser with no account and no watermark.',
  },
];

export const metadata: Metadata = {
  title: {
    absolute: 'Perler Bead Pattern Maker — Free 29×29 Grid & Color Counter',
  },
  description:
    'Convert any image into a Perler bead pattern online. Choose 29×29 pegboard layouts, match a 32-color fuse bead palette, edit cells, and export printable PNGs plus bead count CSVs.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Perler Bead Pattern Maker — Free 29×29 Grid & Color Counter',
    description:
      'Free browser Perler bead pattern generator with 29×29 pegboard dividers, exact bead counts, and printable grid export.',
    url: pageUrl,
    images: [{ url: '/hero-portrait-v2.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-portrait-v2.jpg'] },
};

const howTo: HowTo = {
  name: 'How to turn an image into a Perler bead pattern',
  steps: [
    {
      name: 'Upload an image or sprite',
      text: 'Drop in a PNG, JPG, or WebP. Transparent backgrounds automatically remain empty pegboard holes.',
    },
    {
      name: 'Choose your pegboard size',
      text: 'Select 1×1 (29×29), 2×1 (58×29), 2×2 (58×58), 3×3 (87×87), or set custom bead dimensions.',
    },
    {
      name: 'Match bead colors and touch up',
      text: 'Limit the active fuse bead colors to match what you have in stock, then click individual pegs to edit or erase stray beads.',
    },
    {
      name: 'Export your printable pattern and shopping list',
      text: 'Download the high-contrast printable PNG blueprint with 29×29 board dividers and the exact bead count CSV.',
    },
  ],
};

export default function PerlerBeadPatternMakerPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Perler bead pattern maker"
        description="Turn any image or sprite into a ready-to-iron Perler bead pattern. Match a 32-color fuse bead palette, split across 29×29 pegboards, edit individual pegs, and export exact bead counts."
        facts={['29×29 pegboard presets', '32 fuse bead colors', 'printable PNG & CSV']}
        breadcrumbs={[
          { name: 'Perler Bead Pattern Maker', href: '/perler-bead-pattern-maker' },
        ]}
        note="Free, browser-local, no signup. Transparent PNGs stay empty pegs."
      />

      <CraftPatternStudio mode="perler" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Sized for real 29×29 interlocking pegboards">
        <p>
          Multi-board fuse bead projects fail fastest when a design does not
          align cleanly across 29-peg seams. Pixvael lets you lock your canvas
          to standard 1×1, 2×1, 2×2, or 3×3 pegboard footprints and highlights
          every 29-peg board boundary directly on the chart and printable PNG so
          you can tape and iron sections cleanly.
        </p>
        <p className="mt-4">
          Looking for yarn crafts or digital sprites? Switch to our{' '}
          <Link href="/crochet-tapestry-pattern-maker">
            crochet tapestry pattern maker
          </Link>
          , our general{' '}
          <Link href="/image-to-pixel-art">image to pixel art converter</Link>,
          or the{' '}
          <Link href="/minecraft-map-art-generator">
            Minecraft map art generator
          </Link>
          .
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'pegboards',
            title: 'Exact 29×29 board boundaries',
            body: 'Bold orange dividers mark every 29-peg seam on multi-board layouts so you always know which pegboard you are placing.',
          },
          {
            label: 'inventory',
            title: 'Color cap & exact bead tally',
            body: 'Cap active colors to the beads you actually own and export a sorted CSV shopping list before starting.',
          },
          {
            label: 'precision',
            title: 'Transparent cutouts & peg eraser',
            body: 'Keep PNG sprite cutouts clean without filling background white beads, or erase edges cell by cell on the canvas.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Perler Bead Pattern Maker',
          description:
            'Free online Perler and fuse bead pattern generator with 29×29 pegboard presets, 32-color matching, peg editing, and printable PNG/CSV exports.',
          url: pageUrl,
          featureList: [
            'Standard 29×29, 58×29, 58×58, and 87×87 pegboard presets',
            '32-color Perler-compatible bead palette',
            'Transparent PNG cutout preservation & Empty peg eraser',
            '29-peg board divider lines and numbered coordinates',
            'Printable pattern PNG and bead count CSV export',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Perler Bead Pattern Maker', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} title="Perler bead pattern FAQ" />
    </StudioPage>
  );
}
