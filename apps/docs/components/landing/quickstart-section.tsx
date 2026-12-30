'use client';

import { useState } from 'react';
import { domMax, LazyMotion, m, MotionConfig } from 'framer-motion';
import { ArrowRight, Check, Copy } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@ideasui/utils';
import { ROUTES } from '@/config/routes';
import { HighlightedCode } from './highlighted-code';

type InstallMode = 'bundle' | 'individual';
type PackageManager = 'pnpm' | 'npm' | 'yarn' | 'bun';

const PACKAGE_MANAGERS: readonly PackageManager[] = ['pnpm', 'npm', 'yarn', 'bun'];

const INSTALL_PREFIX: Record<PackageManager, string> = {
  pnpm: 'pnpm add',
  npm: 'npm install',
  yarn: 'yarn add',
  bun: 'bun add',
};

interface QuickstartStep {
  readonly number: string;
  readonly title: string;
  readonly meta: string;
  readonly lang: 'bash' | 'css' | 'tsx';
  readonly code: string;
  readonly copyLabel: string;
}

const PILL_SPRING = { type: 'spring' as const, stiffness: 480, damping: 36, mass: 0.7 };

const CSS_SNIPPET = `@import 'tailwindcss';
@import '@ideasui/theme';`;

const MODE_OPTIONS: readonly { readonly id: InstallMode; readonly label: string }[] = [
  { id: 'bundle', label: 'Full bundle' },
  { id: 'individual', label: 'Individual packages' },
];

function getSteps(mode: InstallMode, pkg: PackageManager): readonly QuickstartStep[] {
  const isBundle = mode === 'bundle';
  const packages = isBundle
    ? '@ideasui/react @ideasui/theme'
    : '@ideasui/button @ideasui/calendar @ideasui/theme';

  return [
    {
      number: '01',
      title: 'Install packages',
      meta: 'Terminal',
      lang: 'bash',
      code: `${INSTALL_PREFIX[pkg]} ${packages}`,
      copyLabel: 'Copy install command',
    },
    {
      number: '02',
      title: 'Import theme tokens',
      meta: 'app/globals.css',
      lang: 'css',
      code: CSS_SNIPPET,
      copyLabel: 'Copy stylesheet import',
    },
    {
      number: '03',
      title: 'Render your screen',
      meta: 'schedule.tsx',
      lang: 'tsx',
      code: isBundle
        ? `import { Button, Calendar } from '@ideasui/react';

export function Schedule() {
  return (
    <>
      <Calendar aria-label="Release date" />
      <Button>Confirm date</Button>
    </>
  );
}`
        : `import { Button } from '@ideasui/button';
import { Calendar } from '@ideasui/calendar';

export function Schedule() {
  return (
    <>
      <Calendar aria-label="Release date" />
      <Button>Confirm date</Button>
    </>
  );
}`,
      copyLabel: 'Copy component example',
    },
  ];
}

function StepCard({
  step,
  pkg,
  onPkgChange,
}: Readonly<{
  step: QuickstartStep;
  pkg?: PackageManager;
  onPkgChange?: (next: PackageManager) => void;
}>) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(step.code);
      setCopied(true);
      globalThis.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard write failure
    }
  }

  return (
    <div className="bg-background border-border-base/60 overflow-hidden rounded-3xl border shadow-[0_1px_2px_oklch(var(--ideasui-color-content-primary)/0.03)] max-sm:rounded-2xl">
      <div className="border-border-base/60 bg-surface-subtle/50 flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 max-sm:gap-2 max-sm:px-3.5">
        <div className="flex min-w-0 items-center gap-2.5 max-sm:gap-2">
          <span className="bg-primary-subtle text-on-primary-subtle inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md font-mono text-[13px] font-semibold">
            {step.number}
          </span>
          <h3 className="text-content-primary truncate text-sm font-semibold">{step.title}</h3>
          <span className="text-content-tertiary truncate font-mono text-[13px] max-sm:hidden">
            {step.meta}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {pkg && onPkgChange ? (
            <div
              aria-label="Package manager"
              className="bg-surface border-border-base inline-flex items-center gap-0.5 rounded-lg border p-0.5"
              role="tablist"
            >
              {PACKAGE_MANAGERS.map((manager) => {
                const active = pkg === manager;

                return (
                  <button
                    key={manager}
                    aria-selected={active}
                    className={cn(
                      'cursor-pointer rounded-md px-2 py-0.5 font-mono text-[13px] transition-colors max-sm:min-h-8 max-sm:px-1.5',
                      active
                        ? 'bg-surface-subtle text-content-primary font-semibold'
                        : 'text-content-secondary hover:text-content-primary',
                    )}
                    role="tab"
                    type="button"
                    onClick={() => onPkgChange(manager)}
                  >
                    {manager}
                  </button>
                );
              })}
            </div>
          ) : null}

          <button
            aria-label={copied ? `Copied: ${step.title}` : step.copyLabel}
            className="text-content-secondary hover:text-content-primary hover:bg-surface inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[13px] font-medium transition-colors max-sm:min-h-8 max-sm:min-w-8 max-sm:justify-center"
            type="button"
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <Check className="text-success size-3.5" />
                <span className="text-success max-sm:sr-only">Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                <span className="max-sm:sr-only">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <pre className="text-content-primary scrollbar-none overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-relaxed max-sm:overflow-x-visible max-sm:break-words max-sm:whitespace-pre-wrap">
        <HighlightedCode code={step.code} lang={step.lang} />
      </pre>
    </div>
  );
}

