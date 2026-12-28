'use client';

import { useState } from 'react';
import { Check, Copy, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@ideasui/react';
import { cn } from '@ideasui/utils';
import { ROUTES } from '@/config/routes';

const STATS = [
  { value: '45', label: 'Documented components', note: '43 standalone packages' },
  { value: 'AA', label: 'WCAG 2.1 target', note: 'Checked with vitest-axe' },
  { value: '0 KB', label: 'Runtime CSS-in-JS', note: 'Pure Tailwind CSS v4 tokens' },
  { value: 'MIT', label: 'Open-source license', note: 'Commercial-ready' },
] as const;

type SwatchKey = 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'danger';

interface TokenInfo {
  readonly label: string;
  readonly cssVar: string;
  readonly oklch: string;
  readonly bgClass: string;
  readonly mutedBgClass: string;
  readonly subtleBgClass: string;
  readonly subtleTextClass: string;
}

const OKLCH_TOKENS: Record<SwatchKey, TokenInfo> = {
  primary: {
    label: 'Primary',
    cssVar: '--ideasui-color-primary',
    oklch: 'oklch(0.46 0.22 272)',
    bgClass: 'bg-primary',
    mutedBgClass: 'bg-primary-muted',
    subtleBgClass: 'bg-primary-subtle',
    subtleTextClass: 'text-on-primary-subtle',
  },
  secondary: {
    label: 'Secondary',
    cssVar: '--ideasui-color-secondary',
    oklch: 'oklch(0.46 0.21 310)',
    bgClass: 'bg-secondary',
    mutedBgClass: 'bg-secondary-muted',
    subtleBgClass: 'bg-secondary-subtle',
    subtleTextClass: 'text-on-secondary-subtle',
  },
  tertiary: {
    label: 'Tertiary',
    cssVar: '--ideasui-color-tertiary',
    oklch: 'oklch(0.48 0.13 192)',
    bgClass: 'bg-tertiary',
    mutedBgClass: 'bg-tertiary-muted',
    subtleBgClass: 'bg-tertiary-subtle',
    subtleTextClass: 'text-on-tertiary-subtle',
  },
  success: {
    label: 'Success',
    cssVar: '--ideasui-color-success',
    oklch: 'oklch(0.44 0.17 155)',
    bgClass: 'bg-success',
    mutedBgClass: 'bg-success-muted',
    subtleBgClass: 'bg-success-subtle',
    subtleTextClass: 'text-on-success-subtle',
  },
  warning: {
    label: 'Warning',
    cssVar: '--ideasui-color-warning',
    oklch: 'oklch(0.72 0.17 75)',
    bgClass: 'bg-warning',
    mutedBgClass: 'bg-warning-muted',
    subtleBgClass: 'bg-warning-subtle',
    subtleTextClass: 'text-on-warning-subtle',
  },
  danger: {
    label: 'Danger',
    cssVar: '--ideasui-color-danger',
    oklch: 'oklch(0.56 0.22 27)',
    bgClass: 'bg-danger',
    mutedBgClass: 'bg-danger-muted',
    subtleBgClass: 'bg-danger-subtle',
    subtleTextClass: 'text-on-danger-subtle',
  },
};

const SWATCH_KEYS = Object.keys(OKLCH_TOKENS) as SwatchKey[];

const KEYBOARD_CONTRACTS = [
  { key: 'Tab', action: 'Moves focus with visible semantic rings' },
  { key: 'Arrows', action: 'Traverses Calendar, RangeCalendar & Tabs' },
  { key: 'Enter', action: 'Activates buttons, switches & active dates' },
  { key: 'Escape', action: 'Closes overlays & cancels open ranges' },
] as const;

const STANDALONE_SNIPPET = `// Install a single component
pnpm add @ideasui/calendar @ideasui/theme

import { Calendar } from '@ideasui/calendar';

export function Schedule() {
  return <Calendar aria-label="Release calendar" />;
}`;

function TokenInspectorBlock() {
  const [selected, setSelected] = useState<SwatchKey>('primary');
  const [copiedVar, setCopiedVar] = useState(false);
  const active = OKLCH_TOKENS[selected];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`var(${active.cssVar})`);
      setCopiedVar(true);
      globalThis.setTimeout(() => setCopiedVar(false), 1600);
    } catch {
      // Ignore clipboard write errors
    }
  }

  return (
    <div className="bg-background ring-border-base/80 flex h-full flex-col justify-between gap-6 rounded-2xl p-7 shadow-xs ring-1 max-sm:p-5">
      <div className="flex flex-col gap-2">
        <span className="text-primary font-mono text-xs font-semibold uppercase">Color system</span>
        <h3 className="text-content-primary text-lg font-semibold tracking-tight">
          OKLCH tokens with automatic dark mode
        </h3>
        <p className="text-content-secondary text-sm leading-relaxed text-pretty">
          Change one CSS variable and every surface, subtle tint, and foreground contrast updates
          without extra <code className="font-mono text-xs">dark:</code> overrides.
        </p>
      </div>

      <div className="bg-surface-subtle/55 border-border-subtle/80 flex flex-col gap-4 rounded-xl border p-4">
        <div
          aria-label="Semantic color tokens"
          className="flex flex-wrap items-center gap-2.5"
          role="radiogroup"
        >
          {SWATCH_KEYS.map((key) => {
            const token = OKLCH_TOKENS[key];
            const isSelected = selected === key;

            return (
              <button
                key={key}
                aria-checked={isSelected}
                aria-label={token.label}
                className={cn(
                  'size-9 rounded-xl shadow-2xs transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 max-sm:size-8',
                  token.bgClass,
                  isSelected
                    ? 'ring-content-primary ring-offset-surface-subtle scale-105 ring-2 ring-offset-2'
                    : 'hover:scale-105',
                )}
                role="radio"
                type="button"
                onClick={() => setSelected(key)}
              />
            );
          })}
        </div>

        {/* Live 3-step tonal scale preview */}
        <div aria-hidden="true" className="grid h-8 grid-cols-3 gap-1.5">
          <div className={cn('rounded-lg transition-colors', active.bgClass)} />
          <div className={cn('rounded-lg transition-colors', active.mutedBgClass)} />
          <div className={cn('rounded-lg transition-colors', active.subtleBgClass)} />
        </div>

        <div className="bg-background ring-border-base/60 flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 ring-1">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                  active.subtleBgClass,
                  active.subtleTextClass,
                )}
              >
                {active.label}
              </span>
              <code className="text-content-primary font-mono text-xs">{active.oklch}</code>
            </div>
            <span className="text-content-tertiary font-mono text-xs">var({active.cssVar})</span>
          </div>

          <button
            aria-label="Copy CSS custom property"
            className="bg-surface-subtle text-content-secondary hover:text-content-primary hover:bg-surface-muted inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors"
            type="button"
            onClick={handleCopy}
          >
            {copiedVar ? (
              <>
                <Check className="text-success size-3.5" />
                <span className="text-success">Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                <span>Copy var</span>
              </>
            )}
          </button>
        </div>
      </div>

      <Link
        className="text-content-primary hover:text-primary inline-flex items-center gap-1 text-xs font-semibold transition-colors"
        href={ROUTES.docs.tokens}
      >
        Explore design tokens
        <ArrowRight className="size-3.5 shrink-0" />
      </Link>
    </div>
  );
}

