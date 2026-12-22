import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { C2cCrochetStudio } from '@/components/studio/C2cCrochetStudio';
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

const pageUrl = 'https://pixvael.com/c2c-crochet-pattern-maker';

export const metadata: Metadata = buildLocalizedMetadata({
  route: '/c2c-crochet-pattern-maker',
  locale: 'en',
  title: 'Free C2C Crochet Pattern Maker — Diagonal Graph & Written Rows',
  absoluteTitle: true,
  description:
    'Convert photos or draw custom Corner-to-Corner (C2C) crochet patterns free in your browser. Generates diagonal row-by-row written instructions (US/UK), Standard & Mini C2C yarn estimates, PNG chart, and CSV.',
});

const howTo: HowTo = {
  name: 'How to make a C2C crochet pattern from a photo or grid',
  steps: [
    {
      name: 'Upload a photo or pick a starter motif',
      text: 'Choose a JPG, PNG, or WebP image (processed 100% locally in your browser) or start with a blank, heart, mountain, or cat C2C motif.',
    },
    {
      name: 'Set tile dimensions and C2C stitch type',
      text: 'Pick a project preset (12×12 square up to 40×40 afghan), select Standard C2C (dc) or Mini C2C (hdc), and choose US or UK crochet terms.',
    },
    {
      name: 'Clean up tiles and preview diagonal rows',
      text: 'Click or drag tiles on the grid with optional L/R mirror symmetry, then step through the Diagonal Row Tracker from Row 1 (bottom-right) upward.',
    },
    {
      name: 'Export PNG chart, written TXT, and CSV',
      text: 'Download a watermark-free PNG chart with color key, copy or save the complete diagonal row-by-row written pattern (.txt), or export a yarn CSV.',
    },
  ],
};

const faqs = [
  {
    question: 'How do you read a C2C crochet graph and diagonal written rows?',
    answer:
      'Corner-to-Corner (C2C) crochet starts at the bottom-right corner (Row 1, 1 tile) and works diagonally toward the top-left corner. Odd rows travel up-right (↗) and even rows travel down-left (↙), totaling Width + Height − 1 diagonal rows.',
  },
  {
    question: 'What is the difference between Standard C2C and Mini C2C?',
    answer:
      'Standard C2C builds each tile with chain 3 and 3 double crochets (US dc / UK tr), averaging roughly 1.8 cm per tile with worsted weight yarn. Mini C2C uses chain 2 and 2 half double crochets (US hdc / UK htr), producing tighter ~1.3 cm tiles for sharper pixel detail.',
  },
  {
    question: 'How does C2C crochet differ from tapestry crochet?',
    answer:
      'Tapestry crochet works horizontal bottom-up rows carrying unused yarn inside single crochet stitches. C2C works diagonally in square stitch blocks using bobbins for each color section, which makes blankets drape softer and grow faster.',
  },
  {
    question: 'Is this C2C crochet pattern generator free and private?',
    answer:
      'Yes. All photo color reduction, diagonal row calculation, PNG chart rendering, and TXT/CSV downloads run locally in your browser with zero server uploads and no watermarks.',
  },
];

export default function C2cCrochetPatternMakerPage() {
  return (
    <StudioPage>
      <StudioHero
        title="C2C crochet pattern maker"
        description="Turn any photo or pixel motif into a Corner-to-Corner (C2C) crochet graph with automatic diagonal row-by-row written instructions, live row tracker, Standard/Mini C2C yarn estimates, and watermark-free PNG export."
        facts={['Diagonal R1–Rn rows', 'Standard & Mini C2C', 'free · no account']}
        breadcrumbs={[
          { name: 'C2C Crochet Pattern Maker', href: '/c2c-crochet-pattern-maker' },
        ]}
        note="100% browser-local. Zero uploads, zero watermarks, instant PNG, TXT, and CSV export."
      />

      <C2cCrochetStudio locale="en" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Built specifically for diagonal Corner-to-Corner crochet">
        <p>
          Unlike flat horizontal charts, Corner-to-Corner graphghans grow diagonally from
          the bottom-right corner across <strong>W + H − 1</strong> rows—alternating
          up-right (↗) and down-left (↙) through increase, corner-turn, and decrease
          phases. Pixvael computes every diagonal run deterministically so you never
          miscount a color block or lose track of which corner to decrease on.
        </p>
        <p className="mt-4">
          Working on other yarn crafts? Switch to our{' '}
          <Link href="/crochet-tapestry-pattern-maker">Crochet tapestry pattern maker</Link>
          {' '}for horizontal RS/WS single-crochet charts, design mesh text on the{' '}
          <Link href="/filet-crochet-pattern-maker">Filet crochet pattern maker</Link>,
          or print true-gauge sheets with the{' '}
          <Link href="/knitting-graph-paper">Knitting graph paper generator</Link>.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'diagonal engine',
            title: 'Exact INC / TURN / DEC row math',
            body: 'Automatically alternates ↗ and ↙ directions from Row 1 to Row W+H−1 with US or UK crochet terms and an interactive row tracker.',
          },
          {
            label: 'photo to c2c',
            title: 'Local color reduction & tile editor',
            body: 'Convert photos into 2–10 yarn colors with optional dithering, then clean up stray tiles using click-drag painting and L/R mirror mode.',
          },
          {
            label: 'yarn & export',
            title: 'Finished dimensions, skeins & PNG/TXT/CSV',
            body: 'Estimates blanket width/height, bobbin color changes, and 170-yard skeins, with watermark-free PNG charts and written TXT files.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael C2C Crochet Pattern Maker',
          description:
            'Free browser-based Corner-to-Corner (C2C) crochet pattern generator with photo conversion, diagonal row-by-row written instructions, live row tracker, and watermark-free PNG/TXT/CSV export.',
          url: pageUrl,
          featureList: [
            'Photo to C2C crochet chart with 2–10 yarn color quantization',
            'Deterministic diagonal row-by-row written instructions (INC / TURN / DEC)',
            'Standard C2C (dc) and Mini C2C (hdc) size and yarn skein estimates',
            'Interactive diagonal row tracker with completion checkmarks',
            'Watermark-free PNG chart, written TXT, and CSV spec downloads',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'C2C Crochet Pattern Maker', url: pageUrl },
        ])}
      />

      <StudioFaq faqs={faqs} />
      <StudioRelatedTools currentPath="/c2c-crochet-pattern-maker" />
    </StudioPage>
  );
}
