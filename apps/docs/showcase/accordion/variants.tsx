'use client';

import type { AccordionVariant } from '@ideasui/react';
import type { JSX } from 'react';

import { Accordion, Text } from '@ideasui/react';

const VARIANTS: readonly AccordionVariant[] = ['default', 'bordered', 'splitted', 'shadow'];

export function Variants(): JSX.Element {
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
            {variant}
          </Text>
          <Accordion defaultExpandedKeys={['a']} variant={variant}>
            <Accordion.Item id="a">
              <Accordion.Trigger>Design tokens</Accordion.Trigger>
              <Accordion.Content>Unified OKLCH semantic palette.</Accordion.Content>
            </Accordion.Item>
            <Accordion.Item id="b">
              <Accordion.Trigger>Accessibility</Accordion.Trigger>
              <Accordion.Content>WCAG 2.1 AA out of the box.</Accordion.Content>
            </Accordion.Item>
          </Accordion>
        </div>
      ))}
    </div>
  );
}
