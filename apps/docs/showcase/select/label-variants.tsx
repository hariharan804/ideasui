'use client';

import type { SelectLabelVariant } from '@ideasui/react';
import type { JSX } from 'react';

import { Select } from '@ideasui/react';

const LABEL_VARIANTS: readonly SelectLabelVariant[] = [
  'default',
  'inside-fixed',
  'inside-floating',
  'floating',
];
const OPTIONS = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
];

export function LabelVariants(): JSX.Element {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      {LABEL_VARIANTS.map((labelVariant) => (
        <Select
          key={labelVariant}
          defaultSelectedKey="react"
          items={OPTIONS}
          label={`labelVariant="${labelVariant}"`}
          labelVariant={labelVariant}
        />
      ))}
    </div>
  );
}
