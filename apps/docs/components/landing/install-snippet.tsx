'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@ideasui/utils';

const PACKAGE_MANAGERS = ['pnpm', 'npm', 'yarn', 'bun'] as const;

type PackageManager = (typeof PACKAGE_MANAGERS)[number];

const INSTALL_COMMANDS: Record<PackageManager, string> = {
  pnpm: 'pnpm add @ideasui/react @ideasui/theme',
  npm: 'npm install @ideasui/react @ideasui/theme',
  yarn: 'yarn add @ideasui/react @ideasui/theme',
  bun: 'bun add @ideasui/react @ideasui/theme',
};

/** Clean elevated package manager install snippet matching the page surface hierarchy. */
export function InstallSnippet() {
  const [copied, setCopied] = useState(false);
  const [pkg, setPkg] = useState<PackageManager>('pnpm');

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMANDS[pkg]);
      setCopied(true);
      globalThis.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard write failure in restricted contexts
    }
  }

  return (
    <div className="bg-background ring-border-base/90 w-full overflow-hidden rounded-2xl shadow-sm ring-1">
      <div className="bg-surface-subtle/70 border-border-subtle flex items-center justify-between gap-2 border-b px-2.5 py-1.5">
        <div aria-label="Package manager" className="flex items-center gap-0.5" role="tablist">
          {PACKAGE_MANAGERS.map((manager) => {
            const active = pkg === manager;

            return (
              <button
                key={manager}
                aria-selected={active}
                className={cn(
                  'rounded-lg px-2.5 py-1 font-mono text-xs transition-all',
                  active
                    ? 'bg-background text-primary ring-border-base/70 font-semibold shadow-2xs ring-1'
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
          className="text-content-secondary hover:text-content-primary hover:bg-background inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors"
          type="button"
          onClick={copyCommand}
        >
          {copied ? (
            <>
              <Check className="text-success size-3.5 shrink-0" />
              <span className="text-success">Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5 shrink-0" />
              <span className="max-sm:sr-only">Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="flex scrollbar-none items-center gap-2.5 overflow-x-auto px-4 py-3.5 font-mono text-xs whitespace-nowrap">
        <span aria-hidden="true" className="text-primary font-semibold select-none">
          $
        </span>
        <code className="text-content-primary">{INSTALL_COMMANDS[pkg]}</code>
      </div>
    </div>
  );
}
