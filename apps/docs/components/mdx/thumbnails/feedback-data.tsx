'use client';

import type { ReactNode } from 'react';

import { Skeleton } from '@ideasui/react';

export const feedbackDataThumbnails: Readonly<Record<string, () => ReactNode>> = {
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
