'use client';

import type { JSX } from 'react';

import { Accordion, Text } from '@ideasui/react';

export function Disabled(): JSX.Element {
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
          Single disabled item
        </Text>
        <Accordion variant="bordered">
          <Accordion.Item id="a">
            <Accordion.Trigger>Active item</Accordion.Trigger>
            <Accordion.Content>This item expands normally.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item isDisabled id="b">
            <Accordion.Trigger>Locked item</Accordion.Trigger>
            <Accordion.Content>Unavailable in your current plan.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      </div>

      <div className="flex flex-col gap-1.5">
        <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
          Entire accordion disabled
        </Text>
        <Accordion isDisabled variant="bordered">
          <Accordion.Item id="a">
            <Accordion.Trigger>Section one</Accordion.Trigger>
            <Accordion.Content>Disabled content.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      </div>
    </div>
  );
}
