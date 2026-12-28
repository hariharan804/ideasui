'use client';

import { useState } from 'react';
import { Chip, TimePicker } from '@ideasui/react';

const SIZES = ['sm', 'md', 'lg'] as const;
const VARIANT_ITEMS = [
  { variant: 'outline', label: 'Outline', hint: 'Default forms & settings' },
  { variant: 'filled', label: 'Filled', hint: 'Compact filter toolbars' },
  { variant: 'shadow', label: 'Shadow', hint: 'Floating booking widgets' },
  { variant: 'flushed', label: 'Flushed', hint: 'Minimal inline editors' },
] as const;

export function Variants() {
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-content-secondary text-xs font-medium">Density:</span>
        {SIZES.map((item) => (
          <Chip
            key={item}
            color={size === item ? 'primary' : 'neutral'}
            isSelected={size === item}
            mode="selectable"
            size="sm"
            variant={size === item ? 'solid' : 'soft'}
            onChange={() => setSize(item)}
          >
            {item.toUpperCase()}
          </Chip>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {VARIANT_ITEMS.map((item) => (
          <div
            key={item.variant}
            className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs"
          >
            <TimePicker
              defaultValue="09:30"
              description={item.hint}
              label={item.label}
              size={size}
              variant={item.variant}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
