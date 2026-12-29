import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { ROUTES } from '@/config/routes';
import { siteConfig } from '@/config/site';

/** Short, honest About note from Ideas2Logic covering beta status and contributing. */
export function AboutSection() {
  return (
    <section
      className="border-border-base bg-surface-subtle/40 border-y py-20 max-lg:py-16 max-sm:py-12"
      id="about"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-12 items-start gap-10 px-6 max-lg:grid-cols-1 max-lg:gap-8 max-sm:px-4">
        <div className="col-span-5 max-lg:col-span-1">
          <h2
            className="text-content-primary font-bold tracking-[-0.025em] text-balance"
            style={{ fontSize: 'clamp(1.75rem, 1.35rem + 1.4vw, 2.3rem)', lineHeight: 1.12 }}
          >
            Built by Ideas2Logic
          </h2>
          <p className="text-content-secondary mt-3 text-base leading-relaxed text-pretty max-sm:text-sm">
            An open-source component library maintained in public while we refine APIs, docs, and
            accessibility coverage.
          </p>
        </div>

        <div className="col-span-7 grid grid-cols-2 gap-5 max-lg:col-span-1 max-sm:grid-cols-1">
          <div className="bg-surface border-border-base rounded-2xl border p-5">
            <h3 className="text-content-primary text-base font-semibold">Beta status</h3>
            <p className="text-content-secondary mt-2 text-[13px] leading-relaxed">
              Packages are currently published in early beta. If you use IdeasUI in an active app,
              pin exact versions and check the changelog before upgrading.
            </p>
            <Link
              className="text-primary hover:text-primary/80 mt-3 inline-flex items-center gap-1 text-[13px] font-semibold"
              href={ROUTES.docs.changelog}
            >
              Read changelog
              <ArrowRight className="size-3.5 shrink-0" />
            </Link>
          </div>

          <div className="bg-surface border-border-base rounded-2xl border p-5">
            <h3 className="text-content-primary text-base font-semibold">How to contribute</h3>
            <p className="text-content-secondary mt-2 text-[13px] leading-relaxed">
              Bug reports, axe test additions, docs fixes, and PRs are welcome. Setup instructions
              live in <code className="font-mono text-[13px]">CONTRIBUTING.md</code>.
            </p>
            <a
              className="text-primary hover:text-primary/80 mt-3 inline-flex items-center gap-1 text-[13px] font-semibold"
              href={`${siteConfig.links.github}/blob/main/CONTRIBUTING.md`}
              rel="noopener noreferrer"
              target="_blank"
            >
              Contribution guide
              <ExternalLink className="size-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
