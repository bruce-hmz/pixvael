import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { KandiPatternStudio } from '@/components/studio/KandiPatternStudio';
import { buildHreflangAlternates } from '@/lib/i18n';
import {
  StudioFaq,
  StudioHero,
  StudioHowTo,
  StudioInfoGrid,
  StudioPage,
  StudioProse,
  StudioRelatedTools,
} from '@/components/studio/StudioSections';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
  type HowTo,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/kandi-pattern-maker';

const howTo: HowTo = {
  name: 'How to design a Kandi cuff or pony bead pattern',
  steps: [
    {
      name: 'Pick Peyote, Multi-Stitch, or Flat Ladder stitch',
      text: 'Choose Peyote stitch (columns staggered vertically) or Multi-Stitch (rows staggered horizontally) for tubular cuffs, or Flat Ladder for panels and charms.',
    },
    {
      name: 'Set wrist size or upload an image',
      text: 'Use the Small (28), Medium (32), or Large (36) even-count wrist presets — or upload a photo or logo to convert it into 9×6mm pony beads automatically.',
    },
    {
      name: 'Paint beads with mirror symmetry and eyedropper',
      text: 'Pick from 24 opaque, neon, and pastel pony bead colors and draw directly on the staggered grid. Toggle Mirror L/R to build symmetric cuffs in half the time.',
    },
    {
      name: 'Export your printable chart, bead counts, and row guide',
      text: 'Check exact bead totals and stretch cord length, then download a watermark-free PNG chart, bead shopping CSV, or copy the bottom-up stringing rows.',
    },
  ],
};

const faqs = [
  {
    question: 'How many pony beads around the wrist do I need for a Kandi cuff?',
    answer:
      'Standard barrel pony beads measure 9 mm in diameter by 6 mm wide along the string hole. Most adult cuffs use an even count between 28 and 36 beads around: 28 beads (~6.6 in / 168 mm) for small wrists, 32 beads (~7.6 in / 192 mm) for average wrists, and 36 beads (~8.5 in / 216 mm) for larger wrists or looser fits.',
  },
  {
    question: 'What is the difference between Peyote stitch and Multi-Stitch Kandi cuffs?',
    answer:
      'Both stitches interlock beads like bricks so the cuff feels sturdy and tight, but they stagger along different axes. Peyote stitch staggers alternating columns vertically by half a bead and is worked continuously around a starting strip, while Multi-Stitch builds row-by-row with alternating rows shifted horizontally by half a bead. Always pick an even bead count around the wrist for seamless tubular cuffs.',
  },
  {
    question: 'Can I convert a photo or logo into a Kandi cuff pattern?',
    answer:
      'Yes. Click "Upload Photo / Logo → Kandi Cuff" and Pixvael samples your image at the exact staggered 6×9 mm bead centers so shapes stay proportionate instead of stretching vertically. Use the Max Bead Colors slider (2–12 colors) to match the pony beads you already own.',
  },
  {
    question: 'What stretch cord thickness works best for 9×6mm pony beads?',
    answer:
      'Fabric-covered 0.8 mm to 1.0 mm elastic stretch cord holds knots tightly and resists snapping better than thin clear plastic stretch string. The cord estimate above includes an extra 35 cm tying tail so you do not run short on the final row.',
  },
  {
    question: 'Why does the bead grid use ovals instead of square pixels?',
    answer:
      'Real 9×6mm pony beads are rectangular barrels, not squares. Designing a cuff on a square pixel grid makes hearts, letters, and smiley faces look tall and stretched once strung. Pixvael renders true 6×9mm bead aspect ratios with real Peyote and Multi-Stitch stagger so your preview matches the finished bracelet.',
  },
  {
    question: 'Is this Kandi pattern maker free with no signup or watermark?',
    answer:
      'Yes — 100% free, no account required, and zero watermarks on PNG charts or CSV bead counts. Everything runs locally inside your browser.',
  },
  {
    question: 'Can I make Perler fuse bead charms to attach to my Kandi cuff?',
    answer:
      'Yes. Use our Perler Bead Pattern Maker for 29×29 square fuse-bead charms and necklaces, then attach the ironed Perler charm to the front of a Peyote or Multi-Stitch cuff designed right here.',
  },
];

