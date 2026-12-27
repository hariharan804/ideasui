'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal } from '@ideasui/react';

export function BottomSheet(): JSX.Element {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isResponsiveOpen, setIsResponsiveOpen] = useState(false);

  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" variant="outline" onPress={() => setIsSheetOpen(true)}>
        Bottom sheet
      </Button>
      <Button size="sm" variant="outline" onPress={() => setIsResponsiveOpen(true)}>
        Responsive (mobile sheet)
      </Button>

      <Modal
        showHandle
        description="Always anchors flush to the bottom edge. Drag the handle up/down to resize or below 100px to close."
        dismissHeightThreshold={100}
        footer={
          <Button variant="solid" onPress={() => setIsSheetOpen(false)}>
            Done
          </Button>
        }
        isOpen={isSheetOpen}
        placement="bottom-sheet"
        title="Bottom Sheet"
        onOpenChange={setIsSheetOpen}
      >
        Ideal for filters, quick actions, and contextual panels on both mobile and desktop.
      </Modal>

      <Modal
        showHandle
        description="Renders centered on desktop and slides up as a flush bottom sheet below the configured breakpoint."
        footer={
          <Button variant="solid" onPress={() => setIsResponsiveOpen(false)}>
            Done
          </Button>
        }
        isOpen={isResponsiveOpen}
        mobileBreakpoint={640}
        mobilePlacement="bottom"
        placement="center"
        title="Responsive Modal"
        onOpenChange={setIsResponsiveOpen}
      >
        Resize your browser below 640px (or customize via{' '}
        <code>mobileBreakpoint=&quot;md&quot;</code> or{' '}
        <code>mobileBreakpoint=&#123;768&#125;</code>) to automatically convert this modal into a
        mobile bottom sheet.
      </Modal>
    </div>
  );
}
