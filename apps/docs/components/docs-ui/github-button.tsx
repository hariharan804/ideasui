'use client';

import { useEffect, useState } from 'react';
import { trackEvent } from './google-analytics';
import { Github } from './icons';
import { cn } from '@ideasui/utils';

export type GitHubButtonVariant = 'badge' | 'button' | 'outline' | 'ghost';

interface GitHubButtonProperties {
  readonly repo?: string;
  readonly starCount?: number;
  readonly showStarCount?: boolean;
  readonly variant?: GitHubButtonVariant;
  readonly showText?: boolean;
  readonly iconOnly?: boolean;
  readonly className?: string;
}

function formatStars(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }

  return count.toString();
}

const VARIANT_STYLES: Record<GitHubButtonVariant, string> = {
  badge:
    'h-8 rounded-full px-2.5 sm:px-3.5 text-xs font-medium bg-surface-muted/70 hover:bg-surface-muted text-content-secondary hover:text-content-primary',
  button:
    'h-11 sm:h-12 rounded-xl px-5 sm:px-6 text-sm font-semibold bg-surface/90 hover:bg-surface border border-surface-strong shadow-xs hover:shadow-md text-content-primary',
  outline:
    'h-8 rounded-full px-2.5 sm:px-3.5 text-xs font-medium border border-border bg-transparent hover:bg-surface-muted text-content-secondary hover:text-content-primary',
  ghost:
    'h-8 rounded-full px-2.5 text-xs font-medium bg-transparent hover:bg-surface-muted text-content-secondary hover:text-content-primary',
};

const STAR_CACHE_TTL_MS = 10 * 60 * 1000;

function readCachedStars(repo: string): number | null {
  try {
    const raw = globalThis.sessionStorage?.getItem(`ideasui-gh-stars:${repo}`);

    if (!raw) return null;
    const parsed = JSON.parse(raw) as { count?: unknown; ts?: unknown };

    if (
      typeof parsed.count === 'number' &&
      typeof parsed.ts === 'number' &&
      Date.now() - parsed.ts < STAR_CACHE_TTL_MS
    ) {
      return parsed.count;
    }
  } catch {
    // Ignore storage access errors
  }

  return null;
}

function writeCachedStars(repo: string, count: number): void {
  try {
    globalThis.sessionStorage?.setItem(
      `ideasui-gh-stars:${repo}`,
      JSON.stringify({ count, ts: Date.now() }),
    );
  } catch {
    // Ignore storage access errors
  }
}

export function GitHubButton({
  repo = 'ideas2logic-lab/ideasui',
  starCount,
  showStarCount = false,
  variant = 'badge',
  showText = true,
  iconOnly = false,
  className,
}: GitHubButtonProperties) {
  const [stars, setStars] = useState<number | null>(starCount ?? null);

  useEffect(() => {
    if (!showStarCount || starCount !== undefined) return;

    let isMounted = true;

    async function fetchStars(): Promise<void> {
      const cached = readCachedStars(repo);

      if (cached !== null) {
        if (isMounted) setStars(cached);

        return;
      }

      try {
        const response = await fetch(`https://api.github.com/repos/${repo}`);

        if (!response.ok) return;

        const data: unknown = await response.json();

        if (
          isMounted &&
          data &&
          typeof data === 'object' &&
          'stargazers_count' in data &&
          typeof data.stargazers_count === 'number'
        ) {
          setStars(data.stargazers_count);
          writeCachedStars(repo, data.stargazers_count);
        }
      } catch {
        // Silently handle fetch failures without showing fake counts
      }
    }

    void fetchStars();

    return () => {
      isMounted = false;
    };
  }, [repo, showStarCount, starCount]);

  const isButton = variant === 'button';
  const badgePadding = isButton
    ? 'ml-1.5 px-2.5 py-0.5 text-xs'
    : 'ml-0.5 px-2 py-0.5 text-[11px] sm:ml-1';
  const starCountClass =
    variant === 'ghost'
      ? 'text-content-secondary group-hover:text-content-primary text-[13px]'
      : cn('text-content-secondary bg-surface-muted rounded-full font-bold', badgePadding);

  return (
    <a
      aria-label="GitHub repository"
      className={cn(
        'group inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap backdrop-blur-md transition-colors',
        VARIANT_STYLES[variant],
        className,
      )}
      href={`https://github.com/${repo}`}
      rel="noopener noreferrer"
      target="_blank"
      onClick={() => {
        trackEvent('github_star_click', {
          repo,
          page: globalThis.window === undefined ? '' : globalThis.location.pathname,
        });
      }}
    >
      <Github className={cn('shrink-0', isButton ? 'size-4.5' : 'size-4')} />
      {iconOnly ? null : (
        <span
          className={cn(
            'font-semibold tracking-tight whitespace-nowrap',
            showText ? 'inline' : 'hidden sm:inline',
          )}
        >
          GitHub
        </span>
      )}
      {showStarCount && stars !== null && stars > 0 ? (
        <span
          className={cn(
            'shrink-0 font-medium whitespace-nowrap tabular-nums transition-colors',
            starCountClass,
          )}
        >
          {formatStars(stars)}
        </span>
      ) : null}
    </a>
  );
}
