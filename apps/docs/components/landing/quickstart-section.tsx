'use client';

import { useState } from 'react';
import { domMax, LazyMotion, m, MotionConfig } from 'framer-motion';
import { ArrowRight, Check, Copy } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@ideasui/utils';
import { ROUTES } from '@/config/routes';
import { HighlightedCode } from './highlighted-code';

type InstallMode = 'bundle' | 'individual';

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

function getSteps(mode: InstallMode): readonly QuickstartStep[] {
  const isBundle = mode === 'bundle';

  return [
    {
      number: '01',
      title: 'Install packages',
      meta: 'Terminal',
      lang: 'bash',
      code: isBundle
        ? 'pnpm add @ideasui/react @ideasui/theme'
        : 'pnpm add @ideasui/button @ideasui/calendar @ideasui/theme',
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

function StepCard({ step }: Readonly<{ step: QuickstartStep }>) {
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
    <div className="bg-surface border-border-base overflow-hidden rounded-2xl border">
      <div className="border-border-base bg-surface-subtle/60 flex items-center justify-between gap-3 border-b px-4 py-2.5 max-sm:gap-2 max-sm:px-3">
        <div className="flex min-w-0 items-center gap-2.5 max-sm:gap-2">
          <span className="bg-primary-subtle text-on-primary-subtle inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md font-mono text-[13px] font-semibold">
            {step.number}
          </span>
          <h3 className="text-content-primary truncate text-sm font-semibold">{step.title}</h3>
          <span className="text-content-tertiary truncate font-mono text-[13px] max-sm:hidden">
            {step.meta}
          </span>
        </div>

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

      <pre className="text-content-primary scrollbar-none overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-relaxed max-sm:overflow-x-visible max-sm:break-words max-sm:whitespace-pre-wrap">
        <HighlightedCode code={step.code} lang={step.lang} />
      </pre>
    </div>
  );
}

/** Three-step setup guide with a live toggle between the umbrella bundle and individual packages. */
export function QuickstartSection() {
  const [mode, setMode] = useState<InstallMode>('bundle');
  const steps = getSteps(mode);

  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <section className="py-20 max-lg:py-16 max-sm:py-12" id="quickstart">
          <div className="mx-auto grid max-w-7xl grid-cols-12 items-start gap-12 px-6 max-lg:grid-cols-1 max-lg:gap-8 max-sm:px-4">
            <div className="col-span-5 flex flex-col items-start max-lg:col-span-1">
              <h2
                className="text-content-primary font-bold tracking-[-0.025em] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 1.35rem + 1.4vw, 2.4rem)', lineHeight: 1.12 }}
              >
                Start in under a minute
              </h2>
              <p className="text-content-secondary mt-3 max-w-[40ch] text-base leading-relaxed text-pretty max-sm:text-sm">
                Install the full bundle or pick individual packages. Either way, every component
                shares the same theme tokens.
              </p>

              <div
                aria-label="Installation style"
                className="bg-surface-subtle border-border-base mt-6 inline-flex rounded-xl border p-1"
                role="radiogroup"
              >
                {MODE_OPTIONS.map((option) => {
                  const selected = mode === option.id;

                  return (
                    <button
                      key={option.id}
                      aria-checked={selected}
                      className={cn(
                        'relative cursor-pointer rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors',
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
                          className="bg-primary absolute inset-0 rounded-lg"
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
                <StepCard key={step.number} step={step} />
              ))}
            </div>
          </div>
        </section>
      </MotionConfig>
    </LazyMotion>
  );
}
