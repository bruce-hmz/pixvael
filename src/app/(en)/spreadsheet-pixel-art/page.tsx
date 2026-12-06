import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { SpreadsheetPixelStudio } from '@/components/studio/SpreadsheetPixelStudio';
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

const pageUrl = 'https://pixvael.com/spreadsheet-pixel-art';

const howTo: HowTo = {
  name: 'How to turn an image into Excel or Google Sheets pixel art',
  steps: [
    {
      name: 'Upload a photo or choose a classroom starter image',
      text: 'Drop any PNG, JPG, or WebP from your computer. Transparent PNG backgrounds stay clean blank spreadsheet cells.',
    },
    {
      name: 'Pick grid columns and palette colors',
      text: 'Choose 20–32 columns for fast classroom color-by-number worksheets or 40–64 columns for detailed Excel pixel art, then limit the palette to 4–16 colors.',
    },
    {
      name: 'Choose Color-by-Number or Direct Colored workbook mode',
      text: 'Color-by-Number writes real conditional formatting rules into your .xlsx so typing 1, 2, 3 lights up each pixel in Excel and Google Sheets automatically.',
    },
    {
      name: 'Download .xlsx and open in Excel or Google Sheets',
      text: 'Double-click to open directly in Microsoft Excel, or upload into Google Sheets via File → Import → Upload to keep square columns and conditional formatting intact.',
    },
  ],
};

const faqs = [
  {
    question: 'How do I import the downloaded .xlsx pixel art into Google Sheets?',
    answer:
      'Open a blank sheet in Google Sheets, click File → Import → Upload, and select the .xlsx file you downloaded from Pixvael. Choose "Replace spreadsheet" or "Insert new sheet(s)". Google Sheets imports the square column widths, row heights, fill colors, and every Color-by-Number conditional formatting rule automatically.',
  },
  {
    question: 'How does the Color-by-Number conditional formatting workbook work?',
    answer:
      'Color-by-Number mode creates three tabs inside one .xlsx file: "Color by Number" (pre-filled with numbers 1 through N so you can see the completed picture), "Blank Student Grid" (empty bordered cells with all conditional formatting rules already wired up), and "Color Key" (each number matched to its hex color and cell count). Whenever a student types a number into the blank grid, the cell fills with its matching color automatically.',
  },
  {
    question: 'Why are the numbers invisible after typing them in Mystery Reveal mode?',
    answer:
      'When "Hide numbers once colored (Mystery Reveal)" is checked, each conditional formatting rule sets the font color identical to the background fill color. That way the number disappears as soon as the cell turns colored, making the finished pixel art look clean without distracting digits.',
  },
  {
    question: 'Can teachers use this to build self-checking Google Sheets mystery pictures?',
    answer:
      'Yes. Import the Color-by-Number workbook into Google Sheets, keep the pre-wired conditional formatting rules on the Blank Student Grid tab, and replace any static number cell with an IF formula pointing to a quiz answer cell (for example, =IF(B2="12", 3, "")). You save hours of setting up 10+ conditional formatting rules by hand.',
  },
  {
    question: 'Why did my image stretch in older Excel pixel art converters?',
    answer:
      'Default Excel and Google Sheets cells are roughly 3× wider than they are tall. Pixvael writes explicit column widths (2.8 character units) and row heights (16.5 pt) into the worksheet XML so every cell opens as a clean square right away.',
  },
  {
    question: 'Do I need to install a Google Workspace or Excel add-on?',
    answer:
      'No. Unlike marketplace add-ons that request broad Google Drive permissions, Pixvael builds standard .xlsx files 100% locally inside your browser — no login, no add-on install, and your images never leave your device.',
  },
  {
    question: 'What grid size works best for Excel and Google Sheets performance?',
    answer:
      'For classroom Color-by-Number sheets, 20 to 32 columns with 6 to 10 colors is ideal because students can finish it within a single class period. For detailed artwork in Excel or Google Sheets, 40 to 64 columns stays snappy while preserving crisp outlines.',
  },
  {
    question: 'Can I edit individual cells before downloading the .xlsx file?',
    answer:
      'Yes. Click any numbered swatch in the Color Key (or pick the Eraser) and click or drag directly on the spreadsheet preview above to clean up stray pixels before exporting.',
  },
];

