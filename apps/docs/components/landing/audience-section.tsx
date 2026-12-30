'use client';

import type { ReactNode } from 'react';

import { useEffect, useRef, useState } from 'react';
import { domMax, LazyMotion, m, MotionConfig } from 'framer-motion';
import { ArrowRight, Check, Copy } from 'lucide-react';
import Link from 'next/link';
import { Chip, Tab, TabList, TabPanel, Tabs } from '@ideasui/react';
import { cn } from '@ideasui/utils';
import { COMPONENT_COUNT } from '@/components-registry';
import { ROUTES } from '@/config/routes';
import { HighlightedCode } from './highlighted-code';

const AUDIENCE_TABS = [
  { id: 'developers', label: 'Developers', render: () => <DevelopersPanel /> },
  { id: 'designers', label: 'Designers', render: () => <DesignersPanel /> },
  { id: 'organizations', label: 'Organizations', render: () => <OrganizationsPanel /> },
  { id: 'makers', label: 'Makers', render: () => <MakersPanel /> },
] as const;

const HEIGHT_EASE = [0.22, 1, 0.36, 1] as const;

function AnimatedTabBody({
  activeKey,
  children,
}: Readonly<{ activeKey: string; children: ReactNode }>) {
  const measureRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | 'auto'>('auto');

  useEffect(() => {
    const node = measureRef.current;

    if (!node || typeof ResizeObserver === 'undefined') {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const nextHeight = entries[0]?.contentRect.height;

      if (typeof nextHeight === 'number' && nextHeight > 0) {
        setHeight(Math.ceil(nextHeight));
      }
    });

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <m.div
      animate={{ height }}
      className="overflow-hidden"
      initial={false}
      transition={{ duration: 0.28, ease: HEIGHT_EASE }}
    >
      <div ref={measureRef}>
        <m.div
          key={activeKey}
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.2, ease: HEIGHT_EASE }}
        >
          {children}
        </m.div>
      </div>
    </m.div>
  );
}

const DEV_SNIPPET = `// pnpm add @ideasui/react @ideasui/theme
import { Button, Calendar, toast } from '@ideasui/react';

export function ReleaseSchedule() {
  return (
    <div className="flex flex-col gap-4">
      <Calendar aria-label="Release calendar" />
      <Button onPress={() => toast.success('Date confirmed')}>
        Confirm release date
      </Button>
    </div>
  );
}`;

const TOKEN_ROWS = [
  { name: 'Primary action', token: '--ideasui-color-primary', swatch: 'bg-primary' },
  { name: 'Main text', token: '--ideasui-color-content-primary', swatch: 'bg-content-primary' },
  { name: 'Soft panel', token: '--ideasui-color-surface-subtle', swatch: 'bg-surface-subtle' },
  { name: 'Borders', token: '--ideasui-color-border-base', swatch: 'bg-border-base' },
] as const;

const FRAMEWORKS = ['Next.js 16', 'React 19', 'Vite', 'React Router'] as const;

