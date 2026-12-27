'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal } from '@ideasui/react';

const PARAGRAPHS = Array.from({ length: 10 }, (_, index) => index + 1);

export function Scroll(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onPress={() => setIsOpen(true)}>
        Scrollable Body
      </Button>
      <Modal
        hasFooterDivider
        hasHeaderDivider
        description="Header and footer stay pinned while body scrolls."
        footer={
          <Button variant="solid" onPress={() => setIsOpen(false)}>
            Accept
          </Button>
        }
        isOpen={isOpen}
        scrollBehavior="inside"
        title="Terms of Service"
        onOpenChange={setIsOpen}
      >
        <div className="flex flex-col gap-3">
          {PARAGRAPHS.map((num) => (
            <p key={num}>
              Section {num}. IdeasUI components follow WCAG 2.1 AA accessibility guidelines and
              support keyboard navigation, reduced motion, and semantic OKLCH design tokens.
            </p>
          ))}
        </div>
      </Modal>
    </>
  );
}