export const metadata: Metadata = {
  title: {
    absolute: 'Free Kandi Pattern Maker — Peyote & Multi-Stitch Pony Bead Cuffs',
  },
  description:
    'Design custom Kandi cuffs and pony bead patterns on real staggered Peyote, Multi-Stitch, and Flat grids. Convert photos, calculate 9×6mm wrist sizing, and export PNG/CSV free.',
  alternates: {
    canonical: pageUrl,
    languages: buildHreflangAlternates('/kandi-pattern-maker'),
  },
  openGraph: {
    title: 'Free Kandi Pattern Maker — Peyote & Multi-Stitch Pony Bead Cuffs',
    description:
      'Free online Kandi & pony bead cuff designer with true 9×6mm bead ratios, Peyote and Multi-Stitch stagger, photo converter, cord calculator, and PNG/CSV export.',
    url: pageUrl,
    images: [{ url: '/hero-portrait-v2.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-portrait-v2.jpg'] },
};

export default function KandiPatternMakerPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Kandi pattern maker"
        description="Design Kandi cuffs, singles, and pony bead panels on true staggered Peyote and Multi-Stitch grids. Convert photos or paint 9×6 mm beads with mirror symmetry, wrist sizing, stretch cord estimates, and watermark-free PNG export."
        facts={['Peyote & Multi-Stitch', '9×6mm pony bead sizing', 'free · no watermark']}
        breadcrumbs={[
          { name: 'Kandi Pattern Maker', href: '/kandi-pattern-maker' },
        ]}
        note="100% browser-local. Pick an even bead count (28, 32, or 36) for seamless tubular cuffs."
      />

      <KandiPatternStudio />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="9×6mm pony bead wrist sizing & stitch quick guide">
        <p>
          Standard pony beads measure <strong>9 mm tall by 6 mm wide</strong>{' '}
          along the string hole. Because staggered Peyote and Multi-Stitch cuffs
          nestle tightly around your wrist, choosing the right even bead count
          before stringing Row 1 prevents tight cuffs that snap or loose cuffs
          that slide off your hand.
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-st-line bg-st-surface">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-st-line bg-st-sunken/70 text-xs uppercase tracking-wider text-st-ink-3">
                <th className="px-4 py-2.5">Wrist fit</th>
                <th className="px-4 py-2.5">Beads around (even)</th>
                <th className="px-4 py-2.5">Approx. circumference</th>
                <th className="px-4 py-2.5">Suggested cuff height</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-st-line text-st-ink-2">
              <tr>
                <td className="px-4 py-2.5 font-semibold text-st-ink">Small / Petite</td>
                <td className="px-4 py-2.5 font-mono text-xs">28 beads</td>
                <td className="px-4 py-2.5">~6.6 in (168 mm)</td>
                <td className="px-4 py-2.5">6–10 rows</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-st-ink">Medium / Standard</td>
                <td className="px-4 py-2.5 font-mono text-xs">32 beads</td>
                <td className="px-4 py-2.5">~7.6 in (192 mm)</td>
                <td className="px-4 py-2.5">8–12 rows</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-st-ink">Large / Over-sleeve</td>
                <td className="px-4 py-2.5 font-mono text-xs">36 beads</td>
                <td className="px-4 py-2.5">~8.5 in (216 mm)</td>
                <td className="px-4 py-2.5">10–16 rows</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          Making fuse-bead charms to hang from your cuff or kandi necklace? Pair
          this designer with our{' '}
          <Link href="/perler-bead-pattern-maker">
            Perler Bead Pattern Maker
          </Link>
          , or try our{' '}
          <Link href="/filet-crochet-pattern-maker">
            Filet Crochet Pattern Maker
          </Link>{' '}
          and{' '}
          <Link href="/spreadsheet-pixel-art">Spreadsheet Pixel Art Maker</Link>.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'real stagger',
            title: 'True Peyote & Multi-Stitch geometry',
            body: 'Renders authentic half-bead staggered columns (Peyote) and rows (Multi-Stitch) in real 6×9 mm proportions instead of distorting cuffs on a square grid.',
          },
          {
            label: 'photo to cuff',
            title: 'Stagger-aware photo converter',
            body: 'Drop any logo, emoji, or photo and cap active pony bead colors from 2 to 12 so your pattern fits the beads already sitting in your organizer box.',
          },
          {
            label: 'ready to string',
            title: 'Wrist sizing, cord length & row guide',
            body: 'Automatically totals every bead color, estimates stretch cord meters, and writes out bottom-up row instructions alongside your printable PNG chart.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Kandi Pattern Maker',
          description:
            'Free browser-based Kandi and pony bead cuff designer supporting Peyote, Multi-Stitch, and Flat Ladder grids, photo conversion, wrist sizing, and PNG/CSV export.',
          url: pageUrl,
          featureList: [
            'Authentic Peyote, Multi-Stitch, and Flat Ladder bead geometries',
            '24-color opaque, neon, and pastel 9×6mm pony bead palette',
            'Photo and logo to Kandi cuff converter with color capping',
            'Automatic wrist circumference, cuff height, and stretch cord calculator',
            'Printable PNG cuff blueprint, CSV bead count, and row-by-row guide',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Kandi Pattern Maker', url: pageUrl },
        ])}
      />

      <StudioFaq faqs={faqs} title="Kandi pattern maker FAQ" />
      <StudioRelatedTools currentPath="/kandi-pattern-maker" />
    </StudioPage>
  );
}
