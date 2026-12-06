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

const pageUrl = 'https://pixvael.com/jpg-to-pixel-art';
const faqs = [
  {
    question: 'Is JPG the best format to convert to pixel art?',
    answer:
      'JPG works well for photos because the file already stores smooth color gradients. Pick a smaller block size (4-8) to keep detail, and enable dithering to recover shading in dark areas.',
  },
  {
    question: 'Do JPG compression artifacts affect the pixel art result?',
    answer:
      'Heavily compressed JPGs can show blocky noise that becomes extra color speckles after conversion. Use a block size of 8 or higher, or a limited palette like 8-bit (PICO-8), to smooth those artifacts away.',
  },
  {
    question: 'Can I convert a JPG without uploading it?',
    answer:
      'Yes. The conversion runs entirely in your browser — the image is decoded locally with Canvas and never leaves your device.',
  },
  {
    question: 'What format does the JPG pixelator export?',
    answer:
      'Always lossless PNG. Saving pixel art back as a JPG re-introduces blurry compression blocks around sharp pixel edges, so Pixvael exports hard-edged PNGs at 1 px/block, source size, or 2× scale.',
  },
];

export const metadata: Metadata = {
  title: 'JPG to Pixel Art — Free Online JPG Pixelator',
  description:
    'Convert any JPG or JPEG photo into crisp pixel art online without compression blur. Pick a block size and palette, add dithering, and export a lossless PNG — free, private, no upload.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'JPG to Pixel Art — Free Online JPG Pixelator',
    description:
      'Convert JPG photos to crisp, lossless PNG pixel art in your browser. Free, private, no signup — no upload, no watermark.',
    url: pageUrl,
    images: [{ url: '/hero-portrait-v2.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-portrait-v2.jpg'] },
};

export default function JpgToPixelArtPage() {
  return (
    <PixelLanding
      currentPath="/jpg-to-pixel-art"
      eyebrow="/ jpg to pixel art"
      breadcrumbs={[{ name: 'Image to Pixel Art', href: '/image-to-pixel-art' }]}
      title="JPG to pixel art"
      description="Drop a JPG photo and get crisp pixel art in seconds. Choose a block size and palette, add dithering, and download a sharp PNG — all in your browser."
      defaultPixelSize={8}
      defaultPaletteId="retro"
      facts={['JPG input', 'PNG output', 'no upload']}
      howTo={{
        name: 'How to convert a JPG to pixel art',
        steps: [
          { name: 'Choose a JPG photo', text: 'Pick any JPG from your device — portraits, pets, and landscapes all convert well. Nothing is uploaded; the file stays in your browser.' },
          { name: 'Match the block size to the subject', text: 'Start at 8 blocks for a bold read on photos, then raise it toward 16 or 24 if the subject loses its shape.' },
          { name: 'Pick a palette and toggle dithering', text: 'Full color keeps photo realism; Game Boy or PICO-8 gives a retro look. Dithering restores shading in smooth gradients.' },
          { name: 'Download the PNG', text: 'Export a sharp pixel-art PNG scaled with nearest-neighbor so block edges stay crisp at any size.' },
        ],
      }}
      faqs={faqs}
    >
      <StudioProse title="Getting clean pixel art from a JPG photo">
        <p>
          JPG photos are the classic input for pixel art because they already
          contain smooth gradients. Start with a block size of 8 for bold
          silhouettes, or 4 if you want to keep facial features and small
          details. High-contrast subjects with one clear focal point convert
          best — busy backgrounds turn into noisy blocks that dilute the pixel
          look. If the result feels muddy, try the 8-bit (PICO-8) palette with
          dithering on: the 16-color limit forces clean color bands and the
          error diffusion recovers shading that plain quantization would lose.
        </p>
      </StudioProse>

      <StudioProse title="JPG vs PNG vs WebP for pixel art">
        <p>
          Every format converts, but they behave differently. JPG is the best
          match for photos: it compresses color smoothly, and small artifacts
          disappear once you downsample to blocks. If your source is a logo or
          sprite with transparency, use the{' '}
          <Link
            href="/png-to-pixel-art"
           
          >
            PNG converter
          </Link>{' '}
          instead — it preserves the alpha channel. For modern web images, the{' '}
          <Link
            href="/webp-to-pixel-art"
           
          >
            WebP converter
          </Link>{' '}
          handles the same workflow. And if your goal is a Minecraft block
          build, use the{' '}
          <Link
            href="/minecraft-pixel-art"
           
          >
            Minecraft build planner
          </Link>{' '}
          for material counts and blueprints.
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
            label: 'blocks',
            title: 'Match the block size to the subject',
            body: 'Portraits keep shape at 8-16 blocks; logos and icons read best at 24-32.',
          },
          {
            label: 'palette',
            title: 'Full color keeps realism',
            body: 'Use full color for photo-real pixel art, or 8-bit / Game Boy palettes for a retro look.',
          },
          {
            label: 'export',
            title: 'Download a sharp PNG',
            body: 'Output is scaled with nearest-neighbor so block edges stay crisp at any download size.',
          },
        ]}
      />
      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael JPG to Pixel Art',
          description:
            'Free online JPG to pixel art converter with block size, palettes, and dithering — runs locally in your browser.',
          url: pageUrl,
          featureList: [
            'Local JPG conversion',
            'Block size and palette controls',
            'Floyd-Steinberg dithering',
            'Sharp PNG export',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Image to Pixel Art', url: 'https://pixvael.com/image-to-pixel-art' },
          { name: 'JPG to Pixel Art', url: pageUrl },
        ])}
      />
    </PixelLanding>
  );
}
