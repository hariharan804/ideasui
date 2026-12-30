import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { siteConfig } from '@/config/site';

import { HeroComponentPreview } from '@/components/landing/hero-component-preview';
import { HeroSection } from '@/components/landing/hero-section';
import { LandingFooter } from '@/components/landing/landing-footer';
import { LandingNavbar } from '@/components/landing/landing-navbar';
import { MarqueeStrip } from '@/components/landing/marquee-strip';
import { AboutSection } from '@/components/landing/about-section';
import { CtaSection } from '@/components/landing/cta-section';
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

      {/* ── 1. FULL-SCREEN EDITORIAL HERO ─────────────────────────────── */}
      <HeroSection />

      {/* ── 2. INTERACTIVE TEAM DEMO ──────────────────────────────────── */}
      <section
        className="bg-background pt-24 pb-12 max-lg:pt-18 max-lg:pb-10 max-sm:pt-14 max-sm:pb-8"
        id="theme-demo"
      >
        <div className="mx-auto max-w-[920px] px-6 max-sm:px-4">
          <div className="mb-12 text-center max-sm:mb-8">
            <h2
              className="font-bold tracking-[-0.035em] text-balance"
              style={{ fontSize: 'clamp(2rem, 1.35rem + 2.2vw, 3.25rem)', lineHeight: 1.06 }}
            >
              <span className="hero-ink">Try it. </span>
              <span className="text-content-tertiary">It&apos;s real.</span>
            </h2>
            <p className="text-content-secondary mx-auto mt-3 max-w-[46ch] text-base leading-relaxed text-pretty max-sm:text-sm">
              Invite a teammate or adjust colour, radius, and mode live.
            </p>
          </div>

          <HeroComponentPreview />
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
