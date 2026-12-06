import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import {
  StudioFaq,
  StudioHero,
  StudioHowTo,
  StudioInfoGrid,
  StudioPage,
  StudioProse,
  StudioRelatedTools,
} from '@/components/studio/StudioSections';
import { TemplateGallery } from '@/components/studio/TemplateGallery';
import { buildLocalizedMetadata } from '@/lib/i18n';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
  type HowTo,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/pixel-art-templates';

export const metadata: Metadata = buildLocalizedMetadata({
  route: '/pixel-art-templates',
  locale: 'en',
  title: '18 Free Editable Pixel Art Templates (16×16) | Pixvael',
  absoluteTitle: true,
  description:
    'Browse 18 free 16×16 editable pixel art templates — cute animals, RPG swords, retro hearts, food & holiday sprites. Open in the pixel editor or download transparent PNG.',
});

const howTo: HowTo = {
  name: 'How to customize and export a free pixel art template',
  steps: [
    {
      name: 'Pick a template by category',
      text: 'Filter between Cute & Animals, Gaming & RPG, Food & Icons, and Holiday & Seasonal 16×16 sprites.',
    },
    {
      name: 'Open directly in the Pixvael Pixel Editor',
      text: 'Click Edit in Pixel Editor to load all 16×16 pixels cleanly onto the interactive canvas with zero upload steps.',
    },
    {
      name: 'Recolor, mirror, or convert to fuse beads',
      text: 'Swap palettes, enable Mirror X/Y symmetry, or send any sprite straight to the 29×29 Perler bead pattern maker.',
    },
    {
      name: 'Download crisp watermark-free PNGs',
      text: 'Save an instant 16× transparent PNG from the gallery card or export 1×, 8×, 16×, or 32× PNGs inside the editor.',
    },
  ],
};

const faqs = [
  {
    question: 'Can I edit these 16×16 pixel art templates in my browser?',
    answer:
      'Yes. Clicking Edit in Pixel Editor opens the exact 16×16 pixel grid in the Pixvael Pixel Art Editor so you can recolor, erase, mirror, or resize up to 128×128 without signing up.',
  },
  {
    question: 'Are the template PNG downloads transparent and watermark-free?',
    answer:
      'Yes. Clicking PNG on any template card exports a crisp nearest-neighbor PNG with a transparent background and zero watermarks.',
  },
  {
    question: 'Can I turn these pixel art templates into Perler bead patterns?',
    answer:
      'Yes. Click Perler Chart on any card to load the sprite 1:1 onto a standard 29×29 pegboard with automatic fuse bead color codes and bead counts.',
  },
  {
    question: 'How many colors do these beginner templates use?',
    answer:
      'Each template uses between 3 and 7 high-contrast colors so beginners can study clean pixel outlines and easily remix palettes.',
  },
];

export default function PixelArtTemplatesPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Free editable pixel art templates"
        description="18 crisp 16×16 sprites you can edit in one click or download as watermark-free transparent PNGs. Built for indie game sprites, Discord icons, and beginner pixel practice."
        facts={['18 curated 16×16 sprites', 'One-click Pixel Editor load', 'Zero signup or watermark']}
        breadcrumbs={[{ name: 'Pixel Art Templates', href: '/pixel-art-templates' }]}
        note="100% browser-local templates — customize colors, mirror lines, or export crisp PNGs instantly."
      />

      <TemplateGallery mode="pixel" locale="en" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Remix 16×16 pixel art sprites instead of staring at a blank grid">
        <p>
          Starting from a clean 16×16 sprite teaches crisp pixel outlines, corner
          highlighting, and limited-palette shading faster than sketching from
          nothing. Click any card above to open it directly inside the{' '}
          <Link href="/pixel-art-editor">Pixvael Pixel Art Editor</Link>, swap
          colors with the Flood Fill bucket, or scale the grid to 24×24 and
          32×32.
        </p>
        <p className="mt-4">
          Working on physical crafts too? Every template links directly to our{' '}
          <Link href="/perler-bead-patterns">free 29×29 Perler bead patterns</Link>
          , or you can convert your own artwork and screenshots using the{' '}
          <Link href="/pixel-art-converter">pixel art converter</Link> and{' '}
          <Link href="/minecraft-pixel-art-generator">
            Minecraft pixel art generator
          </Link>
          .
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'templates',
            title: 'One-click editor handoff',
            body: 'No download-and-reupload loop — each template loads straight into the live drawing grid via URL.',
          },
          {
            label: 'crafts',
            title: '1:1 Perler pegboard ready',
            body: 'Every 16×16 sprite fits inside a single 29×29 fuse bead board with exact bead counts calculated automatically.',
          },
          {
            label: 'exports',
            title: 'Crisp transparent PNGs',
            body: 'Nearest-neighbor rendering keeps hard pixel edges sharp for Godot, Unity, PICO-8, and avatars.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Pixel Art Templates',
          description:
            '18 free editable 16×16 pixel art templates for sprites, icons, and fuse bead crafts.',
          url: pageUrl,
          featureList: [
            '18 curated 16×16 sprites across 4 categories',
            'Direct one-click loading in Pixvael Pixel Art Editor',
            'Instant watermark-free transparent PNG download',
            'Direct 1:1 Perler pegboard chart conversion',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Pixel Art Templates', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} title="Pixel art templates FAQ" />
      <StudioRelatedTools currentPath="/pixel-art-templates" />
    </StudioPage>
  );
}
