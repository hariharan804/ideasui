'use client';

import { ArrowUpRight, ChevronRight, GitBranch, Layers, Palette, Sparkles } from 'lucide-react';
import { Button, Chip, Divider, EmptyState, Text } from '@ideasui/react';

const STARTERS = [
  {
    id: 'nextjs',
    title: 'Next.js Starter',
    description: 'App Router with IdeasUI & Tailwind v4',
    icon: Layers,
    iconClassName: 'bg-primary-subtle text-primary',
  },
  {
    id: 'tokens',
    title: 'Token Studio Kit',
    description: 'Editable OKLCH theme & dark mode presets',
    icon: Palette,
    iconClassName: 'bg-secondary-subtle text-secondary',
  },
] as const;

export function Compound() {
  return (
    <div className="w-full max-w-2xl">
      <EmptyState
        align="start"
        className="border-border-base bg-surface gap-6 rounded-2xl border p-6 shadow-sm sm:p-7"
        size="md"
        variant="surface"
      >
        <div className="flex w-full items-center gap-3.5">
          <EmptyState.Media
            className="border-primary/20 bg-primary-subtle text-primary size-11 rounded-xl border shadow-xs [&_svg]:size-5"
            variant="default"
          >
            <Sparkles aria-hidden="true" />
          </EmptyState.Media>
          <div className="flex flex-col gap-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <Text className="text-content-muted text-xs font-medium" variant="caption">
                New Workspace
              </Text>
              <Chip color="primary" size="sm" variant="soft">
                Quick Start
              </Chip>
            </div>
            <Text
              className="text-content-secondary flex items-center gap-1.5 text-xs"
              variant="caption"
            >
              <span aria-hidden="true" className="bg-success size-1.5 rounded-full" />
              <span>OKLCH tokens preconfigured</span>
            </Text>
          </div>
        </div>

        <EmptyState.Header className="max-w-lg gap-1.5">
          <EmptyState.Title as="h2" className="text-xl font-semibold tracking-tight">
            Your workspace is ready to launch
          </EmptyState.Title>
          <EmptyState.Description className="text-content-secondary text-sm leading-relaxed">
            Pick a curated starter template to ship right away, or import an existing repository
            with full theme and accessibility support.
          </EmptyState.Description>
        </EmptyState.Header>

        <div className="grid w-full gap-3 sm:grid-cols-2">
          {STARTERS.map((starter) => {
            const Icon = starter.icon;

            return (
              <button
                key={starter.id}
                className="group border-border-base bg-surface-subtle/60 hover:border-border-focus/50 hover:bg-surface-subtle focus-visible:ring-border-focus flex items-center gap-3.5 rounded-xl border p-3.5 text-start transition-all duration-150 focus-visible:ring-2 focus-visible:outline-none"
                type="button"
              >
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${starter.iconClassName}`}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-content-primary truncate text-sm font-medium">
                    {starter.title}
                  </span>
                  <span className="text-content-muted truncate text-xs">{starter.description}</span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="text-content-muted group-hover:text-content-primary size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                />
              </button>
            );
          })}
        </div>

        <Divider />

        <EmptyState.Actions className="w-full justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button color="primary" size="sm">
              <GitBranch aria-hidden="true" className="size-4" />
              Import repository
            </Button>
            <Button size="sm" variant="outline">
              Browse templates
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </Button>
          </div>
          <Text className="text-content-muted hidden text-xs sm:inline" variant="caption">
            Ready in under 60s
          </Text>
        </EmptyState.Actions>
      </EmptyState>
    </div>
  );
}
