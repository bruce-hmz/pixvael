import Link from 'next/link';
import type { ReactNode } from 'react';
import { JsonLd } from '@/components/JsonLd';
import { StudioPage } from '@/components/studio/StudioSections';
import { buildBreadcrumbSchema } from '@/lib/structured-data';

// 教程页共享外壳(Studio 风格):面包屑导航、文首高亮 CTA、文末强 CTA、BreadcrumbList schema。
// 正文 sections 由各教程页传入 children,保持手写内容与结构化数据同源。
export function TutorialShell({
  eyebrow,
  title,
  description,
  readingTime,
  updated,
  pageUrl,
  ctaHref,
  ctaLabel,
  ctaNote,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  readingTime: string;
  updated: string;
  pageUrl: string;
  ctaHref: string;
  ctaLabel: string;
  ctaNote: string;
  children: ReactNode;
}) {
  return (
    <StudioPage>
      <article className="mx-auto max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-sm text-st-ink-3"
        >
          <Link href="/" className="hover:text-st-ink">
            Pixvael
          </Link>
          <span aria-hidden>/</span>
          <Link href="/tutorials" className="hover:text-st-ink">
            Tutorials
          </Link>
          <span aria-hidden>/</span>
          <span className="text-st-ink">{title}</span>
        </nav>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-[2rem] font-bold leading-[1.08] tracking-[-0.025em] text-st-ink sm:text-[2.75rem]">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-st-ink-2 sm:text-lg">
            {description}
          </p>
          <p className="mt-3 font-mono text-xs text-st-ink-3">
            {readingTime} · updated {updated} · Pixvael
          </p>
        </header>

        <div className="mt-8 rounded-2xl border border-st-accent/40 bg-st-accent-tint/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-accent-text">
            try it while you read
          </p>
          <p className="mt-2 text-sm leading-6 text-st-ink-2">
            {ctaNote}
          </p>
          <Link
            href={ctaHref}
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover"
          >
            {ctaLabel}
          </Link>
        </div>

        <div className="mt-4">{children}</div>

        <div className="mt-12 rounded-2xl border border-st-line bg-st-surface p-6 text-center">
          <h2 className="text-2xl font-bold text-st-ink">
            Ready to build it?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-st-ink-2">
            {ctaNote}
          </p>
          <Link
            href={ctaHref}
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover"
          >
            {ctaLabel}
          </Link>
        </div>
      </article>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Pixvael', url: 'https://pixvael.com' },
          { name: 'Tutorials', url: 'https://pixvael.com/tutorials' },
          { name: title, url: pageUrl },
        ])}
      />
    </StudioPage>
  );
}

// 教程正文小节:h2 + 段落,统一样式,保证服务端渲染的标题层级。
export function TutorialSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="text-[1.5rem] font-bold leading-tight tracking-[-0.015em] text-st-ink">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-[1.7] text-st-ink-2">
        {children}
      </div>
    </section>
  );
}

export function TutorialLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="text-st-accent-text underline underline-offset-2 hover:text-st-ink"
    >
      {children}
    </Link>
  );
}
