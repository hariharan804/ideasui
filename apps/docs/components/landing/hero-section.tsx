'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, Moon, Sun } from 'lucide-react';
import { Switch } from '@ideasui/react';
import { button as buttonRecipe, link as linkRecipe } from '@ideasui/theme/recipes';
import { useTheme } from '@ideasui/theme';
import { cn } from '@ideasui/utils';
import { ROUTES } from '@/config/routes';
import { HeroIllustratedFaces } from './hero-illustrated-faces';

const FULL_COMMAND = 'npm install @ideasui/react @ideasui/theme';

function HeroThemeSwitch() {
  const { resolved, setTheme } = useTheme();
  const isDark = resolved === 'dark';
  const transitionTimerRef = useRef<ReturnType<typeof globalThis.setTimeout> | null>(null);

  function handleToggle(next: boolean) {
    const root = document.documentElement;
    const prefersReduced = globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced) {
      root.classList.add('theme-switching');
      if (transitionTimerRef.current) {
        globalThis.clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = globalThis.setTimeout(() => {
        root.classList.remove('theme-switching');
        transitionTimerRef.current = null;
      }, 420);
    }

    setTheme(next ? 'dark' : 'light');
  }

  return (
    <Switch
      aria-label="Toggle dark mode"
      checkedThumbIcon={
        <Moon aria-hidden="true" className="text-primary size-[0.34em]" strokeWidth={2.2} />
      }
      className="hero-theme-switch align-middle"
      classNames={{
        thumbIcon: 'flex items-center justify-center p-0',
      }}
      color="primary"
      isSelected={isDark}
      size="lg"
      uncheckedThumbIcon={
        <Sun aria-hidden="true" className="text-content-primary size-[0.34em]" strokeWidth={2.2} />
      }
      variant="solid"
      onChange={handleToggle}
    />
  );
}

/** Full-height single-column centered hero with inline theme switch and decorative faces. */
export function HeroSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(FULL_COMMAND);
      setCopied(true);
      globalThis.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard write failure
    }
  }

  return (
    <section className="hero-section bg-surface-subtle flex min-h-svh flex-col items-center justify-center px-6 pt-20 pb-14 max-sm:px-4 max-sm:pt-20 max-sm:pb-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center text-center">
        <h1
          className="hero-headline hero-enter font-bold tracking-[-0.04em]"
          style={{ fontSize: 'clamp(40px, 6.3vw, 86px)', lineHeight: 1.06 }}
        >
          <span className="hero-ink block">
            Build apps{' '}
            <span className="ms-[0.04em] inline-block -translate-y-[0.07em] align-middle">
              <HeroThemeSwitch />
            </span>
          </span>{' '}
          <span className="text-content-tertiary block">
            <span className="whitespace-nowrap">
              people{' '}
              <span className="inline-block -translate-y-[0.05em] align-middle">
                <HeroIllustratedFaces />
              </span>
            </span>{' '}
            enjoy using.
          </span>
        </h1>

        <p className="hero-enter hero-enter-delay-1 text-content-secondary mt-7 max-w-[44ch] text-lg leading-relaxed text-balance max-md:mt-5 max-md:text-base sm:max-w-none">
          Beautiful, accessible React components.
          <br className="max-sm:hidden" /> Designed to make every interface your own.
        </p>

        <div className="hero-enter hero-enter-delay-2 mt-9 flex flex-wrap items-center justify-center gap-3.5 max-sm:mt-7 max-sm:w-full max-sm:flex-col max-sm:items-stretch">
          <Link
            className={cn(
              buttonRecipe({
                color: 'primary',
                variant: 'solid',
                size: 'lg',
                radius: 'full',
                elevation: 'none',
              }).base(),
              'min-h-12 px-7 text-base font-semibold whitespace-nowrap no-underline',
            )}
            href={ROUTES.docs.components}
          >
            Browse components
          </Link>

          <button
            aria-label={copied ? `Copied ${FULL_COMMAND}` : `Copy ${FULL_COMMAND}`}
            className="bg-surface border-border-base text-content-primary hover:border-border-strong focus-visible:outline-border-focus inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full border px-6 font-mono text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 max-sm:px-4 max-sm:py-2.5 max-sm:text-[13px] max-sm:whitespace-normal"
            type="button"
            onClick={handleCopy}
          >
            <span className="grid place-items-center">
              <span
                aria-hidden={copied}
                className={cn(
                  'col-start-1 row-start-1 max-sm:text-center max-sm:leading-snug',
                  copied && 'invisible',
                )}
              >
                {FULL_COMMAND}
              </span>
              <span
                aria-hidden={!copied}
                className={cn(
                  'text-success col-start-1 row-start-1 font-sans font-semibold',
                  !copied && 'invisible',
                )}
              >
                Copied
              </span>
            </span>
            {copied ? (
              <Check aria-hidden="true" className="text-success size-4 shrink-0" />
            ) : (
              <Copy aria-hidden="true" className="text-content-secondary size-4 shrink-0" />
            )}
          </button>
        </div>

        <span aria-live="polite" className="sr-only">
          {copied ? `Copied ${FULL_COMMAND}` : ''}
        </span>

        <Link
          className={cn(
            linkRecipe({ color: 'neutral', variant: 'hover-underline', size: 'md' }).base(),
            'hero-enter hero-enter-delay-3 text-content-secondary hover:text-content-primary mt-6 min-h-9 font-medium',
          )}
          href={ROUTES.docs.start}
        >
          Quick start
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      </div>
    </section>
  );
}
