'use client';

import { Inbox } from 'lucide-react';
import { EmptyState, Text } from '@ideasui/react';

const VARIANTS = [
  {
    variant: 'default' as const,
    label: 'Default',
    description: 'Open, lightweight placeholder with zero container chrome.',
  },
  {
    variant: 'bordered' as const,
    label: 'Bordered',
    description: 'Crisp dashed outline ideal for upload zones and empty boards.',
  },
  {
    variant: 'surface' as const,
    label: 'Surface',
    description: 'Soft elevated card surface for dashboards and overview panels.',
  },
  {
    variant: 'minimal' as const,
    label: 'Minimal',
    description: 'Compact inline state suited for sidebars, drawers, and tables.',
  },
];

export function Variants() {
  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
      {VARIANTS.map((item) => (
        <div key={item.variant} className="flex flex-col gap-1.5">
          <Text
            className="text-content-muted text-[10px] font-semibold tracking-wider uppercase"
            variant="caption"
          >
            {item.label}
          </Text>
          <EmptyState
            className="h-full transition-shadow duration-200 hover:shadow-xs"
            description={item.description}
            icon={<Inbox aria-hidden="true" />}
            size="sm"
            title={item.label}
            variant={item.variant}
          />
        </div>
      ))}
    </div>
  );
}
