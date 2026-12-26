'use client';

import type { AccordionItemConfig } from '@ideasui/react';
import type { JSX } from 'react';

import { Accordion } from '@ideasui/react';

const FAQ_ITEMS: readonly AccordionItemConfig[] = [
  {
    id: 'what',
    title: 'What is Single Component (Shorthand)?',
    content: 'Pass an items array directly to <Accordion /> without nesting sub-components.',
  },
  {
    id: 'compound',
    title: 'Does compound mode still work?',
    content: 'Yes — use <Accordion.Item>, <Accordion.Trigger>, and <Accordion.Content> anytime.',
  },
  {
    id: 'a11y',
    title: 'Is it accessible?',
    content: 'Both shorthand and compound APIs render the exact same React Aria primitives.',
  },
];

export function Shorthand(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Accordion defaultExpandedKeys={['what']} items={FAQ_ITEMS} variant="bordered" />
    </div>
  );
}
