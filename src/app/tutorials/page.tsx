import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { StudioPage } from '@/components/studio/StudioSections';
import { buildBreadcrumbSchema } from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/tutorials';

const tutorials = [
  {
    href: '/tutorials/how-to-make-pixel-art-in-minecraft',
    label: 'tutorial 01 · 8 min',
    title: 'How to Make Pixel Art in Minecraft',
    body: 'The beginner path: grid sizes, building by hand from a reference, converting an image with a generator, gathering materials in survival, and the mistakes every beginner makes once.',
    live: true,
  },
  {
    href: '/tutorials/minecraft-image-to-pixel-art-guide',
    label: 'tutorial 02 · 15 min',
    title: 'Minecraft Image to Pixel Art: Complete Guide',
    body: 'The full conversion pipeline — choosing and preparing the image, build size, block palettes and game versions, hand editing, and exporting blueprint, material list, and .schematic.',
    live: true,
  },
  {
    href: '/minecraft-pixel-art-generator',
    label: 'tutorial 03 · coming soon',
    title: 'Litematica, Bedrock & Block Count Guide',
    body: 'Deep dives on importing native .litematic (Java), .mcstructure (Bedrock), and .schematic (WorldEdit) exports plus survival stack planning — use the live generator now while the written walkthrough is being drafted.',
    live: false,
  },
];

export const metadata: Metadata = {
  title: 'Minecraft Pixel Art Tutorials & Guides',
  description:
    'Free tutorials for Minecraft pixel art: a beginner build guide and a complete image-to-blocks conversion guide — sizes, palettes, editing, and schematic export.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Minecraft Pixel Art Tutorials & Guides',
    description:
      'Learn Minecraft pixel art end to end: manual building, image conversion, palettes, and export.',
    url: pageUrl,
    images: [{ url: '/hero-minecraft.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-minecraft.jpg'] },
};

export default function TutorialsPage() {
  return (
    <StudioPage>
      <div className="mx-auto max-w-4xl">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-st-ink-3"
        >
          <Link href="/" className="hover:text-st-ink">
            Pixvael
          </Link>
          <span aria-hidden>/</span>
          <span className="text-st-ink">Tutorials</span>
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            / tutorials
          </p>
          <h1 className="mt-3 text-[2rem] font-bold leading-[1.08] tracking-[-0.025em] text-st-ink sm:text-[2.75rem]">
            Minecraft pixel art tutorials
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-st-ink-2 sm:text-lg">
            Written guides for every stage of the craft — choosing a grid
            size, converting an image into blocks, editing the result, and
            getting it built in your world. Every tutorial pairs with the{' '}
            <Link
              href="/minecraft-pixel-art-generator"
              className="text-st-accent-text underline underline-offset-2 hover:text-st-ink"
            >
              minecraft pixel art generator
            </Link>
            , so you can read a step and try it immediately.
          </p>
        </header>

        <section className="mt-10 grid gap-4">
          {tutorials.map((tutorial) =>
            tutorial.live ? (
              <article
                className="rounded-2xl border border-st-line bg-st-surface p-6 transition-colors hover:border-st-accent"
                key={tutorial.href}
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-st-accent-text">
                  {tutorial.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-bold text-st-ink">
                  <Link
                    href={tutorial.href}
                    className="hover:text-st-accent-text"
                  >
                    {tutorial.title}
                  </Link>
                </h2>
                <p className="mt-3 leading-7 text-st-ink-2">
                  {tutorial.body}
                </p>
                <Link
                  href={tutorial.href}
                  className="mt-4 inline-block font-mono text-sm font-medium text-st-accent-text underline underline-offset-2 hover:text-st-ink"
                >
                  Read the tutorial →
                </Link>
              </article>
            ) : (
              <article
                className="rounded-2xl border border-st-line bg-st-sunken/60 p-6 opacity-85"
                key={tutorial.title}
                aria-label={`${tutorial.title} (coming soon)`}
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
                  {tutorial.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-bold text-st-ink">
                  {tutorial.title}
                </h2>
                <p className="mt-3 leading-7 text-st-ink-2">
                  {tutorial.body}
                </p>
              </article>
            ),
          )}
        </section>

        <section className="mt-10 rounded-2xl border border-st-line bg-st-surface p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            start here
          </p>
          <h2 className="mt-2 text-2xl font-bold text-st-ink">
            New to all of it?
          </h2>
          <p className="mt-3 leading-7 text-st-ink-2">
            Read tutorial 01 for the fundamentals, then convert your first
            image on the{' '}
            <Link
              href="/minecraft-pixel-art-generator"
              className="text-st-accent-text underline underline-offset-2 hover:text-st-ink"
            >
              minecraft pixel art generator
            </Link>{' '}
            — upload, choose a width, and export the block plan. For
            non-Minecraft pixel art from the same photos, the{' '}
            <Link
              href="/"
              className="text-st-accent-text underline underline-offset-2 hover:text-st-ink"
            >
              pixel art converter
            </Link>{' '}
            runs the same engine with retro palettes.
          </p>
          <Link
            href="/minecraft-pixel-art-generator#tool"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover"
          >
            Open the generator
          </Link>
        </section>
      </div>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Pixvael', url: 'https://pixvael.com' },
          { name: 'Tutorials', url: pageUrl },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: tutorials
            .filter((tutorial) => tutorial.live)
            .map((tutorial, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: tutorial.title,
              url: `https://pixvael.com${tutorial.href}`,
            })),
        }}
      />
    </StudioPage>
  );
}
