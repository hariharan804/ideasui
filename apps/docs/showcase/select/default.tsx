'use client';

import type { JSX } from 'react';

import { Select } from '@ideasui/react';

export function Default(): JSX.Element {
  return (
    <div className="w-full max-w-xs">
      <Select defaultSelectedKey="pro" variant="outline">
        <Select.Label>Plan</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Choose a plan" />
        </Select.Trigger>
        <Select.Popover>
          <Select.ListBox>
            <Select.Option id="free">Free</Select.Option>
            <Select.Option id="pro">Pro</Select.Option>
            <Select.Option id="enterprise">Enterprise</Select.Option>
          </Select.ListBox>
        </Select.Popover>
        <Select.Description>You can upgrade or downgrade anytime.</Select.Description>
      </Select>
    </div>
  );
}
