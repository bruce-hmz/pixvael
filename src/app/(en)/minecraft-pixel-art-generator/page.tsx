import type { Metadata } from 'next';
import Link from 'next/link';
import { PixelLanding } from '@/components/PixelLanding';
import { StudioInfoGrid } from '@/components/studio/StudioSections';
import { JsonLd } from '@/components/JsonLd';
import { buildHreflangAlternates } from '@/lib/i18n';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/minecraft-pixel-art-generator';
const faqs = [
  {
    question: 'What does a Minecraft pixel art generator do?',
    answer:
      'It turns an image into a Minecraft-ready build plan: every cell is mapped to the nearest block color, so what you preview is what you build. You get an editable block map, a reference PNG, a material list counting each block type, and a .schematic file you can paste in game with WorldEdit.',
  },
  {
    question: 'Which Minecraft versions are supported?',
    answer:
      'Java Edition 1.9 through 1.21+. The palette filter matches your world: wool and terracotta cover 1.9+, concrete joins at 1.12+, and deepslate at 1.17+. Older filters simply shift colors toward wool and terracotta, so every generated block stays buildable.',
  },
  {
    question: 'How many blocks will I need?',
    answer:
      'Multiply width by height: a 32 × 32 build is 1,024 blocks, 64 × 64 is 4,096, and 128 × 128 is 16,384. The material list totals each block type before you gather anything, so survival runs start with exact numbers.',
  },
  {
    question: 'Can I edit the generated art?',
    answer:
      'Yes — right on this page. Paint replaces any cell with any palette block, pick samples an existing cell, restore returns the generated color, and every edit is undoable. Edits and build progress save in your browser, and the whole project can be saved to a file to continue later.',
  },
  {
    question: 'Can I use the export with Litematica or on Bedrock?',
    answer:
      'The .schematic file pastes directly with WorldEdit on Java Edition, and the page also exports a native .litematic. The Bedrock option downloads a native .mcstructure with the same grid and counts. For a true flat 128 × 128 Java Map Art build, use the dedicated map art generator.',
  },
  {
    question: 'Does the source image leave my device?',
    answer:
      'No. Decoding, block mapping, editing, and every export — including .litematic, .mcstructure, and .schematic — run inside your browser. Nothing uploads, which is also why re-generating at a new width is instant.',
  },
  {
    question: 'Does the material list show how many stacks of blocks I need in Survival?',
    answer:
      'Yes. Every block type shows its exact block count plus Survival stack equivalents (64 blocks per stack), alongside total estimated stacks across the whole build and a downloadable CSV shopping list.',
  },
  {
    question: 'How do I import a .schematic or .litematic file into Minecraft Java Edition?',
    answer:
      'For Litematica (Fabric/Forge), drop the downloaded .litematic file into your .minecraft/schematics folder, press M in game to open the Litematica menu, load the schematic, and place the hologram. For WorldEdit, place the .schematic file inside plugins/WorldEdit/schematics (or config/worldedit/schematics on single-player) and run //schem load <name> followed by //paste.',
  },
  {
    question: 'How do I import a .mcstructure file on Minecraft Bedrock Edition?',
    answer:
      'Export the native .mcstructure file from this page, place it inside a Bedrock behavior pack under structures/<name>.mcstructure (or import via an add-on pack), then give yourself a Structure Block (/give @s structure_block), switch it to Load mode, type your structure name, and load the pixel art directly into your world.',
  },
  {
    question: 'What is the best grid width for a first Minecraft pixel art build?',
    answer:
      'Start at 24–32 blocks wide for simple logos, sprites, and quick survival builds (under 16 stacks total). Use 48–64 blocks wide for recognizable portraits and characters, and reserve 96–128 blocks for large server murals or flat 128 × 128 Java Map Art.',
  },
];

