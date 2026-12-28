'use client';

import { useState } from 'react';
import { Button, ButtonGroup, Calendar } from '@ideasui/react';

const SIZES = ['sm', 'md', 'lg'] as const;

export function Sizes() {
  const [size, setSize] = useState<(typeof SIZES)[number]>('md');

  return (
    <div className="flex flex-col items-center gap-4">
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
      <Calendar
        aria-label={`Calendar size ${size}`}
        defaultFocusedDate="2026-12-15"
        defaultValue="2026-12-15"
        size={size}
      />
    </div>
  );
}
