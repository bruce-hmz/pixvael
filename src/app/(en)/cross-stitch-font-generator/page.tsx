import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { CrossStitchFontStudio } from '@/components/studio/CrossStitchFontStudio';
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

const pageUrl = 'https://pixvael.com/cross-stitch-font-generator';

export const metadata: Metadata = buildLocalizedMetadata({
  route: '/cross-stitch-font-generator',
  locale: 'en',
  title: 'Free Cross Stitch Font Generator — Alphabet & Name Pattern Maker',
  absoluteTitle: true,
  description:
    'Free online cross stitch font generator with serif, cursive script, block, and mini alphabets. Compute Aida 14ct/16ct/18ct dimensions, DMC floss skeins, and export watermark-free PNG/CSV.',
});

const howTo: HowTo = {
  name: 'How to create a custom cross stitch text pattern',
  steps: [
    {
      name: 'Type your name, quote, or monogram',
      text: 'Enter single-line or multi-line text, including numbers and ♥ or ★ motifs, or start from a quick sampler preset.',
    },
    {
      name: 'Choose an alphabet style and decorative border',
      text: 'Switch between Classic Serif, Cursive Script, Bold Block, and Mini Tag fonts, adjust letter/line spacing, and pick a corner-heart or scallop frame.',
    },
    {
      name: 'Select your Aida fabric count and DMC floss colors',
      text: 'Pick 11ct, 14ct, 16ct, 18ct, or 22ct fabric to see exact stitched dimensions, recommended +3 inch fabric cut size, and 8m DMC skein estimates.',
    },
    {
      name: 'Export printable 10×10 symbol chart PNG or DMC CSV',
      text: 'Download a crisp watermark-free chart with 10×10 major gridlines, stitch symbols, and DMC floss legend, or copy the symbol grid.',
    },
  ],
};

const faqs = [
  {
    question: 'What cross stitch font styles are included?',
    answer:
      'Pixvael includes four built-in pixel-accurate alphabets: Classic Serif (7 stitches tall with upper and lowercase), Cursive Script (9 stitches tall for wedding and baby samplers), Bold Block (7 stitches tall), and Mini Tag (5 stitches tall for bookmarks and gift tags).',
  },
  {
    question: 'How does Aida fabric count affect the finished text size?',
    answer:
      'Higher Aida counts pack more stitches per inch, making your finished lettering smaller and finer. For example, a 70-stitch-wide phrase measures 5.0 inches wide on 14ct Aida, 3.89 inches on 18ct Aida, and 6.36 inches on 11ct Aida. Pixvael also adds a 3-inch margin on every side for your fabric cut size.',
  },
  {
    question: 'How many DMC floss skeins do I need for lettering?',
    answer:
      'A standard 8-meter 6-strand DMC skein yields about 24 meters of 2-strand stitching. Pixvael automatically calculates total stitches, estimated 2-strand meters, and 8m skein counts for each DMC color in your chart.',
  },
  {
    question: 'Is the printable cross stitch chart PNG completely free without watermarks?',
    answer:
      'Yes. Every chart exports locally in your browser with 10×10 major gridlines, numbered coordinate ticks, DMC symbols, and a color key—100% free, with no account, server upload, or watermark.',
  },
];

export default function CrossStitchFontGeneratorPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Cross stitch font generator"
        description="Turn names, quotes, and monograms into printable cross-stitch alphabet charts right in your browser. Compare serif, cursive script, block, and mini fonts with real Aida size math and DMC floss skein counts."
        facts={['4 alphabet styles', '11ct–22ct Aida & DMC math', 'free · no watermark']}
        breadcrumbs={[{ name: 'Cross Stitch Font Generator', href: '/cross-stitch-font-generator' }]}
        note="100% browser-local. Exports 10×10 symbol charts, DMC floss lists, and fabric cut dimensions with zero uploads."
      />

      <CrossStitchFontStudio locale="en" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Modern cross-stitch lettering without 1990s web forms or $5 PDFs">
        <p>
          Classic cross-stitch text generators either force you to reload clunky
          single-line pages for every font tweak or lock printable charts behind
          paid PDF downloads. Pixvael updates your sampler live as you type—with
          multi-line alignment, decorative borders, 24 real DMC floss codes, and
          automatic 10×10 chart grids ready for your hoop or Q-snap.
        </p>
        <p className="mt-4">
          Working on other grid crafts? Convert photos into counted thread or
          yarn projects with our{' '}
          <Link href="/crochet-tapestry-pattern-maker">Crochet tapestry pattern maker</Link>
          , design mesh lace on the{' '}
          <Link href="/filet-crochet-pattern-maker">Filet crochet pattern maker</Link>
          , or draw custom sprites in the{' '}
          <Link href="/pixel-art-editor">Pixel art editor</Link>.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: '4 fonts',
            title: 'Serif, cursive script, block & mini',
            body: 'Switch instantly between traditional serif samplers, flowing cursive lettering, bold varsity blocks, and compact 5-stitch tags.',
          },
          {
            label: 'fabric math',
            title: '11ct to 22ct Aida & cut size',
            body: 'See exact finished dimensions in inches and centimeters plus recommended fabric cut dimensions with a 3-inch framing margin.',
          },
          {
            label: 'print ready',
            title: '10×10 grid, DMC symbols & CSV',
            body: 'Download watermark-free PNG charts with coordinate rulers and DMC skein estimates, or export a clean CSV shopping list.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Cross Stitch Font Generator',
          description:
            'Free browser-based cross stitch alphabet and text pattern generator with 4 font styles, Aida fabric count sizing, DMC floss skein calculator, and watermark-free PNG/CSV export.',
          url: pageUrl,
          featureList: [
            'Classic Serif, Cursive Script, Bold Block, and Mini Tag cross-stitch fonts',
            'Multi-line text alignment, letter/line spacing, and decorative sampler borders',
            '11ct, 14ct, 16ct, 18ct, and 22ct Aida finished size & +3 inch cut calculator',
            '24 real DMC floss codes with stitch symbols, meters, and 8m skein estimates',
            'Watermark-free 10×10 printable PNG chart and DMC CSV shopping list export',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Cross Stitch Font Generator', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} title="Cross stitch font generator FAQ" />
      <StudioRelatedTools currentPath="/cross-stitch-font-generator" />
    </StudioPage>
  );
}
