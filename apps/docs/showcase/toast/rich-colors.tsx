'use client';

import { Button, toast } from '@ideasui/react';

export function RichColors() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        color="success"
        size="sm"
        onPress={() =>
          toast.success('Deployment live', {
            description: 'All 12 regions updated cleanly.',
          })
        }
      >
        Success
      </Button>
      <Button
        color="info"
        size="sm"
        onPress={() =>
          toast.info('Review requested', {
            description: 'Lavanya requested your review.',
          })
        }
      >
        Info
      </Button>
      <Button
        color="warning"
        size="sm"
        onPress={() =>
          toast.warning('Key expiring soon', {
            description: 'Rotate your token within 5 days.',
          })
        }
      >
        Warning
      </Button>
      <Button
        color="danger"
        size="sm"
        onPress={() =>
          toast.error('Payment failed', {
            description: 'Please update your billing card.',
          })
        }
      >
        Error
      </Button>
    </div>
  );
}