function DevelopersPanel() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(DEV_SNIPPET);
      setCopied(true);
      globalThis.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard write failure
    }
  }

  return (
    <div className="grid grid-cols-12 items-start gap-8 pt-6 max-lg:grid-cols-1 max-lg:gap-6">
      <div className="col-span-5 flex flex-col gap-4 max-lg:col-span-1">
        <h3 className="text-content-primary text-xl font-semibold tracking-tight">
          Typed, composable, and easy to override
        </h3>
        <p className="text-content-secondary text-sm leading-relaxed text-pretty">
          Use concise shorthand props when moving fast, or switch to compound sub-components with{' '}
          <code className="font-mono text-[13px]">classNames</code>,{' '}
          <code className="font-mono text-[13px]">slotProps</code>, and{' '}
          <code className="font-mono text-[13px]">forwardRef</code>.
        </p>

        <ul className="text-content-secondary flex flex-col gap-2 text-[13px]">
          {[
            'Strict TypeScript types included in every package',
            'Import @ideasui/react or individual @ideasui/<name> packages',
            'Works with Server Components and client interactivity',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="text-success mt-0.5 size-4 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 pt-1">
          {FRAMEWORKS.map((framework) => (
            <Chip
              key={framework}
              classNames={{ label: 'text-[13px] text-on-neutral-subtle' }}
              color="neutral"
              size="sm"
              variant="soft"
            >
              {framework}
            </Chip>
          ))}
        </div>

        <Link
          className="text-primary hover:text-primary/80 mt-1 inline-flex items-center gap-1 text-sm font-semibold transition-colors"
          href={ROUTES.docs.installation}
        >
          Read installation guide
          <ArrowRight className="size-4 shrink-0" />
        </Link>
      </div>

      <div className="bg-surface-subtle/70 border-border-base/60 col-span-7 overflow-hidden rounded-3xl border max-lg:col-span-1 max-sm:rounded-2xl">
        <div className="bg-surface-subtle border-border-base flex items-center justify-between border-b px-4 py-2.5">
          <span className="text-content-secondary font-mono text-[13px] font-medium">
            release-schedule.tsx
          </span>
          <button
            aria-label="Copy example code"
            className="text-content-secondary hover:text-content-primary hover:bg-surface inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-[13px] font-medium transition-colors"
            type="button"
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <Check className="text-success size-3.5" />
                <span className="text-success">Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <pre className="text-content-primary scrollbar-none overflow-x-auto p-5 font-mono text-[13px] leading-relaxed max-sm:overflow-x-visible max-sm:p-4 max-sm:break-words max-sm:whitespace-pre-wrap">
          <HighlightedCode code={DEV_SNIPPET} lang="tsx" />
        </pre>
      </div>
    </div>
  );
}

function DesignersPanel() {
  return (
    <div className="grid grid-cols-12 items-start gap-8 pt-6 max-lg:grid-cols-1 max-lg:gap-6">
      <div className="col-span-5 flex flex-col gap-4 max-lg:col-span-1">
        <h3 className="text-content-primary text-xl font-semibold tracking-tight">
          One set of OKLCH tokens drives every state
        </h3>
        <p className="text-content-secondary text-sm leading-relaxed text-pretty">
          Change a single CSS custom property for brand colour, ink, soft panels, or corner radius.
          Light and dark themes read the same semantic names, so components stay consistent without
          one-off overrides.
        </p>

        <ul className="text-content-secondary flex flex-col gap-2 text-[13px]">
          {[
            'Shared radius scale across inputs, buttons, modals, and tables',
            'Consistent surface hierarchy (background, surface, subtle panel)',
            'Automatic light and dark mapping from the same CSS variables',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="text-success mt-0.5 size-4 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Link
          className="text-primary hover:text-primary/80 mt-1 inline-flex items-center gap-1 text-sm font-semibold transition-colors"
          href={ROUTES.docs.tokens}
        >
          Browse design tokens
          <ArrowRight className="size-4 shrink-0" />
        </Link>
      </div>

      <div className="bg-surface-subtle/70 border-border-base/60 col-span-7 overflow-hidden rounded-3xl border max-lg:col-span-1 max-sm:rounded-2xl">
        <div className="bg-surface-subtle border-border-base border-b px-5 py-3">
          <span className="text-content-primary text-[13px] font-semibold">
            Semantic token mapping
          </span>
        </div>
        <ul className="divide-border-base divide-y">
          {TOKEN_ROWS.map((row) => (
            <li
              key={row.token}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    'border-border-strong size-7 shrink-0 rounded-lg border',
                    row.swatch,
                  )}
                />
                <span className="text-content-primary text-sm font-medium">{row.name}</span>
              </div>
              <code className="text-content-secondary bg-surface-subtle rounded-md px-2.5 py-1 font-mono text-[13px]">
                {row.token}
              </code>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function OrganizationsPanel() {
  return (
    <div className="grid grid-cols-12 items-start gap-8 pt-6 max-lg:grid-cols-1 max-lg:gap-6">
      <div className="col-span-6 flex flex-col gap-4 max-lg:col-span-1">
        <h3 className="text-content-primary text-xl font-semibold tracking-tight">
          Open source, built to scale with your team
        </h3>
        <p className="text-content-secondary text-sm leading-relaxed text-pretty">
          IdeasUI is free, MIT-licensed, and built without vendor lock-in. Share one consistent
          component library and semantic token layer across every product while keeping full control
          over your styling.
        </p>
        <Link
          className="text-primary hover:text-primary/80 mt-1 inline-flex items-center gap-1 text-sm font-semibold transition-colors"
          href={ROUTES.docs.changelog}
        >
          View release changelog
          <ArrowRight className="size-4 shrink-0" />
        </Link>
      </div>

      <div className="col-span-6 grid grid-cols-2 gap-4 max-sm:grid-cols-1">
        {[
          { label: 'License', value: 'MIT (commercial use allowed)' },
          { label: 'Components', value: `${COMPONENT_COUNT}+ documented & typed` },
          { label: 'Unit tests', value: '43 / 43 packages covered' },
          { label: 'Architecture', value: 'Tree-shakeable ESM & RTL ready' },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-surface-subtle/70 border-border-base/60 rounded-3xl border p-5 text-start max-sm:rounded-2xl"
          >
            <div className="text-content-secondary text-[13px]">{item.label}</div>
            <div className="text-content-primary mt-1 text-sm font-semibold">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MakersPanel() {
  return (
    <div className="grid grid-cols-12 items-start gap-8 pt-6 max-lg:grid-cols-1 max-lg:gap-6">
      <div className="col-span-6 flex flex-col gap-4 max-lg:col-span-1">
        <h3 className="text-content-primary text-xl font-semibold tracking-tight">
          Spend time on your product, not date math
        </h3>
        <p className="text-content-secondary text-sm leading-relaxed text-pretty">
          Start with the {COMPONENT_COUNT}+ ready-to-use components you normally end up rebuilding
          from scratch — tables, calendars, range pickers, modals, toasts, and file uploads — all
          using the same styling system.
        </p>
        <Link
          className="text-primary hover:text-primary/80 mt-1 inline-flex items-center gap-1 text-sm font-semibold transition-colors"
          href={ROUTES.docs.components}
        >
          Browse all {COMPONENT_COUNT} components
          <ArrowRight className="size-4 shrink-0" />
        </Link>
      </div>

      <div className="bg-surface-subtle/70 border-border-base/60 col-span-6 rounded-3xl border p-6 max-lg:col-span-1 max-sm:rounded-2xl">
        <ul className="text-content-secondary flex flex-col gap-3 text-sm">
          {[
            'Install one command and start importing components right away',
            'Drop in <Toaster /> once at the root for app-wide notifications',
            'Use standalone CSS recipes if a project does not use Tailwind',
            'Copy working examples directly from the docs showcase pages',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="text-success mt-0.5 size-4 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Audience tabs explaining IdeasUI clearly for developers, designers, organizations, and makers. */
export function AudienceSection() {
  const [selectedKey, setSelectedKey] = useState<string>('developers');

  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <section className="bg-background py-24 max-lg:py-18 max-sm:py-14" id="audiences">
          <div className="mx-auto max-w-7xl px-6 max-sm:px-4">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-8 max-md:flex-col max-md:items-start">
              <h2
                className="font-bold tracking-[-0.035em] text-balance"
                style={{ fontSize: 'clamp(2rem, 1.35rem + 2.2vw, 3.25rem)', lineHeight: 1.06 }}
              >
                <span className="hero-ink block">Built for</span>
                <span className="text-content-tertiary block">how teams ship.</span>
              </h2>
              <p className="text-content-secondary max-w-[38ch] text-[15px] leading-relaxed text-pretty max-sm:text-sm">
                Pick your perspective to see how IdeasUI helps you design, build, and ship faster.
              </p>
            </div>

            <Tabs
              classNames={{
                list: 'scrollbar-none max-sm:w-full max-sm:flex-wrap max-sm:gap-y-1',
                tab: 'text-sm min-h-10 shrink-0 whitespace-nowrap max-sm:px-2.5 max-sm:text-[13px]',
              }}
              color="primary"
              selectedKey={selectedKey}
              size="md"
              variant="underline"
              onSelectionChange={(key) => setSelectedKey(String(key))}
            >
              <TabList aria-label="IdeasUI by role">
                {AUDIENCE_TABS.map((item) => (
                  <Tab key={item.id} id={item.id}>
                    {item.label}
                  </Tab>
                ))}
              </TabList>

              <AnimatedTabBody activeKey={String(selectedKey)}>
                {AUDIENCE_TABS.map((item) => (
                  <TabPanel key={item.id} id={item.id}>
                    {item.render()}
                  </TabPanel>
                ))}
              </AnimatedTabBody>
            </Tabs>
          </div>
        </section>
      </MotionConfig>
    </LazyMotion>
  );
}
