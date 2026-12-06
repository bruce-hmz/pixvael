import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { FiletCrochetStudio } from '@/components/studio/FiletCrochetStudio';
import { buildHreflangAlternates } from '@/lib/i18n';
import {
  StudioFaq,
  StudioHero,
  StudioHowTo,
  StudioInfoGrid,
  StudioPage,
  StudioProse,
  StudioRelatedTools,
} from '@/components/studio/StudioSections';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
  type HowTo,
} from '@/lib/structured-data';

const pageUrl = 'https://pixvael.com/filet-crochet-pattern-maker';

const howTo: HowTo = {
  name: 'How to make a filet crochet pattern from a name or photo',
  steps: [
    {
      name: 'Type a name, upload an image, or pick a starter template',
      text: 'Spell any word or family name using the built-in filet alphabet, drop a silhouette or photo with automatic Otsu thresholding, or open a blank mesh grid.',
    },
    {
      name: 'Choose 3-dc classic or 4-dc airy mesh',
      text: 'Select 3-dc mesh (2 stitches per square, foundation chain 2×W + 1) for dense readable letters, or 4-dc mesh (3 stitches per square, foundation chain 3×W + 1) for wider antique lace runners.',
    },
    {
      name: 'Touch up squares and check foundation chain math',
      text: 'Click or drag directly on the grid to flip solid blocks and open meshes. Pixvael recalculates your exact foundation chain, total double crochets, and thread estimate instantly.',
    },
    {
      name: 'Work from the live row tracker or export printable PNG/TXT',
      text: 'Step through bottom-up RS (←) and WS (→) written rows on screen with the active row highlighter, or download a watermark-free printable chart PNG and TXT pattern.',
    },
  ],
};

const faqs = [
  {
    question: 'What is the difference between 3-dc and 4-dc filet crochet mesh?',
    answer:
      'In 3-dc mesh, each square shares its side post with the next square, so every square adds 2 stitches (an open mesh is ch 1, skip 1, dc; a solid block is 2 dc) and the foundation chain is 2 × squares + 1. In 4-dc mesh, each square adds 3 stitches (open = ch 2, skip 2, dc; solid = 3 dc) and the foundation chain is 3 × squares + 1. Use 3-dc for compact lettering and finer silhouettes, or 4-dc for open lacy curtains and table runners.',
  },
  {
    question: 'How do I calculate the foundation chain for a filet crochet chart?',
    answer:
      'Multiply your chart width (in squares) by 2 and add 1 for 3-dc mesh, or multiply by 3 and add 1 for 4-dc mesh, then add your turning chain (2 extra chains if Row 1 begins with a solid block, or 3–4 extra chains if Row 1 begins with an open mesh). The calculator above outputs both the base chain and full Row 1 starting chain automatically.',
  },
  {
    question: 'Can I create a filet crochet name doily or letter banner?',
    answer:
      'Yes. Switch to the Name / Text tab, type any word up to 14 characters (including A–Z, 0–9, &, and <3 for a heart), choose an open margin width, and toggle the solid border frame. You can also invert the chart to work open-mesh letters inside a solid background.',
  },
  {
    question: 'Which direction do I read a filet crochet graph?',
    answer:
      'Read filet crochet charts from the bottom row upward. Odd-numbered rows (Row 1, 3, 5…) are Right Side (RS) rows read right-to-left (←), and even-numbered rows (Row 2, 4, 6…) are Wrong Side (WS) rows read left-to-right (→). Both the numbered chart edges and written row instructions follow this standard convention.',
  },
  {
    question: 'What kind of photo converts best to filet crochet?',
    answer:
      'High-contrast silhouettes, line art, floral motifs, animal outlines, and bold icons convert cleanest because filet crochet only has two states: solid blocks and open mesh. Adjust the Black / White cutoff slider or click Auto threshold, then clean up stray squares by hand.',
  },
  {
    question: 'How is filet crochet different from tapestry crochet?',
    answer:
      'Filet crochet uses a single yarn or cotton thread and creates pictures from open lace holes (chain spaces) and solid double-crochet blocks. Tapestry crochet carries two or more yarn colors inside solid single-crochet stitches. If you want multi-color yarn charts, use our dedicated Crochet Tapestry Pattern Maker instead.',
  },
  {
    question: 'Does Pixvael upload my photos or add watermarks to charts?',
    answer:
      'Never. Image thresholding, text lettering, square edits, PNG chart rendering, and TXT row exports run 100% locally inside your browser — completely free, no login, and zero watermarks.',
  },
  {
    question: 'What hook and thread size match the size estimate shown above?',
    answer:
      'The finished size and thread meter estimates assume standard #10 mercerized cotton crochet thread with a 1.75 mm steel hook (~0.65 cm per 3-dc square, ~0.85 cm per 4-dc square). If you work with DK or worsted yarn and a 4–5 mm hook, expect each square to measure roughly 1.5–2.2 cm wide.',
  },
];

