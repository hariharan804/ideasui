'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Tabs } from '@ideasui/react';
import { ROUTES } from '@/config/routes';
import {
  FormRangeWorkbenchTab,
  ScheduleWorkbenchTab,
  StatusFeedbackWorkbenchTab,
} from './hero-workbench-tabs';

/** Elevated product stage showcasing live interactive @ideasui/react components. */
export function HeroComponentPreview() {
  return (
    <div className="bg-background ring-border-base/80 mt-14 overflow-hidden rounded-2xl text-start shadow-[0_24px_64px_-28px_oklch(var(--ideasui-overlay-color)/0.18)] ring-1 max-lg:mt-10 max-sm:mt-8">
      <div className="border-border-base/60 flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 max-sm:px-4">
        <div className="flex items-center gap-2.5">
          <span className="bg-success size-2 rounded-full" />
          <span className="text-content-primary text-sm font-semibold tracking-tight">
            Live workbench
          </span>
          <span aria-hidden="true" className="text-content-muted">
            /
          </span>
          <span className="text-content-tertiary font-mono text-xs">@ideasui/react</span>
        </div>

        <Link
          className="text-content-secondary hover:text-primary inline-flex items-center gap-1 text-xs font-medium transition-colors"
          href={ROUTES.docs.components}
        >
          Component docs
          <ArrowRight className="size-3.5 shrink-0" />
        </Link>
      </div>

      <div className="bg-surface-subtle/60 p-6 max-sm:p-3.5">
        <Tabs
          aria-label="Live component examples"
          classNames={{
            list: 'bg-background ring-1 ring-border-base/70 p-1 shadow-2xs',
          }}
          color="primary"
          defaultSelectedKey="schedule"
          items={[
            {
              id: 'schedule',
              label: 'Calendar & Clock',
              content: (
                <div className="pt-5 max-sm:pt-4">
                  <ScheduleWorkbenchTab />
                </div>
              ),
            },
            {
              id: 'forms',
              label: 'Forms & Range',
              content: (
                <div className="pt-5 max-sm:pt-4">
                  <FormRangeWorkbenchTab />
                </div>
              ),
            },
            {
              id: 'feedback',
              label: 'Status & Controls',
              content: (
                <div className="pt-5 max-sm:pt-4">
                  <StatusFeedbackWorkbenchTab />
                </div>
              ),
            },
          ]}
          size="sm"
          variant="solid"
        />
      </div>
    </div>
  );
}
