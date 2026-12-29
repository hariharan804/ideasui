'use client';

import Link from 'next/link';
import { Logo } from '@/components/ui/logo';
import { ROUTES } from '@/config/routes';

interface NavLink {
  readonly label: string;
  readonly href: string;
  readonly isExternal?: boolean;
}

const NAV_LINKS: readonly NavLink[] = [
  { label: 'Docs', href: ROUTES.docs.start },
  { label: 'Components', href: ROUTES.docs.components },
  { label: 'Tokens', href: ROUTES.docs.tokens },
  { label: 'Changelog', href: ROUTES.docs.changelog },
  {
    label: 'GitHub',
    href: 'https://github.com/ideas2logic-lab/ideasui',
    isExternal: true,
  },
  {
    label: 'MIT License',
    href: 'https://github.com/ideas2logic-lab/ideasui/blob/main/LICENSE',
    isExternal: true,
  },
];

/** Clean minimal landing footer using >= 13px text. */
export function LandingFooter() {
  return (
    <footer className="border-border-base bg-background border-t py-10 text-[13px] max-sm:py-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 max-md:flex-col max-sm:px-4">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Logo showVersion={false} size="md" />
          <span aria-hidden="true" className="text-content-muted">
            ·
          </span>
          <span className="text-content-secondary">
            Built by{' '}
            <a
              className="text-primary font-semibold transition-colors hover:underline"
              href="https://ideas2logic.com"
              rel="noopener noreferrer"
              target="_blank"
            >
              Ideas2Logic
            </a>
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="text-content-secondary flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
        >
          {NAV_LINKS.map(({ label, href, isExternal }) =>
            isExternal ? (
              <a
                key={label}
                className="hover:text-content-primary transition-colors"
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {label}
              </a>
            ) : (
              <Link
                key={label}
                className="hover:text-content-primary transition-colors"
                href={href}
              >
                {label}
              </Link>
            ),
          )}
          <span suppressHydrationWarning className="text-content-muted font-mono text-[13px]">
            © {new Date().getFullYear()}
          </span>
        </nav>
      </div>
    </footer>
  );
}
