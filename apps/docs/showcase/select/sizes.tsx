'use client';

import type { SelectSize } from '@ideasui/react';
import type { JSX } from 'react';

import { Select } from '@ideasui/react';

const SIZES: readonly SelectSize[] = ['sm', 'md', 'lg'];
const OPTIONS = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
];

export function Sizes(): JSX.Element {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      {SIZES.map((size) => (
        <Select
          key={size}
          defaultSelectedKey="react"
          items={OPTIONS}
          label={`Size "${size}"`}
          size={size}
        />
      ))}
    </div>
  );
}