/** Three-step setup guide with a live toggle between the umbrella bundle and individual packages. */
export function QuickstartSection() {
  const [mode, setMode] = useState<InstallMode>('bundle');
  const [pkg, setPkg] = useState<PackageManager>('pnpm');
  const steps = getSteps(mode, pkg);

  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <section className="bg-surface-subtle py-24 max-lg:py-18 max-sm:py-14" id="quickstart">
          <div className="mx-auto grid max-w-7xl grid-cols-12 items-start gap-12 px-6 max-lg:grid-cols-1 max-lg:gap-8 max-sm:px-4">
            <div className="col-span-5 flex flex-col items-start max-lg:col-span-1">
              <h2
                className="font-bold tracking-[-0.035em] text-balance"
                style={{ fontSize: 'clamp(2rem, 1.35rem + 2.2vw, 3.25rem)', lineHeight: 1.06 }}
              >
                <span className="hero-ink block">Start in</span>
                <span className="text-content-tertiary block">under a minute.</span>
              </h2>
              <p className="text-content-secondary mt-4 max-w-[38ch] text-[15px] leading-relaxed text-pretty max-sm:text-sm">
                Install the full bundle or pick individual packages. Either way, every component
                shares the same theme tokens.
              </p>

              <div
                aria-label="Installation style"
                className="bg-background border-border-base/70 mt-7 inline-flex rounded-full border p-1"
                role="radiogroup"
              >
                {MODE_OPTIONS.map((option) => {
                  const selected = mode === option.id;

                  return (
                    <button
                      key={option.id}
                      aria-checked={selected}
                      className={cn(
                        'relative cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors',
                        selected
                          ? 'text-on-primary'
                          : 'text-content-secondary hover:text-content-primary',
                      )}
                      role="radio"
                      type="button"
                      onClick={() => setMode(option.id)}
                    >
                      {selected ? (
                        <m.span
                          aria-hidden="true"
                          className="bg-primary absolute inset-0 rounded-full"
                          layoutId="quickstart-mode-pill"
                          transition={PILL_SPRING}
                        />
                      ) : null}
                      <span className="relative z-10 whitespace-nowrap">{option.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-[13px] font-semibold transition-colors"
                  href={ROUTES.docs.installation}
                >
                  Full installation guide
                  <ArrowRight className="size-3.5 shrink-0" />
                </Link>
                <Link
                  className="text-content-secondary hover:text-content-primary inline-flex items-center gap-1 text-[13px] font-semibold transition-colors"
                  href={ROUTES.docs.tokens}
                >
                  Explore theme tokens
                  <ArrowRight className="size-3.5 shrink-0" />
                </Link>
              </div>
            </div>

            <div className="col-span-7 flex min-w-0 flex-col gap-3.5 max-lg:col-span-1">
              {steps.map((step) => (
                <StepCard
                  key={step.number}
                  pkg={step.number === '01' ? pkg : undefined}
                  step={step}
                  onPkgChange={step.number === '01' ? setPkg : undefined}
                />
              ))}
            </div>
          </div>
        </section>
      </MotionConfig>
    </LazyMotion>
  );
}
