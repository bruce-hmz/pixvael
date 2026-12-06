import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import ReactDOM from 'react-dom';
import { BeforeAfter } from '@/components/BeforeAfter';
import { JsonLd } from '@/components/JsonLd';
import { FaqSection, InfoGrid } from '@/components/PixelLanding';
import { TrackedModeLink } from '@/components/TrackedModeLink';
import {
  buildWebAppSchema,
  buildWebSiteSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildHowToSchema,
  type HowTo,
} from '@/lib/structured-data';

const HOME_HOW_TO: HowTo = {
  name: 'How to Turn an Image into Pixel Art',
  steps: [
    {
      name: 'Drop an image into the converter',
      text: 'Bring in a JPG, PNG, or WebP from your device. The conversion runs in your browser, so the photo never leaves it.',
    },
    {
      name: 'Adjust blocks, palette, and dithering',
      text: 'Slice the image into a block grid, keep full color or snap to PICO-8 or Game Boy, and add Floyd-Steinberg dithering for smoother shading.',
    },
    {
      name: 'Export a crisp PNG',
      text: 'Download hard-edged pixel art that scales without blur — free, no signup, no watermark.',
    },
  ],
};

// 首屏交互工具懒加载:PixelConverter 是 76KB/1991 行的 client 组件,在 hero 下方,
// 不在首屏视觉区。next/dynamic 把它代码分割到独立 chunk,移出首屏关键 JS 以改善 FCP/TBT
const PixelConverter = dynamic(
  () => import('@/components/PixelConverter').then((m) => m.PixelConverter),
  {
    loading: () => <div className="min-h-[480px] animate-pulse" aria-hidden="true" />,
  },
);

// 三调色板对比区块懒加载:PaletteShowcase 是 client canvas 组件,在 Styles 段之后,
// 远离首屏。懒加载避免 pixelize 逻辑进首屏关键 JS。
const PaletteShowcase = dynamic(
  () => import('@/components/PaletteShowcase').then((m) => m.PaletteShowcase),
  {
    loading: () => <div className="min-h-[300px] animate-pulse" aria-hidden="true" />,
  },
);

export const metadata: Metadata = {
  alternates: { canonical: 'https://pixvael.com' },
};

const faqs = [
  {
    question: 'Is the image to pixel art converter free?',
    answer:
      'Completely free — no signup, no watermark, no export limit, no hidden quota.',
  },
  {
    question: 'Do my images get uploaded to a server?',
    answer:
      'No. Image decoding and conversion run in your browser, so source files and generated art are not sent to Pixvael. Basic analytics may record tool actions, never image contents or file names.',
  },
  {
    question: 'What format can I export?',
    answer:
      'Download the result as a PNG. The pixel art you make is yours to use, personally or commercially, with no attribution required.',
  },
  {
    question: 'How do I choose the right block size?',
    answer:
      'Smaller blocks preserve fine detail like eyes and fur; larger blocks read as bolder, chunkier pixel art. For Minecraft rebuilds, match the block size to how many blocks wide you want the final build.',
  },
  {
    question: 'Which palette should I pick?',
    answer:
      'Full color keeps the original look, just downsampled. The retro PICO-8-style palette gives an 8-bit feel, while the Game Boy palette compresses everything into four classic green tones for handheld nostalgia.',
  },
  {
    question: 'What does dithering do?',
    answer:
      'Dithering scatters small color changes between blocks to fake extra shades, which helps smooth gradients and dark areas survive the pixelation. Toggle it on when a palette feels too flat.',
  },
  {
    question: 'Can I use the pixel art for games or commercial work?',
    answer:
      'Yes. The output PNG is a hard-edged image with no smoothing, so it scales crisply into game engines, websites, or print. You own everything you generate.',
  },
  {
    question: 'Does this online image pixelator use AI?',
    answer:
      'No. Pixvael is a deterministic Canvas pixel generator and image pixelator — every cell is an exact downsampled square with zero AI hallucinations, blurry edges, or warped faces.',
  },
  {
    question: 'Can I convert an image into Minecraft blocks and export .litematic files?',
    answer:
      'Yes. Open the Minecraft pixel art generator to map any photo onto 52 real Minecraft blocks, edit individual cells, view survival stack counts, and export native .litematic (Java), .mcstructure (Bedrock), and .schematic (WorldEdit) files.',
  },
];

