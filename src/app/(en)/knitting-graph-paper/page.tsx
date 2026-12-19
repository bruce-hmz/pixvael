import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { KnittingGraphPaperStudio } from '@/components/studio/KnittingGraphPaperStudio';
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

const pageUrl = 'https://pixvael.com/knitting-graph-paper';

export const metadata: Metadata = buildLocalizedMetadata({
  route: '/knitting-graph-paper',
  locale: 'en',
  title: 'Free Knitting Graph Paper Generator — True Gauge Rectangular Grids',
  absoluteTitle: true,
  description:
    'Generate free printable knitting graph paper scaled to your exact stitch and row gauge (4:5, 5:7, DK, Worsted). Export true-size vector SVG, 300 DPI PNG, and CSV with RS/WS row numbering.',
});

const howTo: HowTo = {
  name: 'How to print custom-ratio knitting graph paper at 100% scale',
  steps: [
    {
      name: 'Enter your swatch gauge (stitches & rows)',
      text: 'Choose per 10 cm or per 4 in, pick a yarn weight preset (Lace through Super Bulky, DK ≈ 4:5), or type your exact measured stitch and row counts.',
    },
    {
      name: 'Pick paper size, orientation, and scale mode',
      text: 'Select US Letter, A4, A3, or Tabloid in portrait or landscape. Use 100% True Size for exact millimeter stitch boxes or Fit Chart Count to center a fixed grid.',
    },
    {
      name: 'Configure knitting chart numbering and guides',
      text: 'Toggle flat knitting RS/WS row numbering, in-the-round numbering, bold 5- or 10-stitch intervals, center fold lines, and faint V-stitch overlays.',
    },
    {
      name: 'Export true-scale SVG, 300 DPI PNG, or sketch live',
      text: 'Click cells to test colorwork proportions, then download an exact-millimeter vector SVG, high-DPI print PNG with 1-inch & 5 cm rulers, or CSV spec.',
    },
  ],
};

const faqs = [
  {
    question: 'Why should knitting graph paper be rectangular instead of square?',
    answer:
      'Stockinette knit stitches are wider than they are tall—commonly around 4:5 or 5:7 (for example, 22 stitches by 28 rows per 10 cm makes each stitch 4.55 mm wide by 3.57 mm tall). Drawing on square graph paper makes finished sweaters, hearts, and cables look stretched horizontally when knitted.',
  },
  {
    question: 'How do I print the downloaded SVG or PNG at exact 100% actual size?',
    answer:
      'Open the downloaded vector SVG or high-DPI PNG and print at 100% scale (disable "Fit to page" in your browser or PDF dialog). Verify with a ruler against the 1-inch (25.4 mm) and 5 cm calibration bars printed at the bottom of the sheet.',
  },
  {
    question: 'What is the difference between Flat (RS/WS) and In the Round numbering?',
    answer:
      'In flat knitting charts, rows stack bottom-up with odd right-side (RS) rows numbered on the right edge and even wrong-side (WS) rows numbered on the left. In-the-round charts place every row number along the right edge because you always read right-to-left.',
  },
  {
    question: 'Is this knitting graph paper generator free and watermark-free?',
    answer:
      'Yes. Everything renders locally in your browser with zero uploads, no account, and completely watermark-free SVG, high-DPI PNG, and CSV downloads.',
  },
];

export default function KnittingGraphPaperPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Knitting graph paper generator"
        description="Generate printable rectangular knitting graph paper matched to your exact stitch and row gauge—never distorted squares. Supports US Letter, A4, A3, and Tabloid, flat RS/WS numbering, live colorwork sketching, true-scale SVG, and 300 DPI PNG export."
        facts={['True gauge rectangular cells', '100% mm SVG & 300 DPI PNG', 'free · no account']}
        breadcrumbs={[{ name: 'Knitting Graph Paper', href: '/knitting-graph-paper' }]}
        note="100% browser-local. Includes 1-inch (25.4 mm) and 5 cm calibration bars for accurate actual-size printing."
      />

      <KnittingGraphPaperStudio locale="en" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Sized to real stockinette gauge, not square pixels">
        <p>
          Standard graph paper forces a 1:1 square ratio, which distorts Fair Isle
          motifs, intarsia animals, and cable panels as soon as you cast on. By
          dividing your exact 10 cm or 4-inch swatch gauge, Pixvael calculates true
          millimeter stitch widths and row heights so every box matches the cloth
          coming off your needles.
        </p>
        <p className="mt-4">
          Working across other yarn and stitch crafts? Try our{' '}
          <Link href="/crochet-tapestry-pattern-maker">Crochet tapestry pattern maker</Link>
          , create mesh text charts on the{' '}
          <Link href="/filet-crochet-pattern-maker">Filet crochet pattern maker</Link>
          , or design custom lettering with the{' '}
          <Link href="/cross-stitch-font-generator">Cross stitch font generator</Link>.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'true gauge',
            title: 'Exact 10 cm & 4 in stitch ratios',
            body: 'Includes Lace through Super Bulky presets or custom half-stitch gauges with real millimeter cell dimensions and ratio readouts.',
          },
          {
            label: 'chart ready',
            title: 'Flat RS/WS & in-the-round axes',
            body: 'Number sheets bottom-up using traditional knitting conventions, add 5/10-stitch bold grids, center fold lines, and V-stitch guides.',
          },
          {
            label: 'print scale',
            title: 'Vector SVG, 300 DPI PNG & sketch pad',
            body: 'Test motifs right on the proportional grid, then print crisp Letter, A4, A3, or Tabloid sheets verified by built-in rulers.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Knitting Graph Paper Generator',
          description:
            'Free browser-based rectangular knitting graph paper generator scaled to stitch and row gauge with RS/WS numbering, live motif preview, vector SVG, and high-DPI PNG export.',
          url: pageUrl,
          featureList: [
            'Exact stitch and row gauge sizing in 10 cm or 4 inch swatches',
            'US Letter, A4, A3, and Tabloid portrait or landscape layouts',
            'Flat RS/WS, in-the-round, top-left, and blank chart numbering modes',
            'Interactive yarn swatch sketching pad with mirror symmetry',
            'True-scale millimeter vector SVG, 300 DPI PNG, and CSV spec exports',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Knitting Graph Paper', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} title="Knitting graph paper FAQ" />
      <StudioRelatedTools currentPath="/knitting-graph-paper" />
    </StudioPage>
  );
}
