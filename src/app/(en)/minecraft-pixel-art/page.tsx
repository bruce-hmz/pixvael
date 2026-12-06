import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { PixelLanding } from '@/components/PixelLanding';
import { StudioInfoGrid } from '@/components/studio/StudioSections';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/minecraft-pixel-art';

export const metadata: Metadata = {
  title: {
    absolute: 'Minecraft Pixel Art Build Planner — Section Grid & Material Tracker',
  },
  description:
    'Plan Minecraft pixel art block by block with 8×8 and 16×16 build sections, saved local progress tracking, coordinate blueprints, and survival material CSV — free, no signup.',
  alternates: { canonical: 'https://pixvael.com/minecraft-pixel-art' },
  openGraph: {
    title: 'Minecraft Pixel Art Build Planner — Section Grid & Material Tracker',
    description:
      'Plan large Minecraft pixel art builds by section: coordinate blueprints, material stack counts, saved local progress tracking, and PNG + CSV export.',
    url: 'https://pixvael.com/minecraft-pixel-art',
    images: [{ url: '/hero-minecraft.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-minecraft.jpg'] },
};

const faqs = [
  {
    question: 'What size should Minecraft pixel art be?',
    answer:
      'Start around 48 blocks across. Use 16–32 blocks for simple logos and 64–128 blocks for detailed portraits or scenes.',
  },
  {
    question: 'Can I use the result in my Minecraft world?',
    answer:
      'The PNG is a flat image — use it as a reference to recreate the build block-by-block, or import it into a map-art tool.',
  },
  {
    question: 'How do I download the Minecraft pixel art blueprint and material list?',
    answer:
      'Once your image is converted, export the pixel PNG to use as a visual build guide and the CSV material list to know exactly how many blocks of each color to gather. Both downloads are generated locally in your browser with no signup.',
  },
  {
    question: 'Can I generate Minecraft pixel art from a screenshot or video frame?',
    answer:
      'Yes. Any still image works — a game screenshot, a paused video frame, a photo, or a drawing. Images with one clear subject and clean, high-contrast edges convert into recognizable Minecraft pixel art most reliably.',
  },
  {
    question: 'Is this a good starting point for a Minecraft pixel art tutorial?',
    answer:
      'It is. Treat the planner as the first step of any Minecraft pixel art tutorial: load a reference image, pick a buildable width, read off the mapped materials, and follow the PNG grid block by block. The section progress tracker keeps larger tutorial builds organized.',
  },
  {
    question: 'What is the easiest build size for a first Minecraft pixel art?',
    answer:
      '24 to 32 blocks wide is the easiest starting point. It keeps the material list short and the silhouette readable, so a first build finishes quickly. Move up to 48 once you are comfortable, or preview 24, 32, 48, and 64 widths instantly in the generator before committing.',
  },
];

export default function MinecraftPixelArtPage() {
  return (
    <>
      <PixelLanding
        eyebrow="/ minecraft build planner"
        title="Minecraft pixel art build planner"
        description="Split large Minecraft pixel art builds into manageable 8×8 or 16×16 zones. Track placed blocks with saved browser progress, export coordinate blueprints, and count every survival material."
        defaultPixelSize={12}
        defaultPaletteId="full"
        mode="minecraft"
        minecraftStep="build"
        facts={['blueprint', 'materials', 'saved progress']}
        howTo={{
          name: 'How to build a Minecraft blueprint from an image',
          steps: [
            { name: 'Turn your image into a plan', text: 'Load an image and map its colors onto common Minecraft blocks in your browser.' },
            { name: 'Set the grid width', text: 'Choose how wide the build is; the planner breaks it into sections for larger builds.' },
            { name: 'Build by sections with saved progress', text: 'Work through the build zone by zone — progress is saved locally so you can come back.' },
            { name: 'Export blueprint and materials', text: 'Download the pixel PNG, coordinate blueprint, and material CSV to guide the build.' },
          ],
        }}
        faqs={faqs}
      >
        <StudioInfoGrid
          items={[
            {
              label: 'scale',
              title: 'Choose buildable blocks',
              body: 'Set a width from 16 to 128 blocks and Pixvael calculates the matching height automatically.',
            },
            {
              label: 'palette',
              title: 'Use Minecraft materials',
              body: 'Colors map to common concrete, stone, wood, and sandstone blocks instead of an abstract RGB palette.',
            },
            {
              label: 'reference',
              title: 'Download a build guide',
              body: 'Use the PNG grid as a visual reference and the CSV material list to gather blocks before building.',
            },
          ]}
        />

        <section className="rounded-2xl border border-st-line bg-st-surface mt-16 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">guide</p>
          <h2 className="mt-4 text-3xl font-bold text-st-ink">
            How to make Minecraft pixel art
          </h2>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-st-ink-2">
            Minecraft pixel art is built from a grid of colored blocks. Pixvael
            averages each block of pixels into one color, producing a chunky
            block-by-block look. Narrower grids simplify the build; wider grids
            preserve more detail and increase the material count.
          </p>
        </section>

        <section className="rounded-2xl border border-st-line bg-st-surface mt-8 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">when to use</p>
          <h2 className="mt-4 text-2xl font-bold text-st-ink">
            When the build planner beats a one-shot converter
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-7 text-st-ink-2">
            Most Minecraft pixel art converters stop at one image and one grid
            size. The build planner here splits a large build into sections you
            tackle one at a time, tracks progress as you place blocks, and keeps
            a running material count per zone. That matters for big builds — a
            96-wide mural is hundreds of blocks and dozens of material types,
            and building it from a single flat PNG leads to mistakes and
            shortages. Use this planner for anything larger than a 32-wide logo:
            survival base facades, server spawn art, multi-panel walls, event
            banners. Need to convert an image, edit individual blocks, and
            export native <code>.litematic</code>, <code>.mcstructure</code>, or{' '}
            <code>.schematic</code> files in one pass? Use the{' '}
            <Link
              href="/minecraft-pixel-art-generator"
              className="text-st-accent-text underline"
            >
              Minecraft pixel art generator
            </Link>
            ; for flat 1 × 1 Java map art, use the{' '}
            <Link
              href="/minecraft-map-art-generator"
              className="text-st-accent-text underline"
            >
              map art generator
            </Link>
            .
          </p>
        </section>

        <section className="rounded-2xl border border-st-line bg-st-surface mt-8 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">materials</p>
          <h2 className="mt-4 text-3xl font-bold text-st-ink">
            Minecraft block types and color mapping
          </h2>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-st-ink-2">
            Every block in your generated art is one color, and that color is
            mapped to a family of common Minecraft blocks — concrete for clean
            saturated hues, stone for grays and neutrals, wood for warm browns,
            and sandstone for pale tans and creams. Together these four families
            cover most of the range a natural or man-made scene needs, which is
            why a converted photo still reads as the original once it is rebuilt
            in blocks.
          </p>
          <p className="mt-4 max-w-4xl leading-7 text-st-ink-2">
            How well a source image maps depends on what is in it. Bold,
            high-contrast photos with a clear subject — a logo, a face, a pet, a
            character on a plain background — snap cleanly into block families
            because every region has an obvious nearest color. Busy scenes with
            many similar shades, soft gradients, or very subtle hue differences
            can collapse several distinct areas into the same block family, so
            the build looks flatter than the original. If the mapped result feels
            muddy, raise the build width so each block represents a smaller, more
            specific color, or preprocess the image to raise its contrast before
            converting.
          </p>
          <p className="mt-4 max-w-4xl leading-7 text-st-ink-2">
            The material list reflects this mapping directly: each row is one
            block family and the count is how many cells fell into it. Use it to
            plan what to gather before you start building — concrete and stone
            usually dominate, with wood and sandstone filling in mid-tones and
            highlights.
          </p>
        </section>

        <section className="rounded-2xl border border-st-line bg-st-surface mt-8 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">size</p>
          <h2 className="mt-4 text-3xl font-bold text-st-ink">
            Choose the right build size: 16 to 128 blocks
          </h2>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-st-ink-2">
            Build width is the single most important decision for a Minecraft
            pixel art project, because it controls the tradeoff between
            recognizability and effort. Too few blocks and a face collapses into
            an unrecognizable blob; too many and the material list balloons past
            what you can reasonably gather and place. These four ranges cover
            almost every real build.
          </p>
          <ul className="mt-6 max-w-4xl space-y-3 leading-7 text-st-ink-2">
            <li>
              <span className="font-mono text-st-accent-text">16–24</span>{' '}
              — icons, logos, emoji, and simple sprites. The silhouette is the
              whole point; expect only a few block families and a material list
              you can gather in minutes.
            </li>
            <li>
              <span className="font-mono text-st-accent-text">32–48</span>{' '}
              — the default range for portraits, avatars, and most first builds.
              Faces stay readable, eyes and markings survive, and the build
              finishes in a reasonable session.
            </li>
            <li>
              <span className="font-mono text-st-accent-text">64</span> —
              detailed portraits, character art, and scenes with multiple
              subjects. Fine features like fur, hair, and background elements
              come through, but the material count climbs into the hundreds.
            </li>
            <li>
              <span className="font-mono text-st-accent-text">96–128</span>{' '}
              — large murals, server spawn art, and multi-panel wall builds.
              Use the section planner here: a single flat PNG at this scale is
              easy to misread, and splitting it into zones with progress tracking
              is what makes the build finishable.
            </li>
          </ul>
          <p className="mt-6 max-w-4xl leading-7 text-st-ink-2">
            Not sure which width to commit to? Open the{' '}
            <Link
              href="/minecraft-pixel-art-generator"
              className="text-st-accent-text underline"
            >
              Minecraft pixel art generator
            </Link>{' '}
            to switch instantly between 24, 32, 48, and 64 blocks wide with live
            stack counts and block editing before you start placing blocks.
          </p>
        </section>

        <section className="rounded-2xl border border-st-line bg-st-surface mt-8 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">how it works</p>
          <h2 className="mt-4 text-3xl font-bold text-st-ink">
            How image-to-block mapping works
          </h2>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-st-ink-2">
            The conversion runs in three steps, all inside your browser. First,
            Pixvael slices the source image into a grid sized to your chosen
            build width — a 48-wide build means each cell covers roughly
            one forty-eighth of the image. Second, it averages every pixel inside
            each cell down to a single representative color, which is what turns
            a smooth photo into chunky blocks. Third, that average color is
            matched to the nearest Minecraft block family — concrete, stone, wood,
            or sandstone — so every cell maps to a block you can actually place
            in-game.
          </p>
          <p className="mt-4 max-w-4xl leading-7 text-st-ink-2">
            Wider grids mean smaller cells and more faithful color, because each
            cell samples a smaller, more uniform patch of the original. Narrower
            grids average more of the image into each block, which simplifies the
            build but can blur fine detail like eyes or text. The material list,
            blueprint PNG, and section breakdown are all generated from that same
            final mapping, so what you export is exactly what you will rebuild by
            hand. Because the entire pipeline runs locally, the source image
            never leaves your device.
          </p>
        </section>
      </PixelLanding>
      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Minecraft Build Planner',
          description:
            'Interactive Minecraft pixel art build planner with sections, progress tracking, materials, and coordinate blueprints.',
          url: pageUrl,
          featureList: ['Section build mode', 'Progress tracking', 'Material counts', 'Coordinate blueprints'],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Minecraft Build Planner', url: pageUrl },
        ])}
      />
    </>
  );
}