const showcaseCases = [
  {
    label: 'pet',
    title: 'Pet Photos to Pixel Art',
    body: 'Turn a favorite pet photo into a pixel profile. Tune the block size so fur and markings stay readable, then export a crisp avatar for social, forum, or wallpaper use.',
    image: '/hero-cat.webp',
  },
  {
    label: 'game',
    title: 'Game Character Pixel Art',
    body: 'Build retro-style heroes, enemies, and sprites from a reference image. Snap to a limited palette for an authentic 8-bit or 16-bit look that fits straight into a game.',
    image: '/hero-character.webp',
  },
  {
    label: 'minecraft',
    title: 'Image to Minecraft Pixel Art',
    body: (
      <>
        Convert any photo into real Minecraft blocks you can rebuild in-game.
        The{' '}
        <a
          href="/minecraft-pixel-art-generator"
          className="text-[var(--pixel-lime)] underline"
        >
          Minecraft pixel art generator
        </a>{' '}
        maps every cell to 52 buildable blocks, lets you edit block by block,
        and exports native .litematic, .mcstructure, and .schematic files with
        survival stack counts.
      </>
    ),
    image: '/hero-minecraft.webp',
  },
];

export default function Home() {
  // 提前并行下载首屏 hero 图:BeforeAfter 是 client canvas,默认显示 hero-portrait-v2.avif。
  // 不 preload 的话浏览器要等 JS 执行完才发现要下载
  ReactDOM.preload('/hero-portrait-v2.avif', {
    as: 'image',
    fetchPriority: 'high',
    imageSrcSet:
      '/hero-portrait-v2-640.avif 640w, /hero-portrait-v2-960.avif 960w, /hero-portrait-v2-1280.avif 1280w, /hero-portrait-v2.avif 1600w',
    imageSizes: '(max-width: 640px) 360px, 560px',
  });

  return (
    <div className="page-shell">
      <section className="rail-frame grid gap-8 px-4 py-8 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div className="py-2 sm:py-6 lg:py-0">
          <p className="terminal-label">/ image to pixel art · online pixelator</p>
          <h1 className="crt-title mt-5 max-w-[320px] break-words text-[3rem] leading-[1.03] sm:max-w-5xl sm:text-[clamp(3.2rem,6vw,5.4rem)]">
            <span className="block text-[var(--paper)] [text-shadow:none]">Image to </span>
            <span className="block text-[var(--pixel-lime)] sm:inline">Pixel Art Converter</span>
          </h1>
          <p className="mt-8 max-w-[320px] text-base leading-7 text-[var(--paper)] sm:max-w-2xl sm:text-lg">
            Turn any image, photo, or picture into crisp pixel art in seconds —
            without AI distortion. Use our free online image pixelator and pixel
            generator with custom grid size, retro palettes, and Floyd-Steinberg
            dithering, or switch to the Minecraft pixel art generator for
            build-ready block plans. Runs 100% locally in your browser with no
            signup, no upload, and no watermark.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:max-w-md sm:flex-row">
            <label
              htmlFor="pixvael-image-input"
              className="pixel-button cursor-pointer text-sm"
            >
              Choose an image
            </label>
            <TrackedModeLink
              href="/minecraft-pixel-art-generator"
              fromStep="pixel"
              toStep="build"
              switchLocation="home_hero"
              className="pixel-button pixel-button-secondary text-sm"
            >
              Minecraft generator
            </TrackedModeLink>
          </div>

          <p className="mt-4 max-w-md border border-[var(--line)] bg-black/25 px-3 py-2 font-mono text-xs text-[var(--paper-muted)]">
            <span className="text-[var(--pixel-lime)]">✓</span> Free&nbsp;&nbsp;
            <span className="text-[var(--pixel-lime)]">✓</span> Image stays local&nbsp;&nbsp;
            <span className="text-[var(--pixel-lime)]">✓</span> No signup
          </p>
          <p className="mt-3 max-w-md text-xs leading-5 text-[var(--paper-muted)]">
            Basic analytics may record tool actions, never image contents or
            file names.
          </p>
        </div>

        <div className="lg:justify-self-end">
          <BeforeAfter />
        </div>
      </section>

      <section className="mt-8">
        <PixelConverter inputId="pixvael-image-input" />
      </section>

      <section className="rail-frame mt-14">
        <div className="grid border-b border-[var(--line)] bg-black/20 md:grid-cols-3">
          {showcaseCases.map((item) => (
            <article
              key={item.label}
              className="grid min-w-0 grid-cols-[80px_minmax(0,1fr)] gap-4 border-t border-[var(--line)] px-4 py-4 sm:grid-cols-[104px_minmax(0,1fr)] sm:px-6 md:border-l md:first:border-l-0"
            >
              <div
                role="img"
                aria-label={`${item.title} pixel art example`}
                className="relative aspect-square overflow-hidden border border-[var(--line-bright)] bg-[#050711] bg-cover bg-center"
                style={{ backgroundImage: `url(${item.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/5" />
                <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:12px_12px]" />
              </div>
              <div className="min-w-0 self-center">
                <p className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[var(--pixel-lime)]">
                  {item.label}
                </p>
                <h2 className="mt-2 break-words text-base font-black text-[var(--paper)]">
                  {item.title}
                </h2>
                <p className="mt-2 break-words text-sm leading-6 text-[var(--paper-muted)]">
                  {item.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <InfoGrid
        items={[
          {
            label: 'styles',
            title: 'Pixel Art Palettes: Full Color, Retro, Game Boy',
            body: 'Keep the original colors for a clean downscaled look, snap to a PICO-8-style 16-color palette for NES vibes, or compress everything into the four classic Game Boy greens. Switch palettes live and watch the pixel art update instantly.',
          },
          {
            label: 'builds',
            title: 'Minecraft-Scale Pixel Blocks',
            body: 'Raise the block size to turn a photo into chunky references that map cleanly onto Minecraft blocks. Each block becomes one color, so you can rebuild the image block by block in survival or creative.',
          },
          {
            label: 'export',
            title: 'Crisp Pixel Art PNG Export',
            body: 'The preview and download keep image smoothing off, so every pixel stays a hard edge. Export a sharp PNG that scales without blur, ready for games, avatars, or print.',
          },
        ]}
      />

      <section className="mt-16">
        <p className="terminal-label">styles explained</p>
        <h2 className="mt-4 text-3xl font-black text-[var(--paper)]">
          Pixel Art Styles Explained
        </h2>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-[var(--paper-muted)]">
          The same photo becomes three very different pieces of pixel art
          depending on the palette you choose. Here is what each style does to
          your image and when to reach for it.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="pixel-panel-raised p-6">
            <h3 className="text-lg font-black text-[var(--paper)]">Full Color</h3>
            <p className="mt-3 leading-7 text-[var(--paper-muted)]">
              Full color keeps every original hue and only downsamples the
              resolution. The result reads as the same photo, just rebuilt from
              larger, blockier pixels. It is the safest starting point for
              realistic portraits, product shots, and any image where color
              accuracy matters. Because no palette is enforced, gradients and
              skin tones survive intact — you simply choose how coarse the pixel
              grid is, and the converter handles the rest.
            </p>
          </div>
          <div className="pixel-panel-raised p-6">
            <h3 className="text-lg font-black text-[var(--paper)]">Retro 8-Bit</h3>
            <p className="mt-3 leading-7 text-[var(--paper-muted)]">
              The retro palette snaps every block to a fixed 16-color PICO-8-style
              set, echoing the NES and classic home computers of the 1980s.
              Colors flatten and saturate, giving sprites and characters an
              authentic 8-bit look straight out of a cartridge. Pair it with
              dithering to recover the shading that such a limited palette would
              otherwise lose, so faces and rounded shapes still read at small
              sizes.
            </p>
          </div>
          <div className="pixel-panel-raised p-6">
            <h3 className="text-lg font-black text-[var(--paper)]">Game Boy</h3>
            <p className="mt-3 leading-7 text-[var(--paper-muted)]">
              The Game Boy palette compresses the entire image into just four
              shades of green, the same hard constraint the original 1989
              handheld used. Fine detail gives way to mood and silhouette, which
              is exactly the appeal. Photos with strong contrast and clear shapes
              convert best, while busy scenes turn into atmospheric monochrome
              pixel art popular for nostalgic avatars and tribute artwork.
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-4xl leading-7 text-[var(--paper-muted)]">
          Not sure which to pick? Start with full color to see how the pixel
          grid reads, then switch to retro or Game Boy once you know the
          composition works. Every palette is a one-click change and the preview
          updates instantly, so you can compare styles side by side before you
          export.
        </p>
      </section>

      <section className="mt-16">
        <p className="terminal-label">compare palettes</p>
        <h2 className="mt-4 text-3xl font-black text-[var(--paper)]">
          See How Each Palette Changes Your Image
        </h2>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-[var(--paper-muted)]">
          The same source photo, converted three ways in your browser. Full
          color keeps every original hue, retro snaps to a 16-color PICO-8 set,
          and Game Boy compresses everything into four greens. Switch the source
          image to see how each palette handles portraits, pets, and game
          characters differently.
        </p>
        <div className="mt-8">
          <PaletteShowcase />
        </div>
      </section>

      <section className="pixel-panel mt-16 p-6 sm:p-8">
        <p className="terminal-label">how it works</p>
        <h2 className="mt-4 text-3xl font-black text-[var(--paper)]">
          How Image to Pixel Art Works
        </h2>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-[var(--paper-muted)]">
          Pixvael reads your photo through an HTML5 canvas and slices it into a
          grid of small blocks. Each block is averaged down to one color, which
          is what turns a smooth photo into chunky pixel art. From there you
          decide the look: keep the full original color, snap every block to a
          limited palette like PICO-8 or Game Boy, or add Floyd-Steinberg
          dithering to fake extra shades. Because the whole image-to-pixel-art
          conversion runs in your browser, the photo never leaves your device
          and the preview updates the moment you move a slider. For a
          walkthrough of every control — grid sizes by subject, palette
          choices, and where each dedicated converter fits — see the{' '}
          <a
            href="/image-to-pixel-art"
            className="text-[var(--pixel-lime)] underline"
          >
            image to pixel art guide
          </a>
          .
        </p>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {HOME_HOW_TO.steps.map((step, i) => (
            <li className="pixel-panel-raised p-5" key={step.name}>
              <p className="font-mono text-xs text-[var(--pixel-lime)]">
                step {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-2 font-black text-[var(--paper)]">{step.name}</h3>
              <p className="mt-2 leading-7 text-[var(--paper-muted)]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pixel-panel mt-16 p-6 sm:p-8">
        <p className="terminal-label">why deterministic pixelation</p>
        <h2 className="mt-4 text-3xl font-black text-[var(--paper)]">
          Free Online Image Pixelator &amp; Pixel Generator — Without AI
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-[var(--paper-muted)]">
          AI image filters often invent muddy half-pixels and alter faces when
          you try to turn an image into pixel art. Pixvael works as a
          deterministic online pixelator and pixel art generator: every square
          on the grid maps to one exact color with crisp nearest-neighbor
          edges, optional Floyd-Steinberg dithering, and preserved PNG
          transparency. Whether you need to convert to pixel art for indie game
          sprites, retro Discord avatars, perler bead references, or{' '}
          <a
            href="/minecraft-pixel-art-generator"
            className="text-[var(--pixel-lime)] underline"
          >
            Minecraft pixel art builds
          </a>
          , you get exact pixel dimensions with zero upload latency and zero
          watermarks. Looking for a side-by-side slider with live pixel grid
          toggles? Try the{' '}
          <a
            href="/pixel-art-converter"
            className="text-[var(--pixel-lime)] underline"
          >
            pixel art converter &amp; image pixelator
          </a>
          .
        </p>
      </section>

      <section className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="pixel-panel-raised p-6">
          <p className="terminal-label">use cases</p>
          <h2 className="mt-4 text-2xl font-black text-[var(--paper)]">
            Why Make Pixel Art from a Photo?
          </h2>
          <p className="mt-3 leading-7 text-[var(--paper-muted)]">
            Pixel art turns an ordinary photo into something nostalgic, readable
            at a glance, and easy to reuse. Game developers drop converted
            sprites straight into engines; streamers and forum users set them as
            avatars; teachers use them in retro-computing and game-design
            lessons; and hobbyists rebuild them as Minecraft blueprints,{' '}
            <a
              href="/perler-bead-pattern-maker"
              className="text-[var(--pixel-lime)] underline"
            >
              Perler bead patterns
            </a>
            , or{' '}
            <a
              href="/crochet-tapestry-pattern-maker"
              className="text-[var(--pixel-lime)] underline"
            >
              crochet tapestry charts
            </a>
            . Because the output is a hard-edged PNG, it
            scales without blur and stays crisp on any screen.
          </p>
        </div>
        <div className="pixel-panel-raised p-6">
          <p className="terminal-label">tips</p>
          <h2 className="mt-4 text-2xl font-black text-[var(--paper)]">
            Get Cleaner Pixel Art
          </h2>
          <p className="mt-3 leading-7 text-[var(--paper-muted)]">
            Start with a well-lit, high-contrast photo and crop tight on the
            subject. Match the block size to the detail you want to keep —
            smaller blocks preserve features, larger blocks read as bold pixel
            art. Pick a palette that fits the mood: full color for realism,
            retro 16-color for 8-bit charm, or Game Boy greens for classic
            handheld nostalgia. Toggle dithering on to recover shading in dark
            or smooth-gradient areas.
          </p>
        </div>
      </section>

      <section className="pixel-panel mt-16 p-6 sm:p-8">
        <p className="terminal-label">all tools</p>
        <h2 className="mt-4 text-2xl font-black text-[var(--paper)]">
          Every Pixvael tool, one page per job
        </h2>
        <p className="mt-4 max-w-4xl text-base leading-7 text-[var(--paper-muted)]">
          All pages run the same local converter, preset for what you bring
          it. Pick the entry that matches your source and goal.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-lg font-black text-[var(--paper)]">
              Convert any image
            </h3>
            <ul className="mt-4 grid gap-3">
              {[
                {
                  href: '/image-to-pixel-art',
                  name: 'Image to Pixel Art',
                  desc: 'The main converter — any image, full color or retro palettes, sharp PNG export.',
                },
                {
                  href: '/photo-to-pixel-art',
                  name: 'Photo to Pixel Art',
                  desc: 'Recipes tuned for portraits, pets, and camera photos.',
                },
                {
                  href: '/picture-to-pixel-art',
                  name: 'Picture to Pixel Art',
                  desc: 'Drawings, screenshots, and pictures into pixel art.',
                },
                {
                  href: '/jpg-to-pixel-art',
                  name: 'JPG to Pixel Art',
                  desc: 'JPG presets that keep contrast after pixelation.',
                },
                {
                  href: '/png-to-pixel-art',
                  name: 'PNG to Pixel Art',
                  desc: 'PNG conversion with transparency preserved.',
                },
                {
                  href: '/webp-to-pixel-art',
                  name: 'WebP to Pixel Art',
                  desc: 'Modern WebP images straight into pixel art.',
                },
                {
                  href: '/pixel-art-converter',
                  name: 'Pixel Art Converter',
                  desc: 'The format-agnostic converter, framed by palette and export.',
                },
              ].map((tool) => (
                <li key={tool.href}>
                  <a
                    href={tool.href}
                    className="block border border-[var(--line-bright)] bg-black/30 p-3 transition-colors hover:border-[var(--pixel-lime)]"
                  >
                    <span className="text-sm font-black text-[var(--paper)]">
                      {tool.name}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[var(--paper-muted)]">
                      {tool.desc}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-black text-[var(--paper)]">
              Minecraft builds
            </h3>
            <ul className="mt-4 grid gap-3">
              {[
                {
                  href: '/minecraft-pixel-art-generator',
                  name: 'Minecraft Pixel Art Generator',
                  desc: 'Convert images to 52 real blocks, edit cell by cell, and export .litematic, .mcstructure, and .schematic files.',
                },
                {
                  href: '/minecraft-pixel-art',
                  name: 'Minecraft Pixel Art Build Planner',
                  desc: 'Split larger builds into sections with saved local progress and material counts.',
                },
                {
                  href: '/minecraft-map-art-generator',
                  name: 'Minecraft Map Art Generator',
                  desc: 'Java map art on a flat 128 × 128 canvas with crop controls.',
                },
                {
                  href: '/minecraft-banner-letters',
                  name: 'Minecraft Banner Letters',
                  desc: 'Full A–Z and 0–9 survival Loom banner alphabet with dye totals and /give commands.',
                },
              ].map((tool) => (
                <li key={tool.href}>
                  <a
                    href={tool.href}
                    className="block border border-[var(--line-bright)] bg-black/30 p-3 transition-colors hover:border-[var(--pixel-lime)]"
                  >
                    <span className="text-sm font-black text-[var(--paper)]">
                      {tool.name}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[var(--paper-muted)]">
                      {tool.desc}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-lg font-black text-[var(--paper)]">
              Craft patterns &amp; spreadsheets (no watermark)
            </h3>
            <ul className="mt-4 grid gap-3">
              {[
                {
                  href: '/perler-bead-pattern-maker',
                  name: 'Perler Bead Pattern Maker',
                  desc: '29 × 29 interlocking pegboard patterns, 32 fuse bead colors, and watermark-free PNG + CSV counts.',
                },
                {
                  href: '/kandi-pattern-maker',
                  name: 'Kandi Pattern Maker',
                  desc: 'Peyote & Multi-Stitch 9 × 6 mm pony bead cuff designer with photo converter, wrist sizing, and PNG/CSV export.',
                },
                {
                  href: '/crochet-tapestry-pattern-maker',
                  name: 'Crochet Tapestry Pattern Maker',
                  desc: 'Numbered bottom-up RS/WS tapestry crochet charts with yarn color reduction and stitch counts.',
                },
                {
                  href: '/filet-crochet-pattern-maker',
                  name: 'Filet Crochet Pattern Maker',
                  desc: 'Turn names, text, or photos into 3-dc and 4-dc filet mesh charts with foundation chain math and live row tracking.',
                },
                {
                  href: '/spreadsheet-pixel-art',
                  name: 'Spreadsheet Pixel Art Maker (.xlsx)',
                  desc: 'Convert photos into Excel & Google Sheets pixel art and classroom Color-by-Number conditional formatting workbooks.',
                },
              ].map((tool) => (
                <li key={tool.href}>
                  <a
                    href={tool.href}
                    className="block border border-[var(--line-bright)] bg-black/30 p-3 transition-colors hover:border-[var(--pixel-lime)]"
                  >
                    <span className="text-sm font-black text-[var(--paper)]">
                      {tool.name}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[var(--paper-muted)]">
                      {tool.desc}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-[var(--paper-muted)]">
              New to Minecraft builds? Start with the{' '}
              <a
                href="/tutorials/how-to-make-pixel-art-in-minecraft"
                className="text-[var(--pixel-lime)] underline"
              >
                beginner tutorial
              </a>{' '}
              or the{' '}
              <a
                href="/tutorials/minecraft-image-to-pixel-art-guide"
                className="text-[var(--pixel-lime)] underline"
              >
                complete image-to-Minecraft guide
              </a>
              .
            </p>
          </div>
        </div>

        <p className="mt-8 max-w-4xl text-base leading-7 text-[var(--paper-muted)]">
          Every page runs the same local converter, preset for what you bring
          it. Bring a{' '}
          <a
            href="/jpg-to-pixel-art"
            className="text-[var(--pixel-lime)] underline"
          >
            JPG
          </a>
          , a{' '}
          <a
            href="/png-to-pixel-art"
            className="text-[var(--pixel-lime)] underline"
          >
            PNG
          </a>{' '}
          (transparency preserved), or a{' '}
          <a
            href="/webp-to-pixel-art"
            className="text-[var(--pixel-lime)] underline"
          >
            WebP
          </a>
          ; the{' '}
          <a
            href="/photo-to-pixel-art"
            className="text-[var(--pixel-lime)] underline"
          >
            photo
          </a>{' '}
          and{' '}
          <a
            href="/picture-to-pixel-art"
            className="text-[var(--pixel-lime)] underline"
          >
            picture
          </a>{' '}
          pages add subject-based recipes, and the{' '}
          <a
            href="/pixel-art-converter"
            className="text-[var(--pixel-lime)] underline"
          >
            pixel art converter
          </a>{' '}
          frames the tool by format and export.
        </p>
      </section>

      <FaqSection faqs={faqs} faqTitle="Image to Pixel Art FAQ" />

      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={buildWebSiteSchema()} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Image to Pixel Art Converter',
          image: 'https://pixvael.com/hero-portrait-v2.jpg',
          description:
            'Free online image to pixel art converter, image pixelator, pixel art generator, and Minecraft block art generator. Runs locally in your browser with no upload and no watermark.',
          featureList: [
            'Image to pixel art converter & online pixelator',
            'Minecraft pixel art generator with .litematic, .mcstructure, and .schematic export',
            'PNG / JPG / WebP presets with alpha transparency preservation',
            'Full color, PICO-8 8-bit, and Game Boy palettes',
            'Floyd-Steinberg dithering',
            '100% browser-side local processing, no signup, no watermark',
          ],
        })}
      />
      <JsonLd data={buildHowToSchema(HOME_HOW_TO)} />
      <JsonLd data={buildFaqSchema(faqs)} />
    </div>
  );
}