function KeyboardContractBlock() {
  const [pressCount, setPressCount] = useState(0);

  return (
    <div className="bg-background ring-border-base/80 flex h-full flex-col justify-between gap-6 rounded-2xl p-7 shadow-xs ring-1 max-sm:p-5">
      <div className="flex flex-col gap-2">
        <span className="text-primary font-mono text-xs font-semibold uppercase">
          Accessibility
        </span>
        <h3 className="text-content-primary text-lg font-semibold tracking-tight">
          Keyboard interactions built in
        </h3>
        <p className="text-content-secondary text-sm leading-relaxed text-pretty">
          Built on React Aria primitives with semantic HTML roles, roving tab index, and RTL arrow
          navigation tested with <code className="font-mono text-xs">vitest-axe</code>.
        </p>
      </div>

      <ul className="bg-surface-subtle/55 border-border-subtle/80 divide-border-subtle/80 flex flex-col divide-y rounded-xl border px-4 py-1 max-sm:px-3">
        {KEYBOARD_CONTRACTS.map((item) => (
          <li
            key={item.key}
            className="flex items-center justify-between gap-4 py-3 max-sm:flex-col max-sm:items-start max-sm:gap-1.5"
          >
            <kbd className="bg-background text-content-primary ring-border-base inline-flex shrink-0 items-center rounded-md px-2 py-1 font-mono text-[11px] font-semibold shadow-[0_2px_0_0_oklch(var(--ideasui-color-border-base))] ring-1">
              {item.key}
            </kbd>
            <span className="text-content-secondary text-end text-xs max-sm:text-start">
              {item.action}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-content-tertiary text-xs">
          Press <code className="font-mono">Tab</code> then <code className="font-mono">Enter</code>
        </span>
        <Button size="sm" variant="soft" onPress={() => setPressCount((count) => count + 1)}>
          {pressCount === 0 ? 'Test focus' : `Triggered ${pressCount}×`}
        </Button>
      </div>
    </div>
  );
}

function TreeShakableBlock() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(STANDALONE_SNIPPET);
      setCopied(true);
      globalThis.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard write errors
    }
  }

  return (
    <div className="bg-background ring-border-base/80 col-span-2 grid grid-cols-12 items-center gap-8 rounded-2xl p-7 shadow-xs ring-1 max-lg:col-span-1 max-lg:grid-cols-1 max-lg:gap-6 max-sm:p-5">
      <div className="col-span-5 flex flex-col gap-3 max-lg:col-span-1">
        <span className="text-primary font-mono text-xs font-semibold uppercase">
          Bundle discipline
        </span>
        <h3 className="text-content-primary text-lg font-semibold tracking-tight">
          Import one package or the whole kit
        </h3>
        <p className="text-content-secondary text-sm leading-relaxed text-pretty">
          Every component is published independently as tree-shakeable ESM with TypeScript
          declarations. Need standalone CSS without Tailwind? Every recipe compiles cleanly into BEM
          classes you can drop into any app.
        </p>
        <Link
          className="text-content-primary hover:text-primary mt-1 inline-flex items-center gap-1 text-xs font-semibold transition-colors"
          href={ROUTES.docs.installation}
        >
          Read installation guide
          <ArrowRight className="size-3.5 shrink-0" />
        </Link>
      </div>

      {/* Clean semantic code card matching both light and dark themes */}
      <div className="bg-surface-subtle/75 ring-border-base/80 col-span-7 overflow-hidden rounded-xl ring-1 max-lg:col-span-1">
        <div className="bg-background/80 border-border-subtle flex items-center justify-between border-b px-4 py-2.5">
          <span className="text-content-secondary font-mono text-xs font-medium">schedule.tsx</span>
          <button
            aria-label="Copy example code"
            className="text-content-secondary hover:text-content-primary hover:bg-surface-subtle inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium transition-colors"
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
        <pre className="scrollbar-none overflow-x-auto p-5 font-mono text-xs leading-7 max-sm:p-4">
          <code>
            <span className="text-content-muted">{'// Install a single component'}</span>
            {'\n'}
            <span className="text-secondary">{'pnpm add '}</span>
            <span className="text-content-primary font-medium">
              {'@ideasui/calendar @ideasui/theme'}
            </span>
            {'\n\n'}
            <span className="text-secondary">{'import '}</span>
            <span className="text-content-tertiary">{'{ '}</span>
            <span className="text-primary font-semibold">{'Calendar'}</span>
            <span className="text-content-tertiary">{' } '}</span>
            <span className="text-secondary">{'from '}</span>
            <span className="text-success">{"'@ideasui/calendar'"}</span>
            <span className="text-content-tertiary">{';'}</span>
            {'\n\n'}
            <span className="text-secondary">{'export function '}</span>
            <span className="text-primary font-semibold">{'Schedule'}</span>
            <span className="text-content-tertiary">{'() {'}</span>
            {'\n  '}
            <span className="text-secondary">{'return '}</span>
            <span className="text-content-tertiary">{'<'}</span>
            <span className="text-primary font-semibold">{'Calendar'}</span>
            <span className="text-secondary">{' aria-label='}</span>
            <span className="text-success">{'"Release calendar"'}</span>
            <span className="text-content-tertiary">{' />;'}</span>
            {'\n'}
            <span className="text-content-tertiary">{'}'}</span>
          </code>
        </pre>
      </div>
    </div>
  );
}

