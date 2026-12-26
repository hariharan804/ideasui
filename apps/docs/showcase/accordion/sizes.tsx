'use client';

import type { AccordionSize } from '@ideasui/react';
import type { JSX } from 'react';

import { Accordion, Text } from '@ideasui/react';

const SIZES: readonly AccordionSize[] = ['sm', 'md', 'lg'];

export function Sizes(): JSX.Element {
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      {SIZES.map((size) => (
        <div key={size} className="flex flex-col gap-2">
          <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
            size=&quot;{size}&quot;
          </Text>
          <Accordion size={size} variant="bordered">
            <Accordion.Item id="a">
              <Accordion.Trigger>Typography scale</Accordion.Trigger>
              <Accordion.Content>Padding and text scale with the size prop.</Accordion.Content>
            </Accordion.Item>
          </Accordion>
        </div>
      ))}
    </div>
  );
}
