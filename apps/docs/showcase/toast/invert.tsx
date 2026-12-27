'use client';

import { Button, toast } from '@ideasui/react';

export function Invert() {
  return (
    <Button
      size="sm"
      variant="outline"
      onPress={() =>
        toast('High-contrast toast', {
          invert: true,
          description: 'Uses inverted OKLCH surface polarity.',
        })
      }
    >
      Show inverted toast
    </Button>
  );
}
