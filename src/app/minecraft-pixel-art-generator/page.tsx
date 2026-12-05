import type { Metadata } from 'next';
import { InfoGrid, PixelLanding } from '@/components/PixelLanding';
import { JsonLd } from '@/components/JsonLd';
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
];

export const metadata: Metadata = {
  title: {
    absolute: 'Minecraft Pixel Art Generator — Free Block Art & Litematic Tool',
  },
  description:
    'Free Minecraft pixel art generator: convert any image to 52 real blocks, view survival stacks, edit block by block, and export native .litematic, .mcstructure, and .schematic files locally.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Minecraft Pixel Art Generator — Free Block Art & Litematic Tool',
    description:
      'Convert any image to Minecraft blocks free. Edit your pixel art, count survival stacks, and export native Java .litematic, Bedrock .mcstructure, and WorldEdit .schematic files.',
    url: pageUrl,
    images: [{ url: '/hero-minecraft.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-minecraft.jpg'] },
};

export default function MinecraftPixelArtGeneratorPage() {
  return (
    <PixelLanding
      eyebrow="/ minecraft pixel art generator"
      breadcrumbs={[{ name: 'Minecraft Pixel Art', href: '/minecraft-pixel-art' }]}
      title="Minecraft pixel art generator"
      description="Convert any image into 52 real Minecraft blocks, edit cell by cell, count survival stacks, and export native .litematic, .mcstructure, and .schematic files — 100% in your browser."
      defaultPixelSize={12}
      defaultPaletteId="full"
      mode="minecraft"
      minecraftTool="generator"
      minecraftStep="generate"
      facts={['52 blocks · 1.9–1.21+', '.litematic · .mcstructure', 'survival stack BOM']}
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
      <section className="pixel-panel mt-16 p-6 sm:p-8">
        <p className="terminal-label">how it generates</p>
        <h2 className="mt-4 text-3xl font-black text-[var(--paper)]">
          From image to block map in one pass
        </h2>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-[var(--paper-muted)]">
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

      <section className="pixel-panel mt-8 p-6 sm:p-8">
        <p className="terminal-label">after generation</p>
        <h2 className="mt-4 text-2xl font-black text-[var(--paper)]">
          The generated grid is step one
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-[var(--paper-muted)]">
          Generation starts a pipeline, and the next stages are one click
          away. A block came out wrong? The editor on this page paints, picks,
          and restores individual cells. Torn between 24, 32, 48, and 64
          wide? The{' '}
          <a
            href="/minecraft-pixel-art-converter"
            className="text-[var(--pixel-lime)] underline"
          >
            size converter
          </a>{' '}
          shows all four side by side. Building something big? The{' '}
          <a
            href="/minecraft-pixel-art"
            className="text-[var(--pixel-lime)] underline"
          >
            build planner
          </a>{' '}
          tracks progress section by section, and the dedicated{' '}
          <a
            href="/minecraft-pixel-art-maker"
            className="text-[var(--pixel-lime)] underline"
          >
            maker
          </a>{' '}
          gives editing a page of its own. Prefer a speed-first framing of
          the same conversion? The{' '}
          <a
            href="/image-to-minecraft-pixel-art"
            className="text-[var(--pixel-lime)] underline"
          >
            image-to-Minecraft page
          </a>{' '}
          runs this identical pipeline.
        </p>
      </section>

      <section className="pixel-panel mt-8 p-6 sm:p-8">
        <p className="terminal-label">exports</p>
        <h2 className="mt-4 text-2xl font-black text-[var(--paper)]">
          Native build files, blueprint, materials, and project file
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-[var(--paper-muted)]">
          The .schematic export carries the build itself into the game, while
          native .litematic and .mcstructure downloads match Java and Bedrock
          workflows. Choose a vertical orientation for murals and wall art,
          or flat orientation for free-form builds laid on the ground. For a
          fixed 128 × 128 Java map canvas, open the{' '}
          <a href="/minecraft-map-art-generator" className="text-[var(--pixel-lime)] underline">
            Minecraft Map Art generator
          </a>
          . The blueprint PNG keeps
          hand-building honest with grid lines and coordinates, the material
          CSV turns a survival run into a shopping list, and the project file
          saves your source image, edits, and build progress to continue on
          another day.
        </p>
      </section>

      <section className="pixel-panel mt-8 p-6 sm:p-8">
        <p className="terminal-label">build modes &amp; survival planning</p>
        <h2 className="mt-4 text-2xl font-black text-[var(--paper)]">
          Wall mural vs flat floor vs 128 × 128 map art
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-[var(--paper-muted)]">
          Pick the orientation and edition format that match how you plan to
          place the blocks in your Minecraft world:
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="pixel-panel-raised p-5">
            <h3 className="text-base font-black text-[var(--paper)]">
              Vertical Wall Mural (32–64 wide)
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--paper-muted)]">
              Best for survival bases, server spawns, and portraits. Uses wool,
              concrete, and terracotta for crisp vertical color, totaling ~16 to
              64 stacks of blocks. Export vertical <code>.litematic</code> or{' '}
              <code>.mcstructure</code>.
            </p>
          </div>
          <div className="pixel-panel-raised p-5">
            <h3 className="text-base font-black text-[var(--paper)]">
              Flat Ground Pixel Art (48–128 wide)
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--paper-muted)]">
              Ideal for large courtyard murals and overhead flyovers. Choose
              flat orientation before exporting so WorldEdit or Litematica
              pastes the layer directly along X/Z ground coordinates.
            </p>
          </div>
          <div className="pixel-panel-raised p-5">
            <h3 className="text-base font-black text-[var(--paper)]">
              Java 128 × 128 Map Art
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--paper-muted)]">
              Want an in-game framed map? Switch to the{' '}
              <a
                href="/minecraft-map-art-generator"
                className="text-[var(--pixel-lime)] underline"
              >
                Minecraft map art generator
              </a>{' '}
              for square 128 × 128 crop controls, Java map display colors, and
              exact 256-stack material totals.
            </p>
          </div>
        </div>
      </section>

      <section className="pixel-panel mt-8 p-6 sm:p-8">
        <p className="terminal-label">source images</p>
        <h2 className="mt-4 text-2xl font-black text-[var(--paper)]">
          What generates well
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-[var(--paper-muted)]">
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

      <section className="pixel-panel mt-8 p-6 sm:p-8">
        <p className="terminal-label">learn the craft</p>
        <h2 className="mt-4 text-2xl font-black text-[var(--paper)]">
          Minecraft pixel art tutorials
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <a
            href="/tutorials/how-to-make-pixel-art-in-minecraft"
            className="pixel-panel-raised block p-5 transition-colors hover:border-[var(--pixel-lime)]"
          >
            <p className="font-mono text-xs uppercase text-[var(--pixel-lime)]">
              8 min · beginner
            </p>
            <h3 className="mt-2 text-lg font-black text-[var(--paper)]">
              How to Make Pixel Art in Minecraft
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--paper-muted)]">
              Grid sizes, building by hand from a reference, gathering
              materials, and the mistakes every beginner makes.
            </p>
          </a>
          <a
            href="/tutorials/minecraft-image-to-pixel-art-guide"
            className="pixel-panel-raised block p-5 transition-colors hover:border-[var(--pixel-lime)]"
          >
            <p className="font-mono text-xs uppercase text-[var(--pixel-lime)]">
              15 min · complete guide
            </p>
            <h3 className="mt-2 text-lg font-black text-[var(--paper)]">
              Minecraft Image to Pixel Art: Complete Guide
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--paper-muted)]">
              Image prep, build size, block palettes and versions, editing,
              and every export — the full conversion walkthrough.
            </p>
          </a>
        </div>
        <p className="mt-4 text-sm leading-6 text-[var(--paper-muted)]">
          More walkthroughs live in the{' '}
          <a
            href="/tutorials"
            className="text-[var(--pixel-lime)] underline"
          >
            tutorial directory
          </a>
          .
        </p>
      </section>

      <InfoGrid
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
          { name: 'Minecraft Pixel Art', url: 'https://pixvael.com/minecraft-pixel-art' },
          { name: 'Minecraft Pixel Art Generator', url: pageUrl },
        ])}
      />
    </PixelLanding>
  );
}
