'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@ideasui/utils';
import { HighlightedCode } from './highlighted-code';

const PACKAGE_MANAGERS = ['pnpm', 'npm', 'yarn', 'bun'] as const;

type PackageManager = (typeof PACKAGE_MANAGERS)[number];

const INSTALL_COMMANDS: Record<PackageManager, string> = {
  pnpm: 'pnpm add @ideasui/react @ideasui/theme',
  npm: 'npm install @ideasui/react @ideasui/theme',
  yarn: 'yarn add @ideasui/react @ideasui/theme',
  bun: 'bun add @ideasui/react @ideasui/theme',
};

/** Compact single-row install bar on desktop; scrolls sideways cleanly on mobile. */
export function InstallSnippet() {
  const [copied, setCopied] = useState(false);
  const [pkg, setPkg] = useState<PackageManager>('pnpm');

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMANDS[pkg]);
      setCopied(true);
      globalThis.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard write failure
    }
  }

  return (
    <div className="bg-surface border-border-base flex w-full items-center gap-2.5 overflow-hidden rounded-xl border px-2.5 py-1 text-start max-sm:flex-col max-sm:items-stretch max-sm:gap-0 max-sm:p-0">
      <div className="max-sm:border-border-base max-sm:bg-surface-subtle flex shrink-0 items-center justify-between gap-2 max-sm:border-b max-sm:px-2.5 max-sm:py-1">
        <div aria-label="Package manager" className="flex items-center gap-0.5" role="tablist">
          {PACKAGE_MANAGERS.map((manager) => {
            const active = pkg === manager;

            return (
              <button
                key={manager}
                aria-selected={active}
                className={cn(
                  'cursor-pointer rounded-md px-2 py-1 font-mono text-[13px] max-sm:min-h-8',
                  'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-[-2px]',
                  active
                    ? 'bg-surface-subtle text-content-primary max-sm:bg-surface font-semibold'
                    : 'text-content-secondary hover:text-content-primary',
                )}
                role="tab"
                type="button"
                onClick={() => setPkg(manager)}
              >
                {manager}
              </button>
            );
          })}
        </div>

        <button
          aria-label={copied ? 'Copied installation command' : 'Copy installation command'}
          className="text-content-secondary hover:text-content-primary hover:bg-surface focus-visible:outline-border-focus hidden min-h-8 min-w-8 shrink-0 cursor-pointer items-center justify-center rounded-md px-2 text-[13px] font-medium focus-visible:outline-2 focus-visible:outline-offset-[-2px] max-sm:inline-flex"
          type="button"
          onClick={copyCommand}
        >
          {copied ? <Check className="text-success size-4" /> : <Copy className="size-4" />}
        </button>
      </div>

      <span aria-hidden="true" className="bg-border-base h-5 w-px shrink-0 max-sm:hidden" />

      <div
        aria-label="Installation command"
        className="focus-visible:outline-border-focus flex min-w-0 flex-1 overflow-x-auto rounded-md px-1 py-1.5 font-mono text-[13px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-[-2px] max-sm:rounded-none max-sm:px-3.5 max-sm:py-2.5"
        role="region"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
      >
        <span aria-hidden="true" className="text-primary me-2 font-semibold select-none">
          $
        </span>
        <span className="text-content-primary">
          <HighlightedCode code={INSTALL_COMMANDS[pkg]} lang="bash" />
        </span>
      </div>

      <button
        aria-label={copied ? 'Copied installation command' : 'Copy installation command'}
        className="text-content-secondary hover:text-content-primary hover:bg-surface-subtle focus-visible:outline-border-focus inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-[13px] font-medium focus-visible:outline-2 focus-visible:outline-offset-[-2px] max-sm:hidden"
        type="button"
        onClick={copyCommand}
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
  );
}
