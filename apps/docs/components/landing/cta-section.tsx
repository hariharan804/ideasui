'use client';

import { ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { COMPONENT_COUNT } from '@/components-registry';
import { ROUTES } from '@/config/routes';

/** Clean, grounded final call to action without gradient bars or sparkle pills. */
export function CtaSection() {
  return (
    <section className="py-20 max-lg:py-16 max-sm:py-12">
      <div className="mx-auto max-w-7xl px-6 max-sm:px-4">
        <div className="bg-surface-subtle border-border-base flex items-center justify-between gap-8 rounded-3xl border p-12 max-lg:flex-col max-lg:items-start max-lg:p-8 max-sm:rounded-2xl max-sm:p-6">
          <div className="max-w-xl">
            <h2
              className="text-content-primary font-bold tracking-[-0.025em] text-balance"
              style={{ fontSize: 'clamp(1.75rem, 1.35rem + 1.4vw, 2.4rem)', lineHeight: 1.12 }}
            >
              Start building with IdeasUI
            </h2>
            <p className="text-content-secondary mt-3 text-base leading-relaxed text-pretty max-sm:text-sm">
              Install <code className="font-mono text-[13px]">@ideasui/react</code> and{' '}
              <code className="font-mono text-[13px]">@ideasui/theme</code>, or explore any of the{' '}
              {COMPONENT_COUNT} documented components individually.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 max-sm:w-full max-sm:flex-col max-sm:items-stretch">
            <Link
              className="bg-primary text-on-primary hover:bg-primary/90 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold transition-colors"
              href={ROUTES.docs.start}
            >
              Get started
              <ArrowRight className="size-4 shrink-0" />
            </Link>

            <a
              aria-label="Explore IdeasUI packages on npm"
              className="bg-background border-border-base text-content-primary hover:bg-surface inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-6 py-2.5 text-sm font-semibold transition-colors"
              href="https://www.npmjs.com/search?q=ideasui"
              rel="noopener noreferrer"
              target="_blank"
            >
              Packages on npm
              <ExternalLink className="size-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
