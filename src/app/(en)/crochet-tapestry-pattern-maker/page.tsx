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
  StudioRelatedTools,
} from '@/components/studio/StudioSections';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
  type HowTo,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/crochet-tapestry-pattern-maker';

const faqs = [
  {
    question: 'How do I read the bottom-up crochet tapestry chart and written rows?',
    answer:
      'Tapestry crochet is worked from the bottom up. Row 1 starts at the bottom right and reads right-to-left (RS ←). Row 2 reads left-to-right (WS →), alternating every row so your written stitch counts match your flat turning work.',
  },
  {
    question: 'How many yarn colors should I choose for tapestry crochet?',
    answer:
      'Beginners get the cleanest tension with 2 to 4 colors because carrying more strands inside single crochet stitches makes the fabric stiffer and bulkier. For detailed wall hangings, 5 to 8 colors work well when you float or use bobbins.',
  },
  {
    question: 'Why is there a Tall SC (0.85×) stitch ratio option?',
    answer:
      'Single crochet stitches are often slightly taller or wider depending on your hook size and tension. If your finished tapestry stretches vertically, switching to 0.85× reduces row count to keep portraits and circles closer to true proportions.',
  },
  {
    question: 'Does my image get uploaded to a server?',
    answer:
      'No. Image sampling, yarn color reduction, cell editing, row-by-row instructions, and PNG/CSV exports all run locally inside your browser.',
  },
];

export const metadata: Metadata = {
  title: {
    absolute: 'Crochet Tapestry Pattern Maker — Free Grid & Row Counter',
  },
  description:
    'Turn any photo or drawing into a crochet tapestry chart online. Pick stitch width, limit yarn colors, edit cells, and export printable row-by-row grids.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Crochet Tapestry Pattern Maker — Free Grid & Row Counter',
    description:
      'Convert any image into a numbered crochet tapestry pattern with yarn color counts and bottom-up row-by-row instructions — free and private in your browser.',
    url: pageUrl,
    images: [{ url: '/hero-portrait-v2.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-portrait-v2.jpg'] },
};

const howTo: HowTo = {
  name: 'How to make a crochet tapestry pattern from an image',
  steps: [
    {
      name: 'Upload a clear image',
      text: 'Choose a JPG, PNG, or WebP with bold shapes and strong contrast. Everything stays locally in your browser.',
    },
    {
      name: 'Set stitch width and yarn colors',
      text: 'Pick your stitch width (e.g., 30–60 stitches for a wall hanging or tote panel) and cap the yarn palette to 2–8 colors.',
    },
    {
      name: 'Clean up stray single stitches',
      text: 'Pick any yarn swatch on the left and click cells on the chart to remove isolated single-stitch speckles before crocheting.',
    },
    {
      name: 'Export your chart and written rows',
      text: 'Download the numbered printable PNG grid with 10-stitch guide lines, export the yarn estimate CSV, or copy the bottom-up RS/WS written rows.',
    },
  ],
};

export default function CrochetTapestryPatternMakerPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Crochet tapestry pattern maker"
        description="Convert any image into a numbered tapestry crochet chart with automatic yarn color reduction, bottom-up RS/WS written row instructions, and printable grid export."
        facts={['bottom-up RS/WS rows', 'yarn count & estimate', '100% browser-local']}
        breadcrumbs={[
          { name: 'Crochet Tapestry Pattern Maker', href: '/crochet-tapestry-pattern-maker' },
        ]}
        note="Free, no signup, no watermark. Images stay on your device."
      />

      <CraftPatternStudio mode="crochet" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Built for real tapestry crochet, not just generic pixel art">
        <p>
          Standard image pixelators give you raw RGB blocks with hundreds of
          colors and top-down coordinates—neither of which translates cleanly
          onto a crochet hook. This tool extracts your image&apos;s dominant
          yarn palette (A, B, C…), draws bold 10-stitch count lines with
          bottom-up row numbering, and automatically compiles alternating{' '}
          <strong>Right Side (RS ←)</strong> and{' '}
          <strong>Wrong Side (WS →)</strong> written rows so you can follow
          along without losing your place.
        </p>
        <p className="mt-4">
          Looking for single-color lace mesh lettering instead of multi-color
          tapestry? Open our{' '}
          <Link href="/filet-crochet-pattern-maker">
            Filet crochet pattern maker
          </Link>{' '}
          for 3-dc and 4-dc mesh charts. Working on fuse beads or retro sprites
          instead? Try our{' '}
          <Link href="/perler-bead-pattern-maker">
            Perler bead pattern maker
          </Link>{' '}
          with 29×29 pegboard guides, our{' '}
          <Link href="/pixel-art-converter">pixel art converter</Link>, our{' '}
          <Link href="/image-to-pixel-art">image to pixel art studio</Link>,
          or the{' '}
          <Link href="/minecraft-pixel-art-generator">
            Minecraft pixel art generator
          </Link>
          .
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'charts',
            title: '10-stitch guides & bottom-up rows',
            body: 'Row 1 starts at the bottom edge just like real tapestry and filet crochet graphs, with bold every-10-stitch dividers for quick counting.',
          },
          {
            label: 'cleanup',
            title: 'Click-to-paint stitch touch-up',
            body: 'Automatic color quantization often leaves 1-stitch speckles along borders. Click any cell to smooth edges before printing.',
          },
          {
            label: 'materials',
            title: 'Automatic stitch & yarn estimates',
            body: 'See exact stitch totals per yarn color plus a rough worsted-weight yardage/meter estimate and downloadable CSV shopping sheet.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Crochet Tapestry Pattern Maker',
          description:
            'Convert images into numbered crochet tapestry charts with yarn counts, stitch touch-up, and bottom-up RS/WS written row instructions.',
          url: pageUrl,
          featureList: [
            'Automatic yarn palette reduction (2–12 colors)',
            'Bottom-up RS/WS written row generator',
            '10-stitch gridlines and numbered axes',
            'Click-to-edit stitch touch-up',
            'Printable chart PNG, CSV yarn list, and TXT rows export',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Crochet Tapestry Pattern Maker', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} title="Crochet tapestry pattern FAQ" />
      <StudioRelatedTools currentPath="/crochet-tapestry-pattern-maker" />
    </StudioPage>
  );
}
