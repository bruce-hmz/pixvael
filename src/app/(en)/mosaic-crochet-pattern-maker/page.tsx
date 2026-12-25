import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { MosaicCrochetStudio } from '@/components/studio/MosaicCrochetStudio';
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

const pageUrl = 'https://pixvael.com/mosaic-crochet-pattern-maker';

export const metadata: Metadata = buildLocalizedMetadata({
  route: '/mosaic-crochet-pattern-maker',
  locale: 'en',
  title: 'Free Mosaic Crochet Pattern Maker — Overlay X Chart & Written Rows',
  absoluteTitle: true,
  description:
    'Create two-color overlay mosaic crochet patterns from photos or grids free in your browser. Auto-places drop-down X (flo dc) stitches, generates US/UK row-by-row written instructions, yarn estimates, PNG chart, and CSV.',
});

const howTo: HowTo = {
  name: 'How to make an overlay mosaic crochet pattern from a photo or grid',
  steps: [
    {
      name: 'Upload a photo or pick a starter motif',
      text: 'Choose a JPG, PNG, or WebP image (converted 100% locally in your browser) or start with a blank, diamond, chevron, or heart mosaic chart.',
    },
    {
      name: 'Set chart size, yarn colors, and terms',
      text: 'Pick a preset (16×16 block up to 40×40 throw), customize Color A (odd rows) and Color B (even rows), select DK/Worsted/Bulky weight, and choose US or UK terms.',
    },
    {
      name: 'Edit drop-down X stitches and track rows',
      text: 'Click or drag from Row 3 upward to place or erase X (flo dc) stitches with optional L/R symmetry, then step through the Row-by-Row Mosaic Tracker.',
    },
    {
      name: 'Export PNG chart, written TXT, and CSV',
      text: 'Download a watermark-free PNG chart with X symbols and color gutter, save the complete written pattern (.txt), or export a yarn and stitch CSV.',
    },
  ],
};

const faqs = [
  {
    question: 'What does an X mean on a mosaic crochet chart?',
    answer:
      'In overlay mosaic crochet, an X marks a front-loop-only double crochet (US flo dc / UK flo tr) worked two rows below into the same color, dropping down in front of the contrasting row to form crisp geometric shapes without carrying yarn.',
  },
  {
    question: 'Why do X stitches start on Row 3 instead of Row 1?',
    answer:
      'Row 1 is a foundation single crochet row in Color A and Row 2 is a back-loop-only setup row in Color B. Because a drop-down flo dc anchors into the front loop two rows below (Row r − 2), Row 3 is the first row that can anchor into Row 1.',
  },
  {
    question: 'How does overlay mosaic crochet differ from C2C or tapestry crochet?',
    answer:
      'Tapestry crochet carries unused colors inside every row and C2C works diagonally in stitch blocks. Overlay mosaic crochet works one color per horizontal row from right to left (cutting or carrying at the border) and builds motifs solely with blo sc and drop-down X (flo dc) stitches.',
  },
  {
    question: 'Is this mosaic crochet pattern generator free and private?',
    answer:
      'Yes. All photo thresholding, X-stitch placement, PNG chart rendering, and TXT/CSV downloads run locally in your browser with zero server uploads and no watermarks.',
  },
];

export default function MosaicCrochetPatternMakerPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Mosaic crochet pattern maker"
        description="Convert photos or draw two-color overlay mosaic crochet charts with automatic drop-down X (flo dc) placement, US/UK row-by-row written instructions, live row tracker, yarn estimates, and watermark-free PNG export."
        facts={['Overlay X (flo dc) math', 'Color A / B row gutter', 'free · no account']}
        breadcrumbs={[
          { name: 'Mosaic Crochet Pattern Maker', href: '/mosaic-crochet-pattern-maker' },
        ]}
        note="100% browser-local. Zero uploads, zero watermarks, instant PNG, TXT, and CSV export."
      />

      <MosaicCrochetStudio locale="en" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Purpose-built for two-color overlay mosaic crochet">
        <p>
          Overlay mosaic crochet alternates Color A on odd rows and Color B on even rows,
          using plain back-loop single crochet (<code>blo sc</code>) and drop-down
          front-loop double crochet (<code>X</code> / <code>flo dc</code>) to cover the
          contrasting row below. Pixvael enforces real Row 3+ drop-down rules and resolves
          the finished visual fabric live as you edit.
        </p>
        <p className="mt-4">
          Exploring other yarn techniques? Try our{' '}
          <Link href="/c2c-crochet-pattern-maker">C2C crochet pattern maker</Link> for
          diagonal blankets, our{' '}
          <Link href="/crochet-tapestry-pattern-maker">Crochet tapestry pattern maker</Link>
          {' '}for multi-color RS/WS charts, or our{' '}
          <Link href="/filet-crochet-pattern-maker">Filet crochet pattern maker</Link> for
          open/filled mesh lettering.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'overlay engine',
            title: 'Real Row 3+ drop-down X logic',
            body: 'Shows both the active Color A / Color B row gutter and the resolved finished fabric, with crisp X symbols and live blo/flo run-length counts.',
          },
          {
            label: 'photo to mosaic',
            title: '2-color dithering & X auto-solver',
            body: 'Converts local photos into clean two-color overlay mosaic charts without adjacent X collisions, ready for click-drag touch-ups.',
          },
          {
            label: 'yarn & export',
            title: 'US/UK written rows & PNG/TXT/CSV',
            body: 'Estimates DK, Worsted, or Bulky yardage including border stitches (BS), with watermark-free PNG charts and written TXT files.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Mosaic Crochet Pattern Maker',
          description:
            'Free browser-based overlay mosaic crochet pattern generator with 2-color photo conversion, drop-down X (flo dc) chart editor, US/UK written instructions, and watermark-free PNG/TXT/CSV export.',
          url: pageUrl,
          featureList: [
            'Two-color overlay mosaic crochet chart with automatic X (flo dc) solver',
            'Row-by-row written instructions in US and UK crochet terms',
            'Interactive mosaic row tracker with Color A/B gutter and checkmarks',
            'DK, Worsted, and Bulky yarn yardage and skein estimator',
            'Watermark-free PNG chart, written TXT, and CSV downloads',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Mosaic Crochet Pattern Maker', url: pageUrl },
        ])}
      />

      <StudioFaq faqs={faqs} />
      <StudioRelatedTools currentPath="/mosaic-crochet-pattern-maker" />
    </StudioPage>
  );
}
