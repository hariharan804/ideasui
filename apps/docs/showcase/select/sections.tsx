'use client';

import type { JSX } from 'react';

import { Select } from '@ideasui/react';

export function Sections(): JSX.Element {
  return (
    <div className="w-full max-w-xs">
      <Select defaultSelectedKey="react">
        <Select.Label>Technology</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Choose a technology" />
        </Select.Trigger>
        <Select.Popover>
          <Select.ListBox>
            <Select.Section title="Frontend">
              <Select.Option description="Component UI library" id="react">
                React
              </Select.Option>
              <Select.Option description="Progressive framework" id="vue">
                Vue
              </Select.Option>
            </Select.Section>
            <Select.Section title="Backend">
              <Select.Option description="JS runtime" id="node">
                Node.js
              </Select.Option>
              <Select.Option description="Fast TS runtime" id="bun">
                Bun
              </Select.Option>
            </Select.Section>
          </Select.ListBox>
        </Select.Popover>
      </Select>
    </div>
  );
}