export const metadata: Metadata = {
  title: {
    absolute: 'Free Filet Crochet Pattern Maker — Name, Text & Photo Charts',
  },
  description:
    'Create free filet crochet charts from a name, text, photo, or blank mesh grid. Includes 3-dc and 4-dc foundation chain calculator, live row tracker, and printable PNG/TXT export.',
  alternates: {
    canonical: pageUrl,
    languages: buildHreflangAlternates('/filet-crochet-pattern-maker'),
  },
  openGraph: {
    title: 'Free Filet Crochet Pattern Maker — Name, Text & Photo Charts',
    description:
      'Turn any name or photo into a filet crochet mesh chart with automatic 3-dc/4-dc foundation chain math, bottom-up RS/WS written rows, and printable PNG export.',
    url: pageUrl,
    images: [{ url: '/hero-portrait-v2.jpg', width: 1024, height: 559 }],
  },
  twitter: { card: 'summary_large_image', images: ['/hero-portrait-v2.jpg'] },
};

export default function FiletCrochetPatternMakerPage() {
  return (
    <StudioPage>
      <StudioHero
        title="Filet crochet pattern maker"
        description="Generate crisp filet crochet charts from any name, phrase, or photo — or draw open and solid meshes by hand. Automatic 3-dc / 4-dc foundation chain math, live row tracker, and watermark-free printable PNG export."
        facts={['name & photo to mesh', '3-dc & 4-dc chain math', 'free · no watermark']}
        breadcrumbs={[
          { name: 'Filet Crochet Pattern Maker', href: '/filet-crochet-pattern-maker' },
        ]}
        note="100% browser-local. Click or drag squares on the chart to refine your pattern before printing."
      />

      <FiletCrochetStudio />

      <StudioHowTo howTo={howTo} />

      <StudioProse title="3-dc vs 4-dc filet crochet mesh quick reference">
        <p>
          Every filet crochet piece is built from just two units: an{' '}
          <strong>open mesh (□)</strong> and a <strong>solid block (■)</strong>.
          Because adjacent squares share their outer double-crochet post, picking
          the right mesh system before you chain your foundation row keeps your
          letters and motifs square instead of stretched.
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-st-line bg-st-surface">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-st-line bg-st-sunken/70 text-xs uppercase tracking-wider text-st-ink-3">
                <th className="px-4 py-2.5">Mesh system</th>
                <th className="px-4 py-2.5">Open square (□)</th>
                <th className="px-4 py-2.5">Solid square (■)</th>
                <th className="px-4 py-2.5">Foundation chain</th>
                <th className="px-4 py-2.5">Best for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-st-line text-st-ink-2">
              <tr>
                <td className="px-4 py-2.5 font-semibold text-st-ink">3-dc Classic</td>
                <td className="px-4 py-2.5 font-mono text-xs">ch 1, skip 1, dc</td>
                <td className="px-4 py-2.5 font-mono text-xs">2 dc in next 2 sts</td>
                <td className="px-4 py-2.5 font-mono text-xs">2 × cols + 1</td>
                <td className="px-4 py-2.5">Name doilies, dense silhouettes, crisp text</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-st-ink">4-dc Airy Lace</td>
                <td className="px-4 py-2.5 font-mono text-xs">ch 2, skip 2, dc</td>
                <td className="px-4 py-2.5 font-mono text-xs">3 dc in next 3 sts</td>
                <td className="px-4 py-2.5 font-mono text-xs">3 × cols + 1</td>
                <td className="px-4 py-2.5">Curtains, table runners, airy summer tops</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          Need a multi-color single-crochet graph instead of single-color lace?
          Switch to our{' '}
          <Link href="/crochet-tapestry-pattern-maker">
            Crochet Tapestry Pattern Maker
          </Link>{' '}
          for multi-yarn color reduction, or explore our{' '}
          <Link href="/perler-bead-pattern-maker">Perler bead pattern maker</Link>{' '}
          and <Link href="/kandi-pattern-maker">Kandi pattern maker</Link>.
        </p>
      </StudioProse>

      <StudioInfoGrid
        items={[
          {
            label: 'lettering',
            title: 'Built-in filet name & letter generator',
            body: 'Spell family names, wall hangings, or baby blankets with a clean 5×7 crochet-ready alphabet, adjustable open margins, and one-click solid borders.',
          },
          {
            label: 'photo to mesh',
            title: 'Auto-Otsu silhouette thresholding',
            body: 'Upload any logo, outline, or photo and let Otsu thresholding separate dark solid blocks from open mesh automatically before fine-tuning by hand.',
          },
          {
            label: 'live tracking',
            title: 'Bottom-up RS/WS row highlighter',
            body: 'Step through Row 1 (RS ←) and Row 2 (WS →) directly on screen with a highlighted progress bar and exact double-crochet totals per row.',
          },
        ]}
      />

      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: 'Pixvael Filet Crochet Pattern Maker',
          description:
            'Free browser-based filet crochet chart maker supporting names, photos, blank mesh drawing, 3-dc/4-dc foundation chain math, and printable PNG/TXT export.',
          url: pageUrl,
          featureList: [
            'Name and text to filet crochet alphabet generator',
            'Photo and silhouette to binary filet mesh with Otsu threshold',
            '3-dc and 4-dc foundation chain and double-crochet calculator',
            'Click-and-drag interactive square editor with live row tracker',
            'Watermark-free printable PNG chart and bottom-up TXT row export',
          ],
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://pixvael.com' },
          { name: 'Filet Crochet Pattern Maker', url: pageUrl },
        ])}
      />

      <StudioFaq faqs={faqs} title="Filet crochet pattern maker FAQ" />
      <StudioRelatedTools currentPath="/filet-crochet-pattern-maker" />
    </StudioPage>
  );
}
