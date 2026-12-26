'use client';

import type { JSX } from 'react';

import { Accordion } from '@ideasui/react';

export function Nested(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Accordion defaultExpandedKeys={['theme']} variant="bordered">
        <Accordion.Item id="theme">
          <Accordion.Trigger>Theme &amp; Styling</Accordion.Trigger>
          <Accordion.Content>
            <Accordion defaultExpandedKeys={['tokens']} size="sm" variant="splitted">
              <Accordion.Item id="tokens">
                <Accordion.Trigger>OKLCH color tokens</Accordion.Trigger>
                <Accordion.Content>
                  Perceptually uniform semantic variables that adapt to light and dark themes.
                </Accordion.Content>
              </Accordion.Item>
              <Accordion.Item id="css">
                <Accordion.Trigger>Standalone CSS</Accordion.Trigger>
                <Accordion.Content>
                  Import @ideasui/styles/components/accordion.css without Tailwind.
                </Accordion.Content>
              </Accordion.Item>
            </Accordion>
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="a11y">
          <Accordion.Trigger>Accessibility</Accordion.Trigger>
          <Accordion.Content>
            Every interactive disclosure manages aria-expanded and role=&quot;region&quot;.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
