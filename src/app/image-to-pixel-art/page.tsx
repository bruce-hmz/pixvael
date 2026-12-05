import type { Metadata } from 'next';
import Link from 'next/link';
import { PixelStudio } from '@/components/studio/PixelStudio';
import {
  StudioFaq,
  StudioHero,
  StudioHowTo,
  StudioInfoGrid,
  StudioPage,
  StudioProse,
  StudioRelatedTools,
} from '@/components/studio/StudioSections';
import type { HowTo } from '@/lib/structured-data';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/image-to-pixel-art';
const faqs = [
  {
    question: 'How is converting an image to pixel art different from resizing it?',
    answer:
      'Resizing uses smooth interpolation, so a small image scales back up blurry. Pixel art rebuilds the image from a coarse grid of flat-colored blocks with hard edges, which stay crisp at any size — the defining trait of the style.',
  },
  {
    question: 'Which image formats can I convert?',
    answer:
      'Anything your browser can decode: JPG, PNG, WebP, and more. PNG transparency is preserved through the conversion, and format-specific tips live on the JPG, PNG, and WebP pages.',
  },
  {
    question: 'What makes a good source image?',
    answer:
      'One clear subject, a simple background, and strong lighting. Crop tight before converting so the subject fills the grid — detail that is not in the frame cannot survive pixelation.',
  },
];

export const metadata: Metadata = {
  title: 'Image to Pixel Art Studio — Side-by-Side Online Pixelator',
  description:
    'Interactive image to pixel art studio with split-screen compare, pixel grid overlay, live palette previews, dithering, and crisp PNG export — free, no signup.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Image to Pixel Art Studio — Side-by-Side Online Pixelator',
    description:
      'Compare original and pixel art side by side in your browser. Live palette previews, pixel grid, dithering, and watermark-free PNG export.',
    url: pageUrl,
    images: [{ url: '/hero-portrait-v2.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-portrait-v2.jpg'] },
};

const howTo: HowTo = {
  name: 'How to convert an image to pixel art',
  steps: [
    { name: 'Drop in your image', text: 'Load a JPG, PNG, or WebP straight from your device. The conversion runs locally, so the file never leaves your browser.' },
    { name: 'Set the grid size', text: 'Use 8-16 blocks to keep facial features on portraits, or 24-32 blocks for logos and icons that need harder edges.' },
    { name: 'Pick a palette and dithering', text: 'Keep full color for realism, snap to PICO-8 or Game Boy for a retro look, and toggle Floyd-Steinberg dithering to recover shading.' },
    { name: 'Export the PNG', text: 'Download a scaled PNG — output uses nearest-neighbor scaling, so block edges stay crisp at any size.' },
  ],
};

export default function ImageToPixelArtPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Image to pixel art studio"
        description="Side-by-side image to pixel art workbench with instant split-screen compare, pixel grid overlay, live palette thumbnails, and 1px or 2× crisp PNG export — 100% local."
        facts={['side-by-side compare', 'pixel grid overlay', '1px / 2× PNG export']}
        breadcrumbs={[{ name: 'Image to Pixel Art Studio', href: '/image-to-pixel-art' }]}
        note="Images stay on this device; analytics record tool actions, never image contents or file names."
      />

      <PixelStudio defaultPixelSize={12} defaultPaletteId="full" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="What converting an image to pixel art actually does">
        <p>
          Pixel art is an image rebuilt from a coarse grid of flat-colored
          squares. Pixvael slices your source into blocks, averages each block
          down to a single color, and redraws the picture from those cells —
          the same discipline classic sprite artists followed by hand, applied
          automatically. Three controls shape the result. Grid size sets how
          coarse the art is: larger blocks read as bold and retro, smaller ones
          keep eyes, fur, and fine texture recognizable. The palette decides
          the color vocabulary, from full original color to a 16-color
          PICO-8-style set or the four Game Boy greens. Dithering scatters
          color changes between neighboring blocks so gradients and shading
          survive a limited palette instead of collapsing into bands. All of
          it runs on an HTML5 canvas in your browser — the file is never
          uploaded, which is also why the preview responds the moment you move
          a slider.
        </p>
      </StudioProse>

      <StudioProse title="One converter, a page per source">
        <p>
          The tool on this page is the same engine that powers the{' '}
          <Link href="/">
            Pixvael home converter
          </Link>
          , preset for general images — open any file and start from the
          default grid. Thinking in terms of the tool rather than the source?
          The{' '}
          <a
            href="/pixel-art-converter"
           
          >
            pixel art converter
          </a>{' '}
          page frames the same engine around formats and export. If you know
          your source, the dedicated pages go deeper.
          Photos of people, pets, and scenery get subject-based grid-size
          recipes on the{' '}
          <a
            href="/photo-to-pixel-art"
           
          >
            photo converter
          </a>
          ; screenshots and mixed sources are covered on the{' '}
          <a
            href="/picture-to-pixel-art"
           
          >
            picture converter
          </a>
          ; and format quirks — JPG artifacts, PNG transparency, WebP — live on
          the{' '}
          <a
            href="/jpg-to-pixel-art"
           
          >
            JPG
          </a>
          ,{' '}
          <a
            href="/png-to-pixel-art"
           
          >
            PNG
          </a>
          , and{' '}
          <a
            href="/webp-to-pixel-art"
           
          >
            WebP
          </a>{' '}
          pages. Builds destined for a block game start with the{' '}
          <a
            href="/image-to-minecraft-pixel-art"
           
          >
            image-to-Minecraft flow
          </a>
          , which adds material lists and sectioned blueprints on top of the
          pixel art. If you already know you want a build-ready Minecraft
          project with native exports and block editing, use the{' '}
          <a
            href="/minecraft-pixel-art-generator"
           
          >
            Minecraft pixel art generator
          </a>
          .
        </p>
      </StudioProse>

      <StudioProse title="Convert an image in three steps">
        <p>
          First, drop in an image — drag it onto the canvas or pick a file;
          JPG, PNG, and WebP all work, and transparency carries through. Second,
          tune the look: adjust the grid size until the subject reads clearly,
          choose full color, retro 16, or Game Boy palette, and toggle
          dithering if gradients band. Third, export — the download is a sharp,
          hard-edged PNG that scales without blur, ready for a game engine, an
          avatar, or print.
        </p>
      </StudioProse>
      <StudioInfoGrid
        items={[
          {
            label: 'portraits',
            title: 'Faces survive at fine grids',
            body: 'Keep the grid fine enough that eyes and jawlines stay put, then let dithering restore the shading a limited palette would lose.',
          },
          {
            label: 'sprites',
            title: 'Limited palettes sell the style',
            body: 'Snapping to a 16-color retro set or four Game Boy greens is what makes converted art read as pixel art rather than a blurry photo.',
          },
          {
            label: 'builds',
            title: 'Coarse grids map to blocks',
            body: 'One block, one color at large grid sizes — the exact unit a Minecraft build needs, with a material list waiting downstream.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Image to Pixel Art',
          description:
            'Free online image to pixel art converter with grid size, palettes, and dithering — runs locally in your browser with no upload.',
          url: pageUrl,
          featureList: [
            'Local image conversion',
            'Full color / PICO-8 / Game Boy palettes',
            'Floyd-Steinberg dithering',
            'PNG transparency preserved',
            'Sharp PNG export',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Image to Pixel Art', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} />
      <StudioRelatedTools currentPath="/image-to-pixel-art" />
    </StudioPage>
  );
}
