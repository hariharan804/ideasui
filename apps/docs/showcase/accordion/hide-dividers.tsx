'use client';

import type { JSX } from 'react';

import { Accordion } from '@ideasui/react';

export function HideDividers(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Accordion hideDividers defaultExpandedKeys={['a']} variant="bordered">
        <Accordion.Item id="a">
          <Accordion.Trigger>Clean dividerless layout</Accordion.Trigger>
          <Accordion.Content>
            Use hideDividers to remove horizontal borders between adjacent items.
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="b">
          <Accordion.Trigger>Minimal visual noise</Accordion.Trigger>
          <Accordion.Content>
            Works seamlessly with both default and bordered accordion variants.
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="c">
          <Accordion.Trigger>Consistent spacing</Accordion.Trigger>
          <Accordion.Content>
            Padding and focus rings stay aligned across every item trigger.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
