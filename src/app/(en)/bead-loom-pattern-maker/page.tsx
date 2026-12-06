import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { BeadLoomStudio } from '@/components/studio/BeadLoomStudio';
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

const pageUrl = 'https://pixvael.com/bead-loom-pattern-maker';

export const metadata: Metadata = buildLocalizedMetadata({
  route: '/bead-loom-pattern-maker',
  locale: 'en',
  title: 'Free Bead Loom Pattern Maker — Miyuki Delica 11/0 Bracelet Designer',
  absoluteTitle: true,
  description:
    'Free online bead loom pattern maker for Miyuki Delica 11/0 & seed bead bracelets. Design word cuffs, convert photos, track warp threads & weaving rows, and export PNG/CSV.',
});

const howTo: HowTo = {
  name: 'How to create a Miyuki Delica bead loom bracelet pattern',
  steps: [
    {
      name: 'Pick Motifs, Name/Word, or Photo mode',
      text: 'Start from 4 woven loom motifs (Southwest Diamond, Daisy Vine, Rainbow Chevron, Checker), spell a custom bracelet name, or upload any JPG/PNG/WebP photo.',
    },
    {
      name: 'Choose Miyuki Delica 11/0 or 11/0 Seed Bead sizing',
      text: 'Set warp columns (5–32) and length rows. Pixvael models true 1.6×1.3 mm Delica cylinder proportions and computes exact width, length, and N+1 warp threads.',
    },
    {
      name: 'Touch up beads with mirror symmetry and track rows',
      text: 'Click any cell to paint with 24 real Miyuki DB color codes, toggle Mirror L/R symmetry, and step through the live weaving row tracker.',
    },
    {
      name: 'Export printable chart PNG, DB shopping CSV, or row word chart',
      text: 'Download a crisp watermark-free loom grid with a 1-inch print scale bar, gram estimates per DB code, and copyable row-by-row bead pickup formulas.',
    },
  ],
};

const faqs = [
  {
    question: 'How many warp threads do I need for a bead loom bracelet?',
    answer:
      'Always string one more warp thread than the number of bead columns in your pattern (columns + 1). For example, an 11-bead-wide Miyuki Delica bracelet requires 12 warp threads seated evenly across your bead loom.',
  },
  {
    question: 'How accurate are the Miyuki Delica 11/0 dimensions and gram estimates?',
    answer:
      'Standard size 11/0 Miyuki Delica cylinder beads measure roughly 1.6 mm across the bead hole by 1.3 mm tall and average ~200 beads per gram. Pixvael renders real rectangular proportions instead of square pixels so diamonds, letters, and faces never stretch on the loom.',
  },
  {
    question: 'Can I make a name or word bead loom bracelet?',
    answer:
      'Yes. Switch to Name / Word mode, type up to 16 characters (A–Z, 0–9, or ♥), and choose your text, base, and border DB codes. Letters automatically orient cleanly along the bracelet length so they read left-to-right when worn.',
  },
  {
    question: 'Does this bead loom pattern maker add watermarks or require an account?',
    answer:
      'Never. Every printable loom PNG (including the 1-inch calibration bar), Miyuki DB shopping CSV, and row-by-row word chart is 100% free, local in your browser, and completely watermark-free.',
  },
];

export default function BeadLoomPatternMakerPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Bead loom pattern maker"
        description="Design Miyuki Delica 11/0 and seed bead loom bracelets right in your browser. Spell custom word bands, convert photos to real DB codes, track active weaving rows, and download watermark-free printable charts."
        facts={['Miyuki Delica 11/0 DB codes', 'N+1 warp & gram calculator', 'free · no watermark']}
        breadcrumbs={[{ name: 'Bead Loom Pattern Maker', href: '/bead-loom-pattern-maker' }]}
        note="100% browser-local. Renders authentic 1.6×1.3 mm Delica cylinder proportions and 1-inch print scale reference."
      />

      <BeadLoomStudio locale="en" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Built for real warp-and-weft looms, not square pixels">
        <p>
          Miyuki Delica 11/0 cylinder beads are wider than they are tall
          (1.6 mm × 1.3 mm), and sit in straight columns trapped between
          N + 1 vertical warp threads. Designing on a generic square pixel grid
          squashes woven bracelets and forces manual bead counting. Pixvael
          handles authentic aspect ratios, warp/weft thread length math, gram
          estimates per DB color code, and live row-by-row bead pickup formulas.
        </p>
        <p className="mt-4">
          Looking for other bead crafts? Design staggered 9×6 mm pony bead cuffs
          on our <Link href="/kandi-pattern-maker">Kandi pattern maker</Link>,
          build 29×29 iron-on fuse bead boards on the{' '}
          <Link href="/perler-bead-pattern-maker">Perler bead pattern maker</Link>
          , or grab ready-made starters in our{' '}
          <Link href="/perler-bead-patterns">free Perler bead patterns</Link>.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'miyuki delica',
            title: '24 real DB color codes + grams',
            body: 'Quantize photos or paint directly with real Miyuki DB codes and see exact bead totals plus estimated grams per color.',
          },
          {
            label: 'weaving guide',
            title: 'Live row tracker & word chart',
            body: 'Highlight your active weft row on the grid and read left-to-right pickup runs (e.g. 2×DB0010, 4×DB0724) without losing your place.',
          },
          {
            label: 'print ready',
            title: 'Warp lines & 1-inch scale bar',
            body: 'Printable PNG charts include N+1 warp guides, 5-row dividers, numbered coordinates, and a 25.4 mm calibration bar.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Bead Loom Pattern Maker',
          description:
            'Free browser-based Miyuki Delica 11/0 and seed bead loom pattern generator with word bracelet mode, photo converter, row weaving tracker, and PNG/CSV export.',
          url: pageUrl,
          featureList: [
            'Authentic 1.6×1.3mm Miyuki Delica 11/0 and 11/0 seed bead ratios',
            '24 real Miyuki DB color codes with bead count and gram estimates',
            'Name/word bracelet generator, 4 woven motifs, and photo-to-loom converter',
            'Live active row weaving tracker and row-by-row word chart export',
            'Watermark-free printable PNG chart with 1-inch scale bar and CSV list',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Bead Loom Pattern Maker', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} title="Bead loom pattern maker FAQ" />
      <StudioRelatedTools currentPath="/bead-loom-pattern-maker" />
    </StudioPage>
  );
}
