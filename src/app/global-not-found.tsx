import type { Metadata } from 'next';
import Link from 'next/link';
import { DocumentShell } from '@/components/layout/DocumentShell';
import { StudioPage } from '@/components/studio/StudioSections';

export const metadata: Metadata = {
  title: 'Page Not Found | Pixvael',
  description: 'The requested page could not be found on Pixvael.',
};

export default function GlobalNotFound() {
  return (
    <DocumentShell locale="en">
      <StudioPage>
        <section className="mx-auto max-w-xl rounded-2xl border border-st-line bg-st-surface p-8 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-st-accent-text">
            404
          </p>
          <h1 className="mt-2 text-3xl font-bold text-st-ink">Page not found</h1>
          <p className="mt-3 text-base leading-relaxed text-st-ink-2">
            That URL does not exist on Pixvael. Jump back to the pixel art converter or open the drawing canvas.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-xl bg-st-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover"
            >
              Image to Pixel Art
            </Link>
            <Link
              href="/pixel-art-editor"
              className="inline-flex min-h-11 items-center rounded-xl border border-st-line bg-st-sunken px-5 text-sm font-semibold text-st-ink transition-colors hover:border-st-accent"
            >
              Pixel Art Editor
            </Link>
          </div>
        </section>
      </StudioPage>
    </DocumentShell>
  );
}
