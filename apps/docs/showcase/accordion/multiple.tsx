'use client';

import type { JSX } from 'react';

import { Accordion } from '@ideasui/react';

export function Multiple(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Accordion defaultExpandedKeys={['a', 'b']} selectionMode="multiple" variant="splitted">
        <Accordion.Item id="a">
          <Accordion.Trigger>Section A</Accordion.Trigger>
          <Accordion.Content>Both sections can stay open at the same time.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="b">
          <Accordion.Trigger>Section B</Accordion.Trigger>
          <Accordion.Content>Useful for filters, FAQs, and settings panels.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="c">
          <Accordion.Trigger>Section C</Accordion.Trigger>
          <Accordion.Content>Toggle independently without closing others.</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
