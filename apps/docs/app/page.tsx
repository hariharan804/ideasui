import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { siteConfig } from '@/config/site';
import { ROUTES } from '@/config/routes';

import { HeroComponentPreview } from '@/components/landing/hero-component-preview';
import { InstallSnippet } from '@/components/landing/install-snippet';
import { LandingFooter } from '@/components/landing/landing-footer';
import { LandingNavbar } from '@/components/landing/landing-navbar';
import { MarqueeStrip } from '@/components/landing/marquee-strip';
import { AboutSection } from '@/components/landing/about-section';
import { CtaSection } from '@/components/landing/cta-section';
import { FaqJsonLd, WebsiteJsonLd } from '@/components/seo';
import { COMPONENT_COUNT } from '@/components-registry';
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

const ComponentGallery = dynamic(
  () =>
    import('@/components/landing/component-gallery').then((mod) => ({
      default: mod.ComponentGallery,
    })),
  { ssr: true },
);
const AudienceSection = dynamic(
  () =>
    import('@/components/landing/audience-section').then((mod) => ({
      default: mod.AudienceSection,
    })),
  { ssr: true },
);
const QuickstartSection = dynamic(
  () =>
    import('@/components/landing/quickstart-section').then((mod) => ({
      default: mod.QuickstartSection,
    })),
  { ssr: true },
);

/* ─── Main Landing Page ──────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <main className="landing-scope bg-background text-content-primary flex min-h-screen flex-col overflow-x-hidden antialiased">
      <WebsiteJsonLd />
      <FaqJsonLd items={HOME_FAQ_ITEMS} />
      <LandingNavbar />

      {/* ── 1 & 2. TWO-COLUMN HERO & LIVE TEAM SETTINGS THEME DEMO ────── */}
      <section className="hero-section pt-28 pb-16 max-lg:pt-24 max-lg:pb-12 max-sm:pt-22 max-sm:pb-10">
        <div className="mx-auto max-w-7xl px-6 max-sm:px-4">
          <div className="grid grid-cols-12 items-start gap-12 max-xl:gap-8 max-lg:grid-cols-1 max-lg:gap-10">
            {/* Left column: copy, CTAs, install command */}
            <div className="col-span-5 flex flex-col items-start pt-4 text-start max-lg:col-span-1 max-lg:pt-0">
              <h1
                className="font-bold tracking-[-0.03em] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 1.6rem + 2.2vw, 3.5rem)', lineHeight: 1.06 }}
              >
                <span className="text-content-primary block">React components</span>
                <span className="text-content-muted block">everyone can use.</span>
              </h1>

              <p className="text-content-secondary mt-5 max-w-[44ch] text-base leading-relaxed text-pretty">
                {COMPONENT_COUNT}+ open-source components built with React Aria, TypeScript, and
                Tailwind CSS v4. Install the full set or just what your screen needs.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 max-sm:w-full max-sm:flex-col max-sm:items-stretch">
                <Link
                  className="bg-primary text-on-primary hover:bg-primary/90 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors"
                  href={ROUTES.docs.start}
                >
                  Get started
                  <ArrowRight className="size-4 shrink-0" />
                </Link>

                <Link
                  className="border-border-base bg-surface text-content-primary hover:bg-surface-subtle inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors"
                  href={ROUTES.docs.components}
                >
                  Browse components
                </Link>
              </div>

              <div className="mt-8 w-full max-w-[440px] max-lg:max-w-lg">
                <InstallSnippet />
              </div>
            </div>

            {/* Right column: realistic Team Settings screen + live theme controls underneath */}
            <div className="col-span-7 min-w-0 max-lg:col-span-1">
              <HeroComponentPreview />
            </div>
          </div>
        </div>
      </section>

      {/* ── CAPABILITY STRIP ──────────────────────────────────────────── */}
      <MarqueeStrip />

      {/* ── 3. SEARCHABLE LIVE GALLERY ────────────────────────────────── */}
      <ComponentGallery />

      {/* ── 4. AUDIENCE TABS ──────────────────────────────────────────── */}
      <AudienceSection />

      {/* ── 5. THREE-STEP QUICKSTART ──────────────────────────────────── */}
      <QuickstartSection />

      {/* ── 6. ABOUT IDEAS2LOGIC ──────────────────────────────────────── */}
      <AboutSection />

      {/* ── 7. FINAL CALL TO ACTION & FOOTER ──────────────────────────── */}
      <CtaSection />
      <LandingFooter />
    </main>
  );
}
