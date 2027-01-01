import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { MinecraftCircleStudio } from '@/components/studio/MinecraftCircleStudio';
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

const pageUrl = 'https://pixvael.com/minecraft-circle-generator';

export const metadata: Metadata = buildLocalizedMetadata({
  route: '/minecraft-circle-generator',
  locale: 'en',
  title: 'Free Minecraft Circle Generator — Pixel Circles, Ovals, Domes & Spheres',
  absoluteTitle: true,
  description:
    'Free online Minecraft circle generator for pixel circles, ovals, thick rings, domes, and 3D spheres up to 64×64. View center alignment, 64-stacks, quadrant segments, and export PNG/CSV.',
});

const howTo: HowTo = {
  name: 'How to build a pixel circle or sphere in Minecraft',
  steps: [
    {
      name: 'Choose Circle, Ellipse, Sphere, or Dome',
      text: 'Select a 2D Circle or Oval for towers, plazas, and Nether portals, or switch to 3D Sphere or Dome for layer-by-layer roof and monument blueprints.',
    },
    {
      name: 'Set diameter (3–64 blocks) and wall style',
      text: 'Pick Thin Outline (1-block diagonal), Thick Border (no diagonal gaps), Filled Solid, or Custom Ring Thickness. Pixvael automatically flags 1×1 odd vs. 2×2 even centers.',
    },
    {
      name: 'Read the quadrant segment runs & 64-stacks',
      text: 'Toggle 1/4 quadrant highlighting to count one arc (e.g. 5 · 3 · 2 · 1) and mirror it four times, while checking total blocks and 64-stacks needed.',
    },
    {
      name: 'Export watermark-free PNG blueprint or CSV',
      text: 'Download a crisp grid PNG with center crosshairs and block runs, or export a layer-by-layer CSV material breakdown for survival builds.',
    },
  ],
};

const faqs = [
  {
    question: 'What is the difference between odd and even diameter Minecraft circles?',
    answer:
      'An odd diameter (such as 15 or 21 blocks) has a single 1×1 center block, which makes centering single-block doors, beacons, and spires easy. An even diameter (such as 16 or 32 blocks) has a 2×2 center quad, ideal for double doors and two-block-wide hallways.',
  },
  {
    question: 'Should I use Thin Outline or Thick Border for towers?',
    answer:
      'Thin Outline connects corner blocks diagonally and uses the fewest blocks, which is great for large rings and domes. Thick Border ensures every block shares a full side (4-connected) so mobs cannot slip through diagonal corners and walls look solid from inside.',
  },
  {
    question: 'How do I build a 3D Minecraft sphere or dome layer by layer?',
    answer:
      'Switch the shape to Sphere (3D Layers) or Dome (3D), then use the Layer slider or the layer table below the blueprint. Enable the previous-layer ghost guide so you can see exactly how each upper ring sits on top of the layer beneath it.',
  },
  {
    question: 'Is this Minecraft circle generator free without ads or watermarks?',
    answer:
      'Yes. Everything runs locally in your browser with zero uploads, zero signup, and watermark-free PNG blueprint and CSV material list exports.',
  },
];

export default function MinecraftCircleGeneratorPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Minecraft circle generator"
        description="Generate exact pixel circles, ovals, thick tower rings, domes, and 3D spheres up to 64×64 blocks. Check 1×1 vs. 2×2 center alignment, 64-stacks, quadrant block runs, and export watermark-free PNG blueprints."
        facts={['2D circles & 3D spheres', '64-stack & segment counter', 'free · no watermark']}
        breadcrumbs={[
          { name: 'Minecraft Circle Generator', href: '/minecraft-circle-generator' },
        ]}
        note="100% browser-local. Independent Minecraft building tool, not affiliated with Mojang or Microsoft."
      />

      <MinecraftCircleStudio locale="en" />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="Built for survival builders: center parity, quadrant runs & 3D ghost layers">
        <p>
          Counting blocks around a large Minecraft dome or tower ring is error-prone
          when you have to squint at a tiny grid. Pixvael highlights a single
          1/4 quadrant and prints the exact run-length sequence (for example{' '}
          <code>4 · 3 · 2 · 1</code>) so you only need to count one arc and
          mirror it around the red center crosshairs.
        </p>
        <p className="mt-4">
          Need to convert an image into blocks? Try our{' '}
          <Link href="/minecraft-pixel-art-generator">
            Minecraft pixel art generator
          </Link>
          . Building survival wall signs? Check out{' '}
          <Link href="/minecraft-banner-letters">Minecraft banner letters</Link>,
          or plan huge flat builds with the{' '}
          <Link href="/minecraft-map-art-generator">
            Minecraft map art generator
          </Link>
          .
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: '2d & 3d blueprints',
            title: 'Circles, Ovals, Domes & Spheres',
            body: 'Switch seamlessly between 2D circles, custom-aspect ellipses, hemisphere domes, and full 3D spheres up to 64 blocks wide.',
          },
          {
            label: 'survival math',
            title: '64-Stacks & Quadrant Runs',
            body: 'See exact block counts, 64-stack totals, odd 1×1 vs. even 2×2 center alignment, and copyable quadrant run lengths.',
          },
          {
            label: 'export ready',
            title: 'Watermark-free PNG & CSV',
            body: 'Download crisp blueprints with 5-block gridlines and center crosshairs, or export a full 3D layer-by-layer CSV table.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Minecraft Circle Generator',
          description:
            'Free browser-based Minecraft circle, oval, dome, and 3D sphere blueprint generator with 64-stack totals, quadrant run counts, and PNG/CSV export.',
          url: pageUrl,
          featureList: [
            '2D Circles, Ellipses, 3D Domes, and 3D Spheres (3–64 blocks)',
            'Thin 1-block outline, Thick 4-connected border, Filled, and Custom Ring modes',
            'Odd 1×1 vs. Even 2×2 center alignment indicator and red crosshairs',
            '3D layer-by-layer slider with previous-layer ghost overlay',
            'Watermark-free PNG blueprint and CSV material list export',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Minecraft Circle Generator', url: pageUrl },
        ])}
      />
      <StudioFaq faqs={faqs} title="Minecraft circle generator FAQ" />
      <StudioRelatedTools currentPath="/minecraft-circle-generator" />
    </StudioPage>
  );
}
