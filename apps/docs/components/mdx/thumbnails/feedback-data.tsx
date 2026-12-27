'use client';

import type { ReactNode } from 'react';

import { Skeleton } from '@ideasui/react';

export const feedbackDataThumbnails: Readonly<Record<string, () => ReactNode>> = {
  alert: () => (
    <div className="bg-info-subtle border-s-info flex w-full max-w-[190px] items-start gap-2 rounded-lg border-s-4 px-2.5 py-2 shadow-xs">
      <div className="bg-info mt-0.5 size-3 shrink-0 rounded-full" />
      <div className="flex flex-1 flex-col gap-1">
        <div className="bg-content-primary/70 h-1.5 w-3/5 rounded" />
        <div className="bg-content-muted/40 h-1.5 w-full rounded" />
      </div>
    </div>
  ),
  progressbar: () => (
    <div className="flex w-full max-w-[180px] flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="bg-content-primary/60 h-1.5 w-14 rounded" />
        <div className="bg-content-muted/40 h-1.5 w-6 rounded" />
      </div>
      <div className="bg-surface-muted h-2 w-full overflow-hidden rounded-full">
        <div className="bg-primary h-full w-2/3 rounded-full" />
      </div>
    </div>
  ),
  'empty-state': () => (
    <div className="border-border-base flex w-full max-w-[180px] flex-col items-center gap-2 rounded-xl border border-dashed p-3">
      <div className="bg-surface-muted size-6 rounded-lg" />
      <div className="bg-content-primary/60 h-1.5 w-16 rounded" />
      <div className="bg-content-muted/30 h-1.5 w-24 rounded" />
    </div>
  ),
  skeleton: () => (
    <div className="border-border-base bg-surface flex w-full max-w-[190px] items-center gap-3 rounded-xl border p-3 shadow-sm">
      <Skeleton h="9" radius="full" w="9" />
      <div className="flex flex-1 flex-col gap-1.5">
        <Skeleton h="3" radius="md" w="3/4" />
        <Skeleton h="2.5" radius="md" w="full" />
      </div>
    </div>
  ),
  spinner: () => (
    <div className="flex items-center justify-center gap-4">
      <div className="border-primary/25 border-t-primary size-6 animate-spin rounded-full border-2" />
      <div className="flex items-center gap-1">
        <span className="bg-primary size-1.5 rounded-full opacity-40" />
        <span className="bg-primary size-1.5 rounded-full opacity-75" />
        <span className="bg-primary size-1.5 rounded-full" />
      </div>
    </div>
  ),
  table: () => (
    <div className="border-border-base bg-surface flex w-full max-w-[180px] flex-col overflow-hidden rounded-lg border shadow-xs">
      <div className="bg-surface-subtle border-border-base grid grid-cols-3 gap-2 border-b px-2.5 py-1.5">
        <div className="bg-content-muted/40 h-1.5 rounded" />
        <div className="bg-content-muted/40 h-1.5 rounded" />
        <div className="bg-content-muted/40 h-1.5 rounded" />
      </div>
      <div className="grid grid-cols-3 gap-2 px-2.5 py-2">
        <div className="bg-surface-muted h-1.5 rounded" />
        <div className="bg-surface-muted h-1.5 rounded" />
        <div className="bg-primary-subtle h-1.5 rounded" />
      </div>
      <div className="border-border-base grid grid-cols-3 gap-2 border-t px-2.5 py-2">
        <div className="bg-surface-muted h-1.5 rounded" />
        <div className="bg-surface-muted h-1.5 rounded" />
        <div className="bg-surface-muted h-1.5 rounded" />
      </div>
    </div>
  ),
};
