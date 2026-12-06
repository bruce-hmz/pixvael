import type { Metadata } from 'next';
import Link from 'next/link';
import { PixelLanding } from '@/components/PixelLanding';
import { StudioInfoGrid, StudioProse } from '@/components/studio/StudioSections';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/photo-to-pixel-art';
const faqs = [
  {
    question: 'What is the best block size for a photo?',
    answer:
      'For a recognizable portrait or pet photo, start at 8 blocks across and raise it if the subject holds. Logos and simple shapes read well at 24-32, detailed scenes at 48-64.',
  },
  {
    question: 'What kind of photo converts best?',
    answer:
      'One clear subject, a simple background, and strong contrast convert most reliably. Faces, pets, and single objects keep their silhouette; busy scenes turn into noisy blocks.',
  },
  {
    question: 'Will pixel art from a photo look like a mosaic?',
    answer:
      'Not necessarily. With dithering enabled, a limited palette like 8-bit (PICO-8) recreates gradients with color mixing instead of harsh bands — the classic retro pixel-art look rather than a mosaic.',
  },
  {
    question: 'How do I turn a portrait photo into a clean pixel avatar?',
    answer:
      'Crop closely around the face and shoulders first, set block size to 8–12 px, enable Floyd-Steinberg dithering to soften skin shading, and compare Full color against PICO-8 using the split-screen slider before exporting.',
  },
];

export const metadata: Metadata = {
  title: 'Photo to Pixel Art — Turn Any Photo Into Pixel Art',
  description:
    'Turn any photo into pixel art online without AI. Presets for portraits, pets, and scenery with palettes, dithering, and crisp PNG export — free, no upload.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Photo to Pixel Art — Turn Any Photo Into Pixel Art',
    description:
      'Turn photos into pixel art in your browser with portraits, pets, and scenery presets. Free, private, no signup.',
    url: pageUrl,
    images: [{ url: '/hero-portrait-v2.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-portrait-v2.jpg'] },
};

export default function PhotoToPixelArtPage() {
  return (
    <PixelLanding
      currentPath="/photo-to-pixel-art"
      eyebrow="/ photo to pixel art"
      breadcrumbs={[{ name: 'Image to Pixel Art', href: '/image-to-pixel-art' }]}
      title="Photo to pixel art"
      description="Drop a photo and turn it into pixel art in seconds. Pick the right block size for your subject, choose a palette, and export a sharp PNG — entirely in your browser."
      defaultPixelSize={8}
      defaultPaletteId="full"
      facts={['photo input', 'PNG output', 'no upload']}
      howTo={{
        name: 'How to turn a photo into pixel art',
        steps: [
          { name: 'Drop in a photo', text: 'Use any photo from your camera roll or desktop. It stays on your device — conversion runs in the browser.' },
          { name: 'Pick the right block size', text: 'Portraits keep their shape around 8-16 blocks; busy scenes need more blocks to stay readable.' },
          { name: 'Choose palette and dithering', text: 'Full color for realism, or retro palettes for an 8-bit feel; dithering recovers shading in skies and skin tones.' },
          { name: 'Export a sharp PNG', text: 'Download pixel art that stays crisp as an avatar, print, or profile image.' },
        ],
      }}
      faqs={faqs}
    >
      <StudioProse title="Photo to pixel art by subject">
        <p>
          The right settings depend on what is in the photo. Portraits keep
          their likeness at 8-16 blocks wide — start with the 8-bit (PICO-8)
          palette and dithering on, which recovers shading in the face without
          muddying the pixels. Pets convert well because fur reads as chunky
          texture; a block size of 8 hides messy fur detail while keeping the
          animal readable. Landscapes and skies need dithering most: smooth
          gradients band badly under plain quantization, and Floyd-Steinberg
          error diffusion is what keeps a sunset looking like a sunset.
          However you start, turning a photo into pixel art comes down to the
          same three dials — block size, palette, and dithering.
        </p>
      </StudioProse>

      <StudioProse title="From photo to finished pixel art in three steps">
        <p>
          First, choose a photo with one clear subject and a simple background —
          it will always convert better than a busy scene. Second, set the block
          size by the detail you want: small blocks preserve features, large
          blocks read as bold pixel art. Third, pick a palette that fits the
          mood — full color for realism, retro 16-color for 8-bit charm, Game
          Boy greens for handheld nostalgia. JPG and WebP photos work
          identically; use the{' '}
          <Link
            href="/jpg-to-pixel-art"
           
          >
            JPG
          </Link>{' '}
          or{' '}
          <Link
            href="/webp-to-pixel-art"
           
          >
            WebP
          </Link>{' '}
          converters for format-specific tips, and the{' '}
          <Link
            href="/minecraft-pixel-art"
           
          >
            Minecraft planner
          </Link>{' '}
          if the pixel art is destined for a block build.
         For the full walkthrough of every
          control — grids, palettes, dithering, and export — start with the{' '}
          <Link
            href="/image-to-pixel-art"
           
          >
            image to pixel art
          </Link>{' '}
          guide.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'portrait',
            title: 'Faces read best at 8-16',
            body: 'A small block size keeps eyes and jawlines recognizable; dithering restores skin shading.',
          },
          {
            label: 'pet',
            title: 'Fur becomes texture',
            body: 'Furry subjects convert beautifully — blocky fur reads as intentional pixel texture.',
          },
          {
            label: 'scenery',
            title: 'Gradients need dithering',
            body: 'Skies and sunsets band without error diffusion; toggle dithering for smooth transitions.',
          },
        ]}
      />
      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Photo to Pixel Art',
          description:
            'Free online photo to pixel art converter with per-subject block size guidance, palettes, and dithering — runs locally in your browser.',
          url: pageUrl,
          featureList: [
            'Local photo conversion',
            'Subject-based block size guidance',
            'PICO-8 / Game Boy palettes',
            'Floyd-Steinberg dithering',
            'Sharp PNG export',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Image to Pixel Art', url: 'https://pixvael.com/image-to-pixel-art' },
          { name: 'Photo to Pixel Art', url: pageUrl },
        ])}
      />
    </PixelLanding>
  );
}
