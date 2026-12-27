'use client';

import { Button, toast, type ToastPosition } from '@ideasui/react';

const POSITIONS: ToastPosition[] = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

export function Positions() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {POSITIONS.map((position) => (
        <Button
          key={position}
          size="sm"
          variant="outline"
          onPress={() =>
            toast(`Toast at ${position}`, {
              position,
              description: 'Swipe adapts to this position.',
            })
          }
        >
          {position}
        </Button>
      ))}
    </div>
  );
}
