import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { siteConfig } from '@/config/site';
import { ROUTES } from '@/config/routes';

import {
  InstallSnippet,
  HeroComponentPreview,
  LandingFooter,
  LandingNavbar,
} from '@/components/landing';
import { FaqJsonLd, WebsiteJsonLd } from '@/components/seo';
import { HOME_FAQ_ITEMS } from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} — Accessible React & Tailwind CSS v4 Component Library`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: `${siteConfig.name} — Accessible React & Tailwind CSS v4 Component Library`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Accessible React & Tailwind CSS v4 Component Library`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: siteConfig.twitterHandle,
    creator: siteConfig.twitterHandle,
    title: `${siteConfig.name} — Accessible React & Tailwind CSS v4 Component Library`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

const MarqueeStrip = dynamic(() => import('@/components/landing').then((mod) => mod.MarqueeStrip), {
  ssr: true,
});
const ComponentGallery = dynamic(
  () => import('@/components/landing').then((mod) => mod.ComponentGallery),
  { ssr: true },
);
const FeaturesSection = dynamic(
  () => import('@/components/landing').then((mod) => mod.FeaturesSection),
  { ssr: true },
);
const CtaSection = dynamic(() => import('@/components/landing').then((mod) => mod.CtaSection), {
  ssr: true,
});

const HERO_FACTS = ['45 components', 'React Aria', 'OKLCH tokens', 'RTL', 'MIT'] as const;

/* ─── Main Landing Page ──────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <main className="bg-background text-content-primary flex min-h-screen flex-col overflow-x-hidden antialiased">
      <WebsiteJsonLd />
      <FaqJsonLd items={HOME_FAQ_ITEMS} />
      <LandingNavbar />

      {/* ── 1. HERO ───────────────────────────────────────────────────── */}
      <section className="hero-section relative isolate pt-28 pb-16 max-lg:pt-24 max-lg:pb-12 max-sm:pt-22 max-sm:pb-10">
        {/* Crisp architectural dot-grid backdrop fading seamlessly at edges */}
        <div
          aria-hidden="true"
          className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] [mask-image:radial-gradient(ellipse_78%_70%_at_50%_18%,black_30%,transparent_100%)] opacity-85"
        />

        <div className="mx-auto max-w-6xl px-6 max-sm:px-4">
          {/* Editorial 2-column intro */}
          <div className="grid grid-cols-12 items-end gap-10 max-lg:grid-cols-1 max-lg:items-start max-lg:gap-8">
            <div className="col-span-7 text-start max-lg:col-span-1">
              <Link
                className="bg-background ring-border-base/90 hover:ring-border-strong text-content-secondary hover:text-content-primary group inline-flex max-w-full items-center gap-2 rounded-full py-1 pr-3.5 pl-1.5 text-xs font-medium shadow-2xs ring-1 transition-all"
                href={ROUTES.docs.changelog}
              >
                <span className="bg-primary text-on-primary shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold">
                  v0.0.2
                </span>
                <span className="truncate">Calendar, RangeCalendar &amp; TimeClock shipped</span>
                <ArrowRight className="size-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>

              <h1
                className="mt-6 max-w-[18ch] font-bold tracking-[-0.04em] text-balance max-lg:max-w-[22ch]"
                style={{ fontSize: 'clamp(2.25rem, 1.4rem + 2.6vw, 3.65rem)', lineHeight: 1.04 }}
              >
                <span className="text-content-primary block">Accessible React UI</span>
                <span className="text-content-muted block">built for real apps.</span>
              </h1>

              <p className="text-content-secondary mt-5 max-w-[50ch] text-base leading-relaxed text-pretty max-sm:text-sm">
                45 composable components built on React Aria and Tailwind CSS v4. Semantic OKLCH
                tokens, keyboard navigation, and RTL support — install the bundle or a single
                package.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 max-sm:mt-6 max-sm:flex-col max-sm:items-stretch">
                <Link
                  className="bg-primary text-on-primary hover:bg-primary/90 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold shadow-sm transition-all duration-150 hover:-translate-y-px hover:shadow-md"
                  href={ROUTES.docs.start}
                >
                  Get started
                  <ArrowRight className="size-4 shrink-0" />
                </Link>

                <Link
                  className="bg-background ring-border-base text-content-primary hover:bg-surface-subtle hover:ring-border-strong inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold shadow-2xs ring-1 transition-all"
                  href={ROUTES.docs.components}
                >
                  Browse components
                </Link>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-3.5 max-lg:col-span-1 max-lg:max-w-xl">
              <InstallSnippet />
              <ul
                aria-label="Key characteristics"
                className="text-content-tertiary flex flex-wrap items-center gap-x-3.5 gap-y-1.5 px-1 text-xs font-medium"
              >
                {HERO_FACTS.map((fact) => (
                  <li key={fact} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span aria-hidden="true" className="bg-primary/60 size-1 rounded-full" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Elevated product stage workbench */}
          <HeroComponentPreview />
        </div>
      </section>

      {/* ── 2. COMPONENT INDEX STRIP ──────────────────────────────────── */}
      <MarqueeStrip />

      {/* ── 3. STUDIO DRAFTING-MAT COMPONENT GALLERY ──────────────────── */}
      <ComponentGallery />

      {/* ── 4. ENGINEERING, TOKENS & BUNDLE ───────────────────────────── */}
      <FeaturesSection />

      {/* ── 5. HIGH-CONTRAST CLOSING CTA ──────────────────────────────── */}
      <CtaSection />

      {/* ── 6. FOOTER ─────────────────────────────────────────────────── */}
      <LandingFooter />
    </main>
  );
}
