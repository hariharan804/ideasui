'use client';

import { useState } from 'react';
import { Button, ButtonGroup, TimeClockPicker } from '@ideasui/react';

const SIZES = ['sm', 'md', 'lg'] as const;
const VARIANTS = ['outline', 'filled', 'shadow', 'flushed'] as const;

export function SizesVariants() {
  const [size, setSize] = useState<(typeof SIZES)[number]>('md');

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-5">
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
      <div className="flex flex-col gap-4">
        {VARIANTS.map((variant) => (
          <TimeClockPicker
            key={variant}
            defaultValue="09:30"
            label={`${variant.charAt(0).toUpperCase()}${variant.slice(1)}`}
            size={size}
            variant={variant}
          />
        ))}
      </div>
    </div>
  );
}
