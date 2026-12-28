'use client';

import { ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/config/routes';

/** Soft brand-tinted closing call to action harmonizing with both light and dark modes. */
export function CtaSection() {
  return (
    <section className="py-20 max-lg:py-14 max-sm:py-10">
      <div className="mx-auto max-w-6xl px-6 max-sm:px-4">
        <div className="bg-primary-subtle/75 ring-primary/15 relative isolate overflow-hidden rounded-3xl p-12 ring-1 max-lg:p-9 max-sm:rounded-2xl max-sm:p-6">
          {/* Subtle architectural dot texture masked toward edges */}
          <div
            aria-hidden="true"
            className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_80%_at_80%_30%,black_25%,transparent_90%)] opacity-60"
          />

          <div className="flex items-center justify-between gap-10 max-lg:flex-col max-lg:items-start max-lg:gap-7">
            <div className="flex max-w-xl flex-col gap-3">
              <span className="text-primary font-mono text-xs font-semibold tracking-wide uppercase">
                Get started in seconds
              </span>
              <h2
                className="text-content-primary font-bold tracking-[-0.03em] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 1.35rem + 1.4vw, 2.5rem)', lineHeight: 1.1 }}
              >
                Ready to try IdeasUI in your app?
              </h2>
              <p className="text-content-secondary text-sm leading-relaxed text-pretty sm:text-base">
                Install the full <code className="font-mono text-xs">@ideasui/react</code> bundle or
                pull in a single package like{' '}
                <code className="font-mono text-xs">@ideasui/calendar</code>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 max-sm:w-full max-sm:flex-col max-sm:items-stretch">
              <Link
                className="bg-primary text-on-primary hover:bg-primary/90 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold shadow-sm transition-all duration-150 hover:-translate-y-px hover:shadow-md"
                href={ROUTES.docs.start}
              >
                Read the docs
                <ArrowRight className="size-4 shrink-0" />
              </Link>

              <a
                aria-label="Explore IdeasUI packages on npm"
                className="bg-background text-content-primary ring-border-base/90 hover:bg-surface-subtle hover:ring-border-strong inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold shadow-2xs ring-1 transition-colors"
                href="https://www.npmjs.com/search?q=ideasui"
                rel="noopener noreferrer"
                target="_blank"
              >
                Explore on npm
                <ExternalLink className="size-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
