'use client';

import type { ModalSize } from '@ideasui/react';
import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal } from '@ideasui/react';

const SIZES: readonly ModalSize[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'];

export function Sizes(): JSX.Element {
  const [activeSize, setActiveSize] = useState<ModalSize | null>(null);

  return (
    <div className="flex flex-wrap gap-2">
      {SIZES.map((size) => (
        <Button key={size} size="sm" variant="outline" onPress={() => setActiveSize(size)}>
          {size}
        </Button>
      ))}
      <Modal
        footer={
          <Button variant="solid" onPress={() => setActiveSize(null)}>
            Close
          </Button>
        }
        isOpen={activeSize !== null}
        size={activeSize ?? 'md'}
        title={`Modal size="${activeSize ?? 'md'}"`}
        onOpenChange={(open) => {
          if (!open) {
            setActiveSize(null);
          }
        }}
      >
        Use the size prop to adjust the maximum width of the dialog surface cleanly.
      </Modal>
    </div>
  );
}
