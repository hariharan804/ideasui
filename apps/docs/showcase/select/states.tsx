'use client';

import type { JSX } from 'react';

import { Select } from '@ideasui/react';

const OPTIONS = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
];

export function States(): JSX.Element {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Select isRequired items={OPTIONS} label="Required" placeholder="Pick one" />
      <Select
        isInvalid
        errorMessage="Please select a valid framework."
        items={OPTIONS}
        label="Invalid"
      />
      <Select isDisabled defaultSelectedKey="react" items={OPTIONS} label="Disabled" />
      <Select isReadOnly defaultSelectedKey="vue" items={OPTIONS} label="Read-only" />
    </div>
  );
}
