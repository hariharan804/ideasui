import { ExternalLink } from 'lucide-react';
import { siteConfig } from '@/config/site';

/** Clean open-source section inviting developers to explore and contribute. */
export function AboutSection() {
  return (
    <section className="bg-background py-24 max-lg:py-18 max-sm:py-14" id="about">
      <div className="mx-auto grid max-w-7xl grid-cols-12 items-start gap-10 px-6 max-lg:grid-cols-1 max-lg:gap-8 max-sm:px-4">
        <div className="col-span-5 max-lg:col-span-1">
          <h2
            className="font-bold tracking-[-0.035em] text-balance"
            style={{ fontSize: 'clamp(2rem, 1.35rem + 2.2vw, 3.25rem)', lineHeight: 1.06 }}
          >
            <span className="hero-ink block">Open source</span>
            <span className="text-content-tertiary block">at its core.</span>
          </h2>
          <p className="text-content-secondary mt-4 max-w-[38ch] text-[15px] leading-relaxed text-pretty max-sm:text-sm">
            Free to use, customize, and ship in personal or commercial apps under the MIT license.
          </p>
        </div>

        <div className="col-span-7 grid grid-cols-2 gap-5 max-lg:col-span-1 max-sm:grid-cols-1">
          <div className="bg-surface-subtle/70 border-border-base/60 rounded-3xl border p-6 max-sm:rounded-2xl max-sm:p-5">
            <h3 className="text-content-primary text-base font-semibold">Explore the code</h3>
            <p className="text-content-secondary mt-2 text-[13px] leading-relaxed">
              Browse modular TypeScript packages, theme recipes, and interactive demos right in the
              repository.
            </p>
            <a
              className="text-primary hover:text-primary/80 mt-4 inline-flex items-center gap-1 text-[13px] font-semibold"
              href={siteConfig.links.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              View on GitHub
              <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
            </a>
          </div>

          <div className="bg-surface-subtle/70 border-border-base/60 rounded-3xl border p-6 max-sm:rounded-2xl max-sm:p-5">
            <h3 className="text-content-primary text-base font-semibold">Shape what ships next</h3>
            <p className="text-content-secondary mt-2 text-[13px] leading-relaxed">
              Request components, share feedback, or open a pull request to help IdeasUI grow with
              your team.
            </p>
            <a
              className="text-primary hover:text-primary/80 mt-4 inline-flex items-center gap-1 text-[13px] font-semibold"
              href={`${siteConfig.links.github}/blob/main/CONTRIBUTING.md`}
              rel="noopener noreferrer"
              target="_blank"
            >
              Contribution guide
              <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
