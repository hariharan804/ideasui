import type { ReactNode } from 'react';

import { Rocket, Blocks, History } from 'lucide-react';
import { ROUTES } from '@/config/routes';

import { DocsLayout } from '@/components/layout/docs-layout';
import { SidebarQuickLinks } from '@/components/layout/docs-layout/sidebar-quick-links';
import { reactPageTree } from '@/lib/source';
import { baseOptions } from '@/components/layout/layout.config';

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <DocsLayout
      tabMode="navbar"
      tree={reactPageTree}
      {...baseOptions}
      containerProps={{
        className: 'relative selection:bg-primary/20 selection:text-primary',
        children: (
          <div className="pointer-events-none absolute inset-0 z-[-1] overflow-hidden">
            <div className="bg-primary/5 absolute -top-[10%] -left-[10%] h-[40%] w-[40%] rounded-3xl blur-[120px]" />
            <div className="bg-secondary/5 absolute top-[20%] -right-[10%] h-[35%] w-[35%] rounded-3xl blur-[100px]" />
          </div>
        ),
      }}
      links={[]}
      nav={{
        ...baseOptions.nav,
        mode: 'top',
        className:
          'border-b border-border-subtle bg-surface backdrop-blur-xl transition-all duration-500',
        links: [],
      }}
      sidebar={{
        beforeTree: <SidebarQuickLinks />,
        collapsible: false,
        defaultOpenLevel: 0,
        tabs: [
          {
            title: 'Getting Started',
            url: ROUTES.docs.start,
            icon: <Rocket className="size-4" />,
          },
          {
            title: 'Components',
            url: ROUTES.docs.components,
            icon: <Blocks className="size-4" />,
          },
          {
            title: 'Changelog',
            url: ROUTES.docs.changelog,
            icon: <History className="size-4" />,
          },
        ],
      }}
      themeSwitch={{
        mode: 'light-dark-system',
      }}
    >
      {children}
    </DocsLayout>
  );
}