/** Open architectural metrics, elevated engineering cards, and high-contrast code showcase. */
export function FeaturesSection() {
  return (
    <section className="border-border-subtle/80 bg-surface-subtle/35 border-y py-20 max-lg:py-16 max-sm:py-12">
      <div className="mx-auto max-w-6xl px-6 max-sm:px-4">
        {/* Open hairline metrics row */}
        <dl className="divide-border-base/80 mb-14 grid grid-cols-4 divide-x max-md:grid-cols-2 max-md:gap-y-8 max-md:divide-x-0 max-sm:mb-10">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                'flex flex-col gap-1 px-6 max-md:px-2',
                index === 0 ? 'pl-0 max-md:pl-2' : undefined,
              )}
            >
              <dt className="text-content-tertiary text-xs font-medium">{stat.label}</dt>
              <dd className="text-content-primary font-mono text-3xl font-bold tracking-tight tabular-nums max-sm:text-2xl">
                {stat.value}
              </dd>
              <dd className="text-content-muted text-xs">{stat.note}</dd>
            </div>
          ))}
        </dl>

        {/* Elevated cards grid */}
        <div className="grid grid-cols-2 gap-6 max-lg:grid-cols-1 max-lg:gap-5">
          <TokenInspectorBlock />
          <KeyboardContractBlock />
          <TreeShakableBlock />
        </div>
      </div>
    </section>
  );
}
