import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { PixelArtEditor } from '@/components/studio/PixelArtEditor';
import {
  StudioFaq,
  StudioHero,
  StudioHowTo,
  StudioInfoGrid,
  StudioPage,
  StudioProse,
  StudioRelatedTools,
} from '@/components/studio/StudioSections';
import { buildHreflangAlternates } from '@/lib/i18n';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
  type HowTo,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/pixel-art-editor';

const howTo: HowTo = {
  name: 'How to draw pixel art on a blank grid',
  steps: [
    {
      name: 'Pick a canvas size or starter sprite',
      text: 'Start with a 16×16 sprite preset, resize anywhere from 4×4 up to 128×128, or import an existing image onto the editable pixel grid.',
    },
    {
      name: 'Draw with symmetry, fill, and line tools',
      text: 'Use Pencil (B), Eraser (E), Fill Bucket (G), Eyedropper (I), and Line (L). Enable Mirror X, Mirror Y, or 4-Way symmetry to draw sprites twice as fast.',
    },
    {
      name: 'Refine colors with PICO-8, Bright 24, or Game Boy palettes',
      text: 'Click any swatch or pick a custom hex color, with 50-step Ctrl/Cmd+Z undo history and live grid lines.',
    },
    {
      name: 'Export crisp PNGs without watermarks',
      text: 'Choose 1× sprite scale or 8×/16×/32× upscaled PNG on either a transparent or solid white background — 100% free and local.',
    },
  ],
};

const faqs = [
  {
    question: 'Is this pixel art editor free and watermark-free?',
    answer:
      'Yes. Everything in the Pixvael Pixel Art Editor runs locally inside your browser with zero accounts, zero paywalls, and crisp PNG exports with no watermark.',
  },
  {
    question: 'Can I draw with left/right or 4-way mirror symmetry?',
    answer:
      'Yes. Click Mirror X, Mirror Y, or 4-Way above the canvas to paint symmetric characters, swords, snowflakes, and icons simultaneously with a single undo step per stroke.',
  },
  {
    question: 'Can I import a photo or sprite to edit pixel by pixel?',
    answer:
      'Yes. Click Import image below the canvas to load any PNG, JPG, or WebP onto the current grid size while preserving transparent areas, or convert photos at higher detail with the Pixel Art Converter first.',
  },
  {
    question: 'What PNG sizes can I export for games or printing?',
    answer:
      'Export at native 1× (1 pixel per cell for game engines like Godot, Unity, or RPG Maker) or crisp nearest-neighbor 8×, 16×, and 32× PNGs with optional transparent background.',
  },
];

export const metadata: Metadata = {
  title: {
    absolute: 'Free Pixel Art Editor & Maker — Draw Sprites Online | Pixvael',
  },
  description:
    'Free online pixel art editor and sprite maker. Draw on 8×8 to 128×128 grids with mirror symmetry, fill bucket, PICO-8/Game Boy palettes, starter sprites, and crisp PNG export.',
  alternates: {
    canonical: pageUrl,
    languages: buildHreflangAlternates('/pixel-art-editor'),
  },
  openGraph: {
    title: 'Free Pixel Art Editor & Maker — Draw Sprites Online | Pixvael',
    description:
      'Browser-based pixel art drawing canvas with symmetry mode, starter templates, PICO-8 & Game Boy palettes, and watermark-free PNG export.',
    url: pageUrl,
    siteName: 'Pixvael',
    images: [{ url: '/hero-portrait-v2.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-portrait-v2.jpg'] },
};

export default function PixelArtEditorPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Pixel art editor & sprite maker"
        description="Draw pixel art from scratch right in your browser. Sketch game sprites, avatars, and craft grids with Mirror X/Y/4-Way symmetry, flood fill, starter templates, PICO-8 palettes, and crisp watermark-free PNG export."
        facts={['Mirror X/Y/4-Way symmetry', '8×8 to 128×128 grid', '1× to 32× PNG export']}
        breadcrumbs={[{ name: 'Pixel Art Editor', href: '/pixel-art-editor' }]}
        note="Runs 100% locally in your browser. Zero uploads, zero signup, zero watermarks."
      />

      <PixelArtEditor locale="en" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Built for game sprites, icons, and craft blueprints">
        <p>
          Whether you are sketching 16×16 indie game tiles, crafting Discord
          emojis, or planning square designs for fuse beads and crochet, a
          dedicated blank canvas keeps every pixel under direct control. Right-click
          erases any cell immediately without switching tools, and 50-step Undo/Redo
          lets you experiment freely with symmetry lines or line drawing.
        </p>
        <p className="mt-4">
          Need to start from an existing photograph or artwork instead of drawing
          from scratch? Open our{' '}
          <Link href="/pixel-art-converter">pixel art converter</Link> to downsample
          photos automatically, build 52-block murals with the{' '}
          <Link href="/minecraft-pixel-art-generator">
            Minecraft pixel art generator
          </Link>
          , or create pegboard charts on the{' '}
          <Link href="/perler-bead-pattern-maker">Perler bead pattern maker</Link>.
        </p>
      </StudioProse>

      <StudioProse title="Symmetry mode, starter sprites, and crisp nearest-neighbor PNG export">
        <p>
          Starter templates (Heart, Sword, Cat, Mushroom, Ghost, Tree) give
          beginners an instant editable grid to remix, while experienced artists
          can switch between PICO-8, Bright 24, Game Boy greens, or custom hex
          colors. Every downloaded PNG keeps hard nearest-neighbor pixel edges so
          1× sprite sheets and 32× showcase graphics never blur.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'symmetry',
            title: 'Mirror X, Y, and 4-Way',
            body: 'Paint faces, swords, tiles, and geometric motifs symmetrically in half the clicks with live guide lines.',
          },
          {
            label: 'workflow',
            title: 'Pencil, Fill, Line & Picker',
            body: 'Fast keyboard shortcuts (B/E/G/I/L), Bresenham stroke interpolation, and instant right-click erase.',
          },
          {
            label: 'export',
            title: 'Transparent or White PNG',
            body: 'Download crisp 1× game sprites or 8×/16×/32× upscaled PNGs with zero watermarks and zero uploads.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Pixel Art Editor',
          description:
            'Free browser-based pixel art drawing editor with symmetry mode, PICO-8 & Game Boy palettes, starter sprites, image import, and crisp PNG export.',
          url: pageUrl,
          featureList: [
            '8×8 to 128×128 customizable pixel grid',
            'Mirror X, Mirror Y, and 4-Way symmetry drawing',
            'Pencil, Eraser, Flood Fill, Eyedropper, and Line tools',
            'PICO-8, Bright 24, and Game Boy color palettes',
            'Crisp 1× to 32× PNG export with transparent or white background',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Pixel Art Editor', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} title="Pixel art editor FAQ" />
      <StudioRelatedTools currentPath="/pixel-art-editor" />
    </StudioPage>
  );
}
