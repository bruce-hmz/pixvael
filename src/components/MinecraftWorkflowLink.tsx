'use client';

import Link from 'next/link';
import { PIXVAEL_EVENTS, trackEvent } from '@/lib/analytics';

type Props = {
  href: string;
  step: string;
  title: string;
  body: string;
  fromStep: string;
  toStep: string;
  active: boolean;
};

export function MinecraftWorkflowLink({
  href,
  step,
  title,
  body,
  fromStep,
  toStep,
  active,
}: Props) {
  return (
    <Link
      href={href}
      aria-current={active ? 'step' : undefined}
      onClick={() => {
        if (active) return;
        trackEvent(PIXVAEL_EVENTS.modeSwitched, {
          from_step: fromStep,
          to_step: toStep,
          switch_location: 'landing_workflow',
        });
      }}
      className={`group grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-xl border p-3 transition-colors ${
        active
          ? 'border-amber-500 bg-amber-50'
          : 'border-st-line bg-st-sunken hover:border-st-accent hover:bg-st-accent-tint'
      }`}
    >
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-amber-700">
        {step}
      </span>
      <span className="font-mono text-sm text-st-ink">
        {title}
        {active ? ' · current' : ''}
      </span>
      <span className="col-start-2 text-xs leading-5 text-st-ink-2 transition-colors group-hover:text-st-ink">
        {body}
      </span>
    </Link>
  );
}
