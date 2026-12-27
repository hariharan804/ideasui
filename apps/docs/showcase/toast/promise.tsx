'use client';

import { Button, toast } from '@ideasui/react';

function saveWorkspace(): Promise<{ count: number }> {
  return new Promise((resolve) => {
    globalThis.setTimeout(() => resolve({ count: 5 }), 1600);
  });
}

export function PromiseDemo() {
  return (
    <Button
      size="sm"
      onPress={() => {
        void toast.promise(saveWorkspace, {
          loading: 'Saving workspace...',
          success: (data) => `Saved ${data.count} components`,
          error: 'Could not save workspace.',
        });
      }}
    >
      Run async promise
    </Button>
  );
}
