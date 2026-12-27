'use client';

import { Button, toast } from '@ideasui/react';

export function Actions() {
  return (
    <Button
      size="sm"
      onPress={() =>
        toast('Changes archived', {
          description: 'Moved 3 items from your workspace.',
          action: {
            label: 'Undo',
            onClick: () => toast.success('Restored items'),
          },
          cancel: {
            label: 'Dismiss',
            onClick: () => {},
          },
        })
      }
    >
      With Action &amp; Cancel
    </Button>
  );
}
