'use client';

import type { ModalPlacement } from '@ideasui/react';
import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal } from '@ideasui/react';

const PLACEMENTS: readonly ModalPlacement[] = ['center', 'top', 'bottom', 'bottom-sheet'];

export function Placement(): JSX.Element {
  const [placement, setPlacement] = useState<ModalPlacement | null>(null);

  return (
    <div className="flex flex-wrap gap-2">
      {PLACEMENTS.map((item) => (
        <Button key={item} size="sm" variant="outline" onPress={() => setPlacement(item)}>
          {item}
        </Button>
      ))}
      <Modal
        footer={
          <Button variant="solid" onPress={() => setPlacement(null)}>
            Close
          </Button>
        }
        isOpen={placement !== null}
        placement={placement ?? 'center'}
        title={`Placement: ${placement ?? 'center'}`}
        onOpenChange={(open) => {
          if (!open) {
            setPlacement(null);
          }
        }}
      >
        Anchor dialogs to the center, top, bottom, or flush bottom-sheet edge of the viewport.
      </Modal>
    </div>
  );
}
