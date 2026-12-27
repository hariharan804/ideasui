'use client';

import { Alert, Text } from '@ideasui/react';

const VARIANTS = [
  {
    variant: 'soft' as const,
    label: 'Soft',
    description: 'Low-contrast tinted surface ideal for everyday inline notices.',
  },
  {
    variant: 'solid' as const,
    label: 'Solid',
    description: 'High-emphasis filled banner for urgent or top-level system alerts.',
  },
  {
    variant: 'outline' as const,
    label: 'Outline',
    description: 'Clean transparent container framed with a semantic color border.',
  },
  {
    variant: 'bordered' as const,
    label: 'Bordered',
    description: 'Elevated surface card with a subtle semantic edge tint.',
  },
  {
    variant: 'subtle' as const,
    label: 'Subtle',
    description: 'Quiet neutral surface accented strictly by its leading icon.',
  },
  {
    variant: 'accent' as const,
    label: 'Accent',
    description: 'Logical start-edge status bar designed for editorial callouts.',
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
          <Alert
            className="h-full"
            description={item.description}
            status="info"
            title={`${item.label} Alert`}
            variant={item.variant}
          />
        </div>
      ))}
    </div>
  );
}
