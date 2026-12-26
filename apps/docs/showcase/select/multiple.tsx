'use client';

import type { JSX } from 'react';

import { Select } from '@ideasui/react';

const SKILLS = [
  { id: 'react', label: 'React' },
  { id: 'ts', label: 'TypeScript' },
  { id: 'tailwind', label: 'Tailwind CSS' },
  { id: 'aria', label: 'React Aria' },
];

export function Multiple(): JSX.Element {
  return (
    <div className="w-full max-w-sm">
      <Select
        defaultSelectedKeys={['react', 'ts']}
        description="Selected items appear as dismissible Chip tags."
        items={SKILLS}
        label="Skills"
        maxVisibleChips={3}
        placeholder="Choose skills"
        selectionMode="multiple"
      />
    </div>
  );
}
