import { ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { COMPONENT_COUNT } from '@/components-registry';
import { ROUTES } from '@/config/routes';

/** Clean, grounded final call to action without gradient bars or sparkle pills. */
export function CtaSection() {
  return (
    <section className="bg-background pt-4 pb-24 max-lg:pb-18 max-sm:pb-14">
      <div className="mx-auto max-w-7xl px-6 max-sm:px-4">
        <div className="bg-surface-subtle border-border-base/60 flex items-center justify-between gap-8 rounded-3xl border p-14 max-lg:flex-col max-lg:items-start max-lg:p-10 max-sm:rounded-2xl max-sm:p-7">
          <div className="max-w-xl">
            <h2
              className="font-bold tracking-[-0.035em] text-balance"
              style={{ fontSize: 'clamp(2rem, 1.35rem + 2.2vw, 3rem)', lineHeight: 1.06 }}
            >
              <span className="hero-ink block">Start building</span>
              <span className="text-content-tertiary block">with IdeasUI.</span>
            </h2>
            <p className="text-content-secondary mt-4 text-[15px] leading-relaxed text-pretty max-sm:text-sm">
              Install <code className="font-mono text-[13px]">@ideasui/react</code> and{' '}
              <code className="font-mono text-[13px]">@ideasui/theme</code>, or explore any of the{' '}
              {COMPONENT_COUNT} documented components individually.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 max-sm:w-full max-sm:flex-col max-sm:items-stretch">
            <Link
              className="bg-primary text-on-primary hover:bg-primary/90 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition-colors"
              href={ROUTES.docs.start}
            >
              Get started
              <ArrowRight className="size-4 shrink-0" />
            </Link>

            <a
              aria-label="Explore IdeasUI packages on npm"
              className="bg-background border-border-base/80 text-content-primary hover:border-border-strong inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-7 text-sm font-semibold transition-colors"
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
