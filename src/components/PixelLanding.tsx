import type { ReactNode } from 'react';
import Link from 'next/link';
import { MinecraftWorkflowLink } from '@/components/MinecraftWorkflowLink';
import { PixelConverter } from '@/components/PixelConverter';
import { PixelStudio } from '@/components/studio/PixelStudio';
import {
  StudioFaq,
  StudioHero,
  StudioHowTo,
  StudioPage,
  StudioRelatedTools,
} from '@/components/studio/StudioSections';
import type { Locale } from '@/lib/i18n';
import type { HowTo } from '@/lib/structured-data';

export type FaqItem = {
  question: string;
  answer: string;
};

export type InfoCard = {
  label: string;
  title: string;
  body: string;
};

type PixelLandingProps = {
  eyebrow?: string;
  title: string;
  description: string;
  // 上级链(不含 Home):如 Minecraft 族子页传 [{ name: 'Minecraft Pixel Art', href: '/minecraft-pixel-art' }]
  breadcrumbs?: { name: string; href: string }[];
  defaultPixelSize?: number;
  defaultPaletteId?: string;
  mode?: 'pixel' | 'minecraft';
  minecraftTool?: 'planner' | 'maker' | 'converter' | 'generator' | 'map-art';
  minecraftStep?: 'convert' | 'compare' | 'edit' | 'build' | 'generate';
  defaultMinecraftGridWidth?: number; // ?width= 带参跳转的初始网格宽度
  facts?: string[];
  children?: ReactNode;
  faqs?: FaqItem[];
  howTo?: HowTo;
  currentPath?: string;
  locale?: Locale;
};

export function PixelLanding({
  title,
  description,
  breadcrumbs,
  defaultPixelSize = 12,
  defaultPaletteId = 'full',
  mode = 'pixel',
  minecraftTool = 'planner',
  minecraftStep =
    minecraftTool === 'maker'
      ? 'edit'
      : minecraftTool === 'converter'
        ? 'compare'
        : minecraftTool === 'generator'
          ? 'generate'
          : minecraftTool === 'map-art'
            ? 'generate'
            : 'build',
  defaultMinecraftGridWidth,
  facts = ['local canvas', 'PNG export', 'no signup'],
  children,
  faqs,
  howTo,
  currentPath,
  locale = 'en',
}: PixelLandingProps) {
  const note =
    mode === 'minecraft'
      ? 'Images stay on this device; analytics record tool actions, never image contents or file names. Independent; not affiliated with Mojang or Microsoft.'
      : 'Images stay on this device; analytics record tool actions, never image contents or file names.';

  return (
    <StudioPage>
      <StudioHero
        title={title}
        description={description}
        facts={facts}
        breadcrumbs={breadcrumbs}
        note={note}
        locale={locale}
      />

      {mode === 'minecraft' ? (
        <>
          <section className="mb-6 rounded-2xl border border-st-line bg-st-surface p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
                  workflow
                </p>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-st-ink-2">
                  Generate, edit blocks, and export native build files on one
                  page — then jump to the sectioned build planner for large
                  survival murals, or switch to Java Map Art for a flat 128 × 128
                  map canvas.
                </p>
              </div>
              <label
                htmlFor="pixvael-image-input"
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover"
              >
                Choose a build image
              </label>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Link
                href="/minecraft-pixel-art-generator"
                aria-current={
                  minecraftStep === 'generate' && minecraftTool === 'generator'
                    ? 'step'
                    : undefined
                }
                className={`block rounded-xl border p-3 transition-colors ${
                  minecraftStep === 'generate' && minecraftTool === 'generator'
                    ? 'border-st-accent bg-st-accent-tint'
                    : 'border-st-line bg-st-sunken hover:border-st-accent'
                }`}
              >
                <span className="block font-mono text-xs uppercase text-st-accent-text">
                  start here
                </span>
                <span className="mt-1 block text-sm font-semibold text-st-ink">
                  Minecraft pixel art generator →
                </span>
                <span className="mt-1 block text-xs leading-5 text-st-ink-2">
                  Convert, edit blocks cell by cell, and export .litematic,
                  .mcstructure, or .schematic on one page.
                </span>
              </Link>
              {[
                {
                  href: '/minecraft-pixel-art',
                  step: 'PLAN',
                  title: 'Build planner',
                  body: 'Split large builds into 8×8 or 16×16 zones and track progress.',
                },
                {
                  href: '/minecraft-map-art-generator',
                  step: 'MAP',
                  title: 'Java Map Art',
                  body: '1 × 1 map canvas with a flat 128 × 128 native export.',
                },
                {
                  href: '/minecraft-banner-letters',
                  step: 'SIGN',
                  title: 'Banner Letters',
                  body: 'Spell A–Z & 0–9 signs with Survival Loom steps and /give.',
                },
              ].map((step) => (
                <MinecraftWorkflowLink
                  key={step.href}
                  href={step.href}
                  step={step.step}
                  title={step.title}
                  body={step.body}
                  fromStep={minecraftStep}
                  toStep={
                    step.href === '/minecraft-map-art-generator'
                      ? 'generate'
                      : 'build'
                  }
                  active={
                    (minecraftTool === 'map-art' &&
                      step.href === '/minecraft-map-art-generator') ||
                    (minecraftStep === 'build' &&
                      step.href === '/minecraft-pixel-art')
                  }
                />
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-st-ink-3">
              Your source image carries across these tools in this browser tab.
            </p>
          </section>

          <PixelConverter
            defaultPixelSize={defaultPixelSize}
            defaultPaletteId={defaultPaletteId}
            mode={mode}
            minecraftTool={minecraftTool}
            defaultMinecraftGridWidth={defaultMinecraftGridWidth}
          />
        </>
      ) : (
        <PixelStudio
          defaultPixelSize={defaultPixelSize}
          defaultPaletteId={defaultPaletteId}
          locale={locale}
        />
      )}

      {howTo && <StudioHowTo howTo={howTo} />}
      {children}
      {faqs && <StudioFaq faqs={faqs} locale={locale} />}
      {mode === 'pixel' && <StudioRelatedTools currentPath={currentPath} locale={locale} />}
    </StudioPage>
  );
}
