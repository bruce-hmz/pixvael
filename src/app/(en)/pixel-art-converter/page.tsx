import type { Metadata } from 'next';
import Link from 'next/link';
import { PixelLanding } from '@/components/PixelLanding';
import { StudioInfoGrid, StudioProse } from '@/components/studio/StudioSections';
import { JsonLd } from '@/components/JsonLd';
import { buildHreflangAlternates } from '@/lib/i18n';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/pixel-art-converter';
const faqs = [
  {
    question: 'Will the converted PNG stay sharp when I scale it?',
    answer:
      'Yes. Export keeps hard pixel edges with no anti-aliasing, so enlarging never blurs — the art scales crisply into game engines, print, and avatars.',
  },
  {
    question: 'Can I convert images on a phone?',
    answer:
      'Yes. The converter runs in any modern mobile browser with nothing to install; controls and export work exactly as on desktop.',
  },
  {
    question: 'Do transparent PNGs stay transparent?',
    answer:
      'Yes. Alpha transparency carries through the conversion — transparent areas remain transparent in the exported pixel-art PNG.',
  },
  {
    question: 'Can I preview a pixel art grid and export 1px per block?',
    answer:
      'Yes. Toggle the built-in pixel grid overlay inside the image pixelator to inspect exact cell boundaries, then export at 1 px/block (for sprite sheets), full source resolution, or 2× upscaled PNG with zero watermark.',
  },
];

export const metadata: Metadata = {
  title: 'Pixel Art Converter & Image Pixelator — Free Online Tool',
  description:
    'Free online pixel art converter, image pixelator, and pixel generator. Convert JPG, PNG, or WebP to pixel art with grid overlay, retro palettes, and dithering — no signup, no watermark.',
  alternates: {
    canonical: pageUrl,
    languages: buildHreflangAlternates('/pixel-art-converter'),
  },
  openGraph: {
    title: 'Pixel Art Converter & Image Pixelator — Free Online Tool',
    description:
      'Convert any image to pixel art in your browser with our free online pixelator. Grid overlay, retro palettes, dithering, and crisp PNG export.',
    url: pageUrl,
    images: [{ url: '/hero-portrait-v2.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-portrait-v2.jpg'] },
};

export default function PixelArtConverterPage() {
  return (
    <PixelLanding
      currentPath="/pixel-art-converter"
      eyebrow="/ pixel art converter"
      breadcrumbs={[{ name: 'Image to Pixel Art', href: '/image-to-pixel-art' }]}
      title="Pixel art converter & image pixelator"
      description="Convert any image to pixel art with our free online pixelator and pixel generator. Tune the pixel art grid, snap to retro palettes, toggle dithering, and export crisp PNGs — zero uploads, zero watermarks."
      defaultPixelSize={12}
      defaultPaletteId="full"
      facts={['JPG · PNG · WebP', 'pixel grid & dithering', '1px / 2× PNG export']}
      howTo={{
        name: 'How to use the pixel art converter',
        steps: [
          { name: 'Bring any image', text: 'JPG, PNG, or WebP — drop it in and the converter runs right here in your browser with no upload.' },
          { name: 'Set the grid', text: 'Choose how many blocks wide the result should be; the preview updates the moment you move the slider.' },
          { name: 'Pick a palette, add dithering', text: 'Compare full color against retro palettes and toggle Floyd-Steinberg dithering for smoother shading.' },
          { name: 'Export the result', text: 'Download a sharp PNG — free, no signup, no watermark.' },
        ],
      }}
      faqs={faqs}
    >
      <StudioProse title="Three dials and one promise">
        <p>
          A pixel art converter restyles a photograph or screenshot into
          grid-based art, and Pixvael gives you three dials to steer it. Grid
          size decides how many blocks wide the piece is — the single biggest
          lever between chunky-and-bold and nearly photographic. Palette
          constrains the colors: full color keeps the original hues, the retro
          16-color set snaps everything to a PICO-8-style vocabulary, and Game
          Boy mode compresses the image into four greens. Dithering trades
          spatial resolution for the illusion of extra shades, scattering
          block-to-block color changes so gradients survive a limited palette
          instead of banding. The promise is the export: hard edges and flat
          colors, no smoothing, every pixel a deliberate square — which is
          exactly what lets pixel art scale without turning to mush.
        </p>
      </StudioProse>

      <StudioProse title="Every format, one pipeline">
        <p>
          JPG, PNG, and WebP convert through the same pipeline, and each{' '}
          <Link
            href="/jpg-to-pixel-art"
           
          >
            JPG
          </Link>
          ,{' '}
          <Link
            href="/png-to-pixel-art"
           
          >
            PNG
          </Link>
          , and{' '}
          <Link
            href="/webp-to-pixel-art"
           
          >
            WebP
          </Link>{' '}
          page carries its format quirks. If you think in sources rather than
          formats, the{' '}
          <Link
            href="/photo-to-pixel-art"
           
          >
            photo converter
          </Link>{' '}
          handles portraits and pets, the{' '}
          <Link
            href="/picture-to-pixel-art"
           
          >
            picture converter
          </Link>{' '}
          covers screenshots and mixed sources, and the full walkthrough lives
          in the{' '}
          <Link
            href="/image-to-pixel-art"
           
          >
            image to pixel art guide
          </Link>
          . Building for a block game instead? The{' '}
          <Link
            href="/minecraft-pixel-art-generator"
           
          >
            Minecraft pixel art generator
          </Link>{' '}
          maps converted art onto real block colors with a material list.
        </p>
      </StudioProse>

      <StudioProse title="Online image pixelator & pixel generator without AI">
        <p>
          Whether you search for a pixel art converter, an online pixelator, or
          a deterministic pixel generator, the goal is identical: turn an image
          into pixel art without muddy AI artifacts. Every pixel cell is computed
          locally on HTML5 Canvas using exact block downsampling, optional
          PICO-8 or Game Boy palette quantization, and Floyd-Steinberg
          dithering. Toggle the pixel art grid to verify sprite proportions,
          drag the split-screen Compare handle to judge sharpness, and download
          at 1 px/block for game engines or 2× nearest-neighbor PNG for crisp
          sharing.
        </p>
      </StudioProse>

      <StudioProse title="Converting takes three moves">
        <p>
          Load the image — drag it onto the canvas or browse for the file;
          nothing uploads. Tune the dials — adjust the grid until the subject
          reads, pick a palette to taste, toggle dithering if gradients band.
          Export — download the PNG and use it anywhere: game sprites,
          avatars, wallpapers, cross-stitch charts.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'grids',
            title: 'One dial, many looks',
            body: 'The same source at 8, 16, and 32 blocks wide produces three different pieces — coarse, balanced, and detailed art.',
          },
          {
            label: 'palettes',
            title: 'Color vocabulary is style',
            body: 'Full color for realism, sixteen retro colors for 8-bit authenticity, four greens for handheld nostalgia.',
          },
          {
            label: 'export',
            title: 'Hard edges, forever',
            body: 'The PNG ships without smoothing, so the art stays crisp from sprite sheet to billboard.',
          },
        ]}
      />
      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Pixel Art Converter',
          description:
            'Free online pixel art converter with grid size, palettes, and dithering — runs locally in your browser with no upload.',
          url: pageUrl,
          featureList: [
            'JPG, PNG, and WebP input',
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
          { name: 'Image to Pixel Art', url: 'https://pixvael.com/image-to-pixel-art' },
          { name: 'Pixel Art Converter', url: pageUrl },
        ])}
      />
    </PixelLanding>
  );
}
