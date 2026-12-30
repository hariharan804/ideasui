'use client';

import Link from 'fumadocs-core/link';
import { FileCode2, Moon, Palette, SwatchBook, Zap } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@ideasui/utils';
import { ROUTES } from '@/config/routes';

const QUICK_LINKS = [
  { label: 'Quick Start', href: '/react/docs/start/quick-start', icon: Zap },
  { label: 'Theming', href: '/react/docs/start/theming', icon: Palette },
  { label: 'Dark Mode', href: ROUTES.docs.darkMode, icon: Moon },
  { label: 'Design Tokens', href: ROUTES.docs.tokens, icon: SwatchBook },
  { label: 'Standalone CSS', href: '/react/docs/start/standalone-css', icon: FileCode2 },
] as const;

/** Compact cross-section shortcuts rendered before the sidebar tree on non-start pages. */
export function SidebarQuickLinks() {
  const pathname = usePathname();

  if (pathname.startsWith(ROUTES.docs.start)) {
    return null;
  }

  return (
    <nav aria-label="Quick links" className="border-border-base/70 mb-4 border-b pb-3">
      <p className="text-content-tertiary mb-1.5 px-2 text-xs font-semibold tracking-wider uppercase">
        Quick Links
      </p>
      <ul className="flex flex-col gap-0.5">
        {QUICK_LINKS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;

          return (
            <li key={href}>
              <Link
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-content-secondary hover:bg-surface-subtle hover:text-content-primary',
                )}
                href={href}
              >
                <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
