'use client';

import type { JSX } from 'react';

import { Accordion } from '@ideasui/react';

export function HideIndicator(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Accordion defaultExpandedKeys={['a']} variant="default">
        <Accordion.Item id="a">
          <Accordion.Trigger hideIndicator>Overview</Accordion.Trigger>
          <Accordion.Content>
            Minimal trigger style with the chevron indicator hidden via hideIndicator.
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="b">
          <Accordion.Trigger hideIndicator>Release notes</Accordion.Trigger>
          <Accordion.Content>
            Keyboard focus and aria-expanded semantics remain fully active.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
