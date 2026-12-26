'use client';

import type { SelectVariant } from '@ideasui/react';
import type { JSX } from 'react';

import { Select } from '@ideasui/react';

const VARIANTS: readonly SelectVariant[] = ['outline', 'filled', 'flushed', 'unstyled', 'shadow'];
const OPTIONS = [
  { id: 'a', label: 'Option A' },
  { id: 'b', label: 'Option B' },
];

export function Variants(): JSX.Element {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      {VARIANTS.map((variant) => (
        <Select
          key={variant}
          defaultSelectedKey="a"
          items={OPTIONS}
          label={variant.charAt(0).toUpperCase() + variant.slice(1)}
          variant={variant}
        />
      ))}
    </div>
  );
}
