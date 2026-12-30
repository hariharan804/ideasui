'use client';

import { useState } from 'react';
import { Button, ButtonGroup, TimeClock } from '@ideasui/react';

const SIZES = ['sm', 'md', 'lg'] as const;
const VARIANTS = ['bordered', 'surface', 'shadow', 'flat'] as const;

export function SizesVariants() {
  const [size, setSize] = useState<(typeof SIZES)[number]>('sm');

  return (
    <div className="flex flex-col items-center gap-5">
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
      <div className="grid grid-cols-2 gap-6 max-sm:grid-cols-1">
        {VARIANTS.map((variant) => (
          <div key={variant} className="flex flex-col items-center gap-2">
            <span className="text-content-secondary text-xs font-semibold tracking-wide uppercase">
              {variant}
            </span>
            <TimeClock defaultValue="09:30" size={size} variant={variant} />
          </div>
        ))}
      </div>
    </div>
  );
}
