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

/** Left-aligned package manager install command card with copy-to-clipboard. */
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
    <div className="bg-surface border-border-base w-full overflow-hidden rounded-xl border text-start">
      <div className="border-border-base bg-surface-subtle flex items-center justify-between border-b px-3 py-1.5">
        <div aria-label="Package manager" className="flex items-center gap-0.5" role="tablist">
          {PACKAGE_MANAGERS.map((manager) => {
            const active = pkg === manager;

            return (
              <button
                key={manager}
                aria-selected={active}
                className={cn(
                  'cursor-pointer rounded-md px-2.5 py-1 font-mono text-[13px] transition-colors max-sm:min-h-8 max-sm:py-1.5',
                  active
                    ? 'bg-surface text-content-primary font-semibold'
                    : 'text-content-tertiary hover:text-content-primary',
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
          className="text-content-secondary hover:text-content-primary hover:bg-surface inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-[13px] font-medium transition-colors"
          type="button"
          onClick={copyCommand}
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

      <div className="flex scrollbar-none items-center gap-2 overflow-x-auto px-4 py-3 font-mono text-[13px] whitespace-nowrap max-sm:items-start max-sm:gap-1.5 max-sm:overflow-x-visible max-sm:px-3 max-sm:whitespace-normal">
        <span aria-hidden="true" className="text-primary font-semibold select-none">
          $
        </span>
        <span className="text-content-primary max-sm:break-words">
          <HighlightedCode code={INSTALL_COMMANDS[pkg]} lang="bash" />
        </span>
      </div>
    </div>
  );
}
