'use client';

import type { JSX } from 'react';

import { Accordion } from '@ideasui/react';

export function HeadingLevels(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Accordion defaultExpandedKeys={['h2']} variant="bordered">
        <Accordion.Item id="h2">
          <Accordion.Trigger as="h2">Heading level h2</Accordion.Trigger>
          <Accordion.Content>
            Use as=&quot;h2&quot; when the accordion sits directly under a page title (h1).
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="h3">
          <Accordion.Trigger as="h3">Heading level h3 (default)</Accordion.Trigger>
          <Accordion.Content>
            Default semantic heading level suitable for most subsections.
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="h4">
          <Accordion.Trigger as="h4">Heading level h4</Accordion.Trigger>
          <Accordion.Content>
            Matches deeply nested documentation or settings outlines.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