export const metadata: Metadata = {
  title: {
    absolute: 'Minecraft Pixel Art Generator — Free Block Editor & .litematic Export',
  },
  description:
    'Convert any image to Minecraft blocks free: edit block by block, filter survival blocks, count stacks, and export native .litematic, .mcstructure, and .schematic files locally.',
  alternates: {
    canonical: pageUrl,
    languages: buildHreflangAlternates('/minecraft-pixel-art-generator'),
  },
  openGraph: {
    title: 'Minecraft Pixel Art Generator — Free Block Editor & .litematic Export',
    description:
      'Convert any image to Minecraft pixel art with block-by-block editing, survival stack counts, and native Java .litematic, Bedrock .mcstructure, and WorldEdit .schematic exports.',
    url: pageUrl,
    images: [{ url: '/hero-minecraft.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-minecraft.jpg'] },
};

export default function MinecraftPixelArtGeneratorPage() {
  return (
    <PixelLanding
      eyebrow="/ minecraft pixel art generator"
      breadcrumbs={[{ name: 'Minecraft Build Planner', href: '/minecraft-pixel-art' }]}
      title="Minecraft pixel art generator"
      description="Convert any image into 52 real Minecraft blocks, edit cell by cell, count survival stacks, and export native .litematic, .mcstructure, and .schematic files — 100% in your browser."
      defaultPixelSize={12}
      defaultPaletteId="full"
      mode="minecraft"
      minecraftTool="generator"
      minecraftStep="generate"
      facts={[
        'block-by-block editor',
        '.litematic · .mcstructure · .schematic',
        '52 blocks · survival stacks',
        'no signup',
      ]}
      howTo={{
        name: 'How to use the Minecraft pixel art generator',
        steps: [
          { name: 'Upload your image', text: 'Pick any picture to generate from. Everything runs in your browser — the image never leaves your device.' },
          { name: 'Choose your blocks & size', text: 'Set the build width from 16 to 128 blocks and filter the palette to the blocks your Minecraft version can place.' },
          { name: 'Edit block by block', text: 'Paint, pick, and restore individual cells until the art reads right — every edit is undoable and saved locally.' },
          { name: 'Export native build files', text: 'Download a native .litematic for Java, a .mcstructure for Bedrock, or a WorldEdit-ready .schematic, plus the blueprint PNG and material list.' },
        ],
      }}
      faqs={faqs}
    >
      <section className="rounded-2xl border border-st-line bg-st-surface mt-16 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">how it generates</p>
        <h2 className="mt-4 text-3xl font-bold text-st-ink">
          From image to block map in one pass
        </h2>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-st-ink-2">
          A Minecraft pixel art generator turns a picture into a build plan.
          Pixvael loads your image, scales it to the width you choose, and maps
          every cell to the nearest color in a palette of more than fifty
          buildable blocks — sixteen wool shades, sixteen terracotta earth
          tones, sixteen concretes, plus stone, deepslate, sandstone, and oak
          planks. The output is the whole package at once: an editable block
          map you can preview with build lines, a PNG reference of the
          generated art, a material list that totals each block type, and a
          .schematic file your world can actually place. Nothing uploads on
          the way — decoding, editing, and export all run in your browser,
          which is also why regenerating at a new width is instant. Start at
          32 blocks wide for a first pass — small enough to stay gatherable,
          large enough to keep a face or logo legible — then adjust until the
          silhouette reads the way you want.
        </p>
      </section>

      <section className="rounded-2xl border border-st-line bg-st-surface mt-8 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">after generation</p>
        <h2 className="mt-4 text-2xl font-bold text-st-ink">
          Edit blocks, test widths, and plan large builds without switching tools
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-st-ink-2">
          Generation is only step one. Unlike one-shot converters that lock you
          into an uneditable output, this page lets you switch widths instantly
          between 24, 32, 48, 64, and 128 blocks, toggle the survival-only
          block filter, and repaint, pick, or restore any individual block with
          full undo history — while your survival stack counts and exports
          update live. Building a large multi-panel mural by hand? Open the{' '}
          <Link
            href="/minecraft-pixel-art"
            className="text-st-accent-text underline"
          >
            Minecraft build planner
          </Link>{' '}
          to split the grid into 8×8 or 16×16 sections with saved browser
          progress. Making a framed in-game map? Switch to the{' '}
          <Link
            href="/minecraft-map-art-generator"
            className="text-st-accent-text underline"
          >
            Minecraft map art generator
          </Link>{' '}
          for a flat 128 × 128 Java map canvas.
        </p>
      </section>

      <section className="rounded-2xl border border-st-line bg-st-surface mt-8 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">exports</p>
        <h2 className="mt-4 text-2xl font-bold text-st-ink">
          Native build files, blueprint, materials, and project file
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-st-ink-2">
          The .schematic export carries the build itself into the game, while
          native .litematic and .mcstructure downloads match Java and Bedrock
          workflows. Choose a vertical orientation for murals and wall art,
          or flat orientation for free-form builds laid on the ground. For a
          fixed 128 × 128 Java map canvas, open the{' '}
          <Link href="/minecraft-map-art-generator" className="text-st-accent-text underline">
            Minecraft Map Art generator
          </Link>
          . The blueprint PNG keeps
          hand-building honest with grid lines and coordinates, the material
          CSV turns a survival run into a shopping list, and the project file
          saves your source image, edits, and build progress to continue on
          another day.
        </p>
      </section>

      <section className="rounded-2xl border border-st-line bg-st-surface mt-8 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">build modes &amp; survival planning</p>
        <h2 className="mt-4 text-2xl font-bold text-st-ink">
          Wall mural vs flat floor vs 128 × 128 map art
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-st-ink-2">
          Pick the orientation and edition format that match how you plan to
          place the blocks in your Minecraft world:
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-st-line bg-st-surface p-5">
            <h3 className="text-base font-bold text-st-ink">
              Vertical Wall Mural (32–64 wide)
            </h3>
            <p className="mt-2 text-sm leading-6 text-st-ink-2">
              Best for survival bases, server spawns, and portraits. Uses wool,
              concrete, and terracotta for crisp vertical color, totaling ~16 to
              64 stacks of blocks. Export vertical <code>.litematic</code> or{' '}
              <code>.mcstructure</code>.
            </p>
          </div>
          <div className="rounded-2xl border border-st-line bg-st-surface p-5">
            <h3 className="text-base font-bold text-st-ink">
              Flat Ground Pixel Art (48–128 wide)
            </h3>
            <p className="mt-2 text-sm leading-6 text-st-ink-2">
              Ideal for large courtyard murals and overhead flyovers. Choose
              flat orientation before exporting so WorldEdit or Litematica
              pastes the layer directly along X/Z ground coordinates.
            </p>
          </div>
          <div className="rounded-2xl border border-st-line bg-st-surface p-5">
            <h3 className="text-base font-bold text-st-ink">
              Java 128 × 128 Map Art
            </h3>
            <p className="mt-2 text-sm leading-6 text-st-ink-2">
              Want an in-game framed map? Switch to the{' '}
              <Link
                href="/minecraft-map-art-generator"
                className="text-st-accent-text underline"
              >
                Minecraft map art generator
              </Link>{' '}
              for square 128 × 128 crop controls, Java map display colors, and
              exact 256-stack material totals.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-st-line bg-st-surface mt-8 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">source images</p>
        <h2 className="mt-4 text-2xl font-bold text-st-ink">
          What generates well
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-st-ink-2">
          What generates well follows the same rules as what builds well. One
          clear subject — a pet, a portrait, a logo, a character — becomes
          readable art, while busy scenes dissolve into noise at any width.
          Strong contrast survives the block palette better than subtle
          gradients, and square-ish subjects fit build plots more naturally
          than wide panoramas. If the first generation looks muddy, drop the
          width and let the silhouette carry the piece — in Minecraft, chunky
          and readable beats detailed and murky every time.
        </p>
      </section>

      <section className="rounded-2xl border border-st-line bg-st-surface mt-8 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">basics</p>
        <h2 className="mt-4 text-2xl font-bold text-st-ink">
          What is Minecraft pixel art?
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-st-ink-2">
          Minecraft pixel art recreates a photo, logo, character sprite, or
          illustration inside a Minecraft world by treating each full block as
          a single pixel. Players use it for survival base facades, server
          spawn murals, guild banners, portrait walls, and custom framed map
          art. Because every block occupies one cubic meter in-game, choosing
          the right grid width is the biggest lever on build time: a 24–32 wide
          sprite takes under 16 stacks of wool or concrete and builds cleanly
          in a single session, a 48–64 wide portrait preserves facial details
          and shading, and a 96–128 wide mural suits mega-bases or Creative
          pastes via Litematica, WorldEdit, or Bedrock Structure Blocks.
        </p>
        <p className="mt-4 max-w-4xl text-base leading-7 text-st-ink-2">
          Unlike regular 2D pixel art where any RGB color is allowed, Minecraft
          pixel art is constrained by real block colors. Wool, concrete, and
          terracotta provide flat, matte hues that read cleanly from a distance,
          while turning on the <strong>Survival blocks only</strong> filter
          limits your build to wool, oak planks, stone, and sandstone so you
          can farm every block early without mining badlands clay or gravel.
          If your goal is an in-game map item rather than a wall mural, use the{' '}
          <Link
            href="/minecraft-map-art-generator"
            className="text-st-accent-text underline"
          >
            128 × 128 Java Map Art generator
          </Link>{' '}
          instead, which locks the canvas to one map footprint and applies
          Java map shade matching.
        </p>
      </section>

      <section className="rounded-2xl border border-st-line bg-st-surface mt-8 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">more pixel art &amp; craft tools</p>
        <h2 className="mt-4 text-2xl font-bold text-st-ink">
          More free pattern and pixel art generators
        </h2>
        <p className="mt-3 max-w-4xl text-sm leading-6 text-st-ink-2">
          Every Pixvael tool runs 100% locally in your browser with no signup
          and no watermarks. Jump directly to another craft pattern, format
          converter, or Minecraft workflow:
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              href: '/minecraft-pixel-art',
              label: 'planner',
              title: 'Minecraft Build Planner',
              body: 'Split big murals into 8×8 or 16×16 zones with saved local progress.',
            },
            {
              href: '/minecraft-map-art-generator',
              label: 'map art',
              title: 'Minecraft Map Art Generator',
              body: 'Flat 128 × 128 Java map canvas with square crop and .litematic export.',
            },
            {
              href: '/minecraft-banner-letters',
              label: 'banners',
              title: 'Minecraft Banner Letters',
              body: 'Spell any word in A–Z and 0–9 Minecraft banners with exact Loom steps and /give.',
            },
            {
              href: '/pixel-art-converter',
              label: 'general',
              title: 'Pixel Art Converter',
              body: 'Turn any image into crisp retro pixel art with Game Boy and PICO-8 palettes.',
            },
            {
              href: '/image-to-pixel-art',
              label: 'studio',
              title: 'Image to Pixel Art Studio',
              body: 'Side-by-side live comparison studio with grid overlays and dithering.',
            },
            {
              href: '/perler-bead-pattern-maker',
              label: 'beads',
              title: 'Perler Bead Pattern Maker',
              body: 'Convert photos to 29×29 pegboard fuse bead charts with bead count CSV.',
            },
            {
              href: '/crochet-tapestry-pattern-maker',
              label: 'yarn',
              title: 'Crochet Tapestry Pattern Maker',
              body: 'Numbered bottom-up RS/WS crochet charts with exact yarn stitch counts.',
            },
          ].map((tool) => (
            <a
              key={tool.href}
              href={tool.href}
              className="rounded-2xl border border-st-line bg-st-surface block p-4 transition-colors hover:border-st-accent"
            >
              <p className="font-mono text-[11px] uppercase text-st-accent-text">
                {tool.label}
              </p>
              <h3 className="mt-1.5 text-base font-bold text-st-ink">
                {tool.title}
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-st-ink-2">
                {tool.body}
              </p>
            </a>
          ))}
        </div>
        <p className="mt-4 text-xs leading-6 text-st-ink-2">
          Format-specific converters:{' '}
          <Link href="/jpg-to-pixel-art" className="text-st-accent-text underline">
            JPG to pixel art
          </Link>
          {' · '}
          <Link href="/png-to-pixel-art" className="text-st-accent-text underline">
            PNG to pixel art
          </Link>
          {' · '}
          <Link href="/webp-to-pixel-art" className="text-st-accent-text underline">
            WebP to pixel art
          </Link>
          {' · '}
          <Link href="/photo-to-pixel-art" className="text-st-accent-text underline">
            Photo to pixel art
          </Link>
          {' · '}
          <Link href="/picture-to-pixel-art" className="text-st-accent-text underline">
            Picture to pixel art
          </Link>
          .
        </p>
      </section>

      <section className="rounded-2xl border border-st-line bg-st-surface mt-8 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">learn the craft</p>
        <h2 className="mt-4 text-2xl font-bold text-st-ink">
          Minecraft pixel art tutorials
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Link
            href="/tutorials/how-to-make-pixel-art-in-minecraft"
            className="rounded-2xl border border-st-line bg-st-surface block p-5 transition-colors hover:border-st-accent"
          >
            <p className="font-mono text-xs uppercase text-st-accent-text">
              8 min · beginner
            </p>
            <h3 className="mt-2 text-lg font-bold text-st-ink">
              How to Make Pixel Art in Minecraft
            </h3>
            <p className="mt-2 text-sm leading-6 text-st-ink-2">
              Grid sizes, building by hand from a reference, gathering
              materials, and the mistakes every beginner makes.
            </p>
          </Link>
          <Link
            href="/tutorials/minecraft-image-to-pixel-art-guide"
            className="rounded-2xl border border-st-line bg-st-surface block p-5 transition-colors hover:border-st-accent"
          >
            <p className="font-mono text-xs uppercase text-st-accent-text">
              15 min · complete guide
            </p>
            <h3 className="mt-2 text-lg font-bold text-st-ink">
              Minecraft Image to Pixel Art: Complete Guide
            </h3>
            <p className="mt-2 text-sm leading-6 text-st-ink-2">
              Image prep, build size, block palettes and versions, editing,
              and every export — the full conversion walkthrough.
            </p>
          </Link>
        </div>
        <p className="mt-4 text-sm leading-6 text-st-ink-2">
          More walkthroughs live in the{' '}
          <Link
            href="/tutorials"
            className="text-st-accent-text underline"
          >
            tutorial directory
          </Link>
          .
        </p>
      </section>

      <StudioInfoGrid
        items={[
          {
            label: 'palette',
            title: 'Nearest block color',
            body: 'Every cell maps to the closest of 52 buildable blocks, filtered to the ones your Minecraft version can place.',
          },
          {
            label: 'editor',
            title: 'Fix any cell in place',
            body: 'Paint, pick, and restore blocks on the generated grid — undo included — without leaving the page.',
          },
          {
            label: 'export',
            title: '.schematic to WorldEdit',
            body: 'Native .litematic, .mcstructure, and .schematic files for Java and Bedrock, plus blueprint PNG, material CSV, and a project file to resume later.',
          },
        ]}
      />
      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Minecraft Pixel Art Generator',
          description:
            'Free Minecraft pixel art generator: convert any image to an editable block map, export native Java and Bedrock build files, blueprint, and material list — runs locally in your browser.',
          url: pageUrl,
          featureList: [
            'Local image conversion',
            'Minecraft block palette with version filter',
            'Block editing with undo',
            'Native .litematic, .mcstructure, and .schematic export',
            'Material list export',
            'PNG reference export',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Minecraft Build Planner', url: 'https://pixvael.com/minecraft-pixel-art' },
          { name: 'Minecraft Pixel Art Generator', url: pageUrl },
        ])}
      />
    </PixelLanding>
  );
}
