'use client';

import { useState } from 'react';
import { Button, ButtonGroup, DateRangePicker } from '@ideasui/react';

const SIZES = ['sm', 'md', 'lg'] as const;
const VARIANTS = ['outline', 'filled', 'shadow', 'flushed'] as const;

export function VariantsSizes() {
  const [size, setSize] = useState<(typeof SIZES)[number]>('md');

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-5">
      <div className="flex justify-center">
        <ButtonGroup size="sm" variant="outline">
          {SIZES.map((item) => (
            <Button
              key={item}
              color={size === item ? 'primary' : 'neutral'}
              variant={size === item ? 'solid' : 'outline'}
              onPress={() => setSize(item)}
            >
              {item.toUpperCase()}
            </Button>
          ))}
        </ButtonGroup>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {VARIANTS.map((variant) => (
          <DateRangePicker
            key={variant}
            defaultFocusedDate="2026-12-01"
            label={`${variant.charAt(0).toUpperCase()}${variant.slice(1)}`}
            placeholder={`Select range (${variant})`}
            size={size}
            variant={variant}
          />
        ))}
      </div>
    </div>
  );
}
