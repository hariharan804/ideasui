'use client';

import type { JSX } from 'react';

import { Globe } from 'lucide-react';
import { Select } from '@ideasui/react';

const FRAMEWORKS = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
  { id: 'svelte', label: 'Svelte', isDisabled: true },
  { id: 'solid', label: 'Solid' },
];

export function Shorthand(): JSX.Element {
  return (
    <div className="w-full max-w-xs">
      <Select
        defaultSelectedKey="react"
        description="Single component shorthand usage mirroring InputField."
        items={FRAMEWORKS}
        label="Framework"
        placeholder="Select a framework"
        startContent={<Globe className="size-4" />}
      />
    </div>
  );
}
