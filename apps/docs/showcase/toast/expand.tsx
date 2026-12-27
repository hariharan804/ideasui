'use client';

import { Button, toast } from '@ideasui/react';

export function Expand() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        size="sm"
        onPress={() => {
          toast('First update');
          toast.info('Second update');
          toast.success('Third update');
        }}
      >
        Show 3 stacked toasts
      </Button>
      <span className="text-content-muted text-xs">Hover over the stack to expand smoothly.</span>
    </div>
  );
}
