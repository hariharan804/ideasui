'use client';

import type { JSX } from 'react';

import { Accordion } from '@ideasui/react';

export function Default(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Accordion defaultExpandedKeys={['faq-1']}>
        <Accordion.Item id="faq-1">
          <Accordion.Trigger>What is IdeasUI?</Accordion.Trigger>
          <Accordion.Content>
            A React component library built with Tailwind CSS v4, React Aria, and OKLCH tokens.
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="faq-2">
          <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
          <Accordion.Content>
            Yes — every component targets WCAG 2.1 AA and passes vitest-axe with zero violations.
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="faq-3">
          <Accordion.Trigger>Does it support standalone CSS?</Accordion.Trigger>
          <Accordion.Content>
            Import component stylesheets from @ideasui/styles when using without Tailwind.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