export const metadata: Metadata = {
  title: {
    absolute: 'Spreadsheet Pixel Art Maker — Image to Excel & Google Sheets (.xlsx)',
  },
  description:
    'Convert any image into Excel and Google Sheets pixel art (.xlsx) for free. Export direct colored cells or classroom Color-by-Number workbooks with conditional formatting rules.',
  alternates: {
    canonical: pageUrl,
    languages: buildHreflangAlternates('/spreadsheet-pixel-art'),
  },
  openGraph: {
    title: 'Spreadsheet Pixel Art Maker — Image to Excel & Google Sheets (.xlsx)',
    description:
      'Turn any photo into a square-cell Excel & Google Sheets .xlsx workbook with real Color-by-Number conditional formatting rules — 100% free and local.',
    url: pageUrl,
    images: [{ url: '/hero-portrait-v2.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-portrait-v2.jpg'] },
};

export default function SpreadsheetPixelArtPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Spreadsheet pixel art maker"
        description="Turn any photo or icon into a ready-to-open Excel and Google Sheets (.xlsx) workbook. Export direct colored cells or Color-by-Number classroom sheets with real conditional formatting rules already wired up."
        facts={['real .xlsx download', 'conditional formatting', 'no add-on needed']}
        breadcrumbs={[
          { name: 'Spreadsheet Pixel Art', href: '/spreadsheet-pixel-art' },
        ]}
        note="Runs 100% locally in your browser. Zero permissions, zero uploads, zero watermarks."
      />

      <SpreadsheetPixelStudio />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Built for both Excel pixel art and Google Sheets classroom activities">
        <p>
          Most online spreadsheet pixel converters either require installing a
          Google Workspace add-on or dump raw unformatted RGB values into giant
          unreadable sheets. Pixvael generates a real, lightweight{' '}
          <code>.xlsx</code> workbook right inside your browser with square cell
          geometry already configured so your artwork opens cleanly in{' '}
          <strong>Microsoft Excel</strong>, <strong>Google Sheets</strong>, and{' '}
          <strong>LibreOffice Calc</strong>.
        </p>
        <p className="mt-4">
          In <strong>Color-by-Number</strong> mode, every color in your palette
          becomes a genuine OOXML conditional formatting rule on both the{' '}
          <em>Color by Number</em> answer sheet and a pre-bordered{' '}
          <em>Blank Student Grid</em> tab. Teachers can hand out the blank sheet
          for number-coloring activities or tie cells to <code>=IF(...)</code>{' '}
          quiz answers to create self-checking mystery pixel reveals in minutes.
        </p>
        <p className="mt-4">
          Looking for craft grids or game formats instead? Try our{' '}
          <Link href="/pixel-art-converter">pixel art converter</Link>,{' '}
          <Link href="/filet-crochet-pattern-maker">
            filet crochet pattern maker
          </Link>
          , <Link href="/perler-bead-pattern-maker">Perler bead pattern maker</Link>
          , or{' '}
          <Link href="/minecraft-pixel-art-generator">
            Minecraft pixel art generator
          </Link>
          .
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'conditional formatting',
            title: '3-tab Color-by-Number workbook',
            body: 'Exports Color by Number (live preview), Blank Student Grid (rules pre-wired), and Color Key in a single .xlsx file — ready for Excel or Google Sheets.',
          },
          {
            label: 'square cells',
            title: 'Auto-sized columns & rows',
            body: 'Sets matching column width and row height inside the worksheet XML so pixels render as crisp squares instead of stretched rectangles.',
          },
          {
            label: 'private & instant',
            title: 'No Marketplace add-on required',
            body: 'Generates standard .xlsx archives client-side with zero Google Drive permissions, zero accounts, and instant PNG or CSV backups.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Spreadsheet Pixel Art Maker',
          description:
            'Convert images into Excel and Google Sheets pixel art (.xlsx) with direct colored cells or classroom Color-by-Number conditional formatting rules.',
          url: pageUrl,
          featureList: [
            'Client-side .xlsx workbook export for Excel and Google Sheets',
            'Color-by-Number mode with real OOXML conditional formatting rules',
            'Auto-sized square spreadsheet columns and rows',
            'Interactive cell touch-up editor and Color Key tab',
            'PNG preview and numbered CSV matrix export',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Spreadsheet Pixel Art', url: pageUrl },
        ])}
      />

      <StudioFaq faqs={faqs} title="Spreadsheet pixel art FAQ" />
      <StudioRelatedTools currentPath="/spreadsheet-pixel-art" />
    </StudioPage>
  );
}
