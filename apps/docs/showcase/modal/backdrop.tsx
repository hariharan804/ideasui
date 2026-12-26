'use client';

import type { ModalBackdropVariant } from '@ideasui/react';
import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal } from '@ideasui/react';

const BACKDROPS: readonly ModalBackdropVariant[] = ['opaque', 'blur', 'transparent'];

export function Backdrop(): JSX.Element {
  const [backdrop, setBackdrop] = useState<ModalBackdropVariant | null>(null);

  return (
    <div className="flex flex-wrap gap-2">
      {BACKDROPS.map((item) => (
        <Button key={item} size="sm" variant="outline" onPress={() => setBackdrop(item)}>
          {item}
        </Button>
      ))}
      <Modal
        backdrop={backdrop ?? 'opaque'}
        footer={
          <Button variant="solid" onPress={() => setBackdrop(null)}>
            Close
          </Button>
        }
        isOpen={backdrop !== null}
        title={`Backdrop: ${backdrop ?? 'opaque'}`}
        onOpenChange={(open) => {
          if (!open) {
            setBackdrop(null);
          }
        }}
      >
        Choose between opaque dimmer, frosted glass blur, or transparent backdrop overlays.
      </Modal>
    </div>
  );
}
