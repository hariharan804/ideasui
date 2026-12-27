'use client';

import { Button, toast } from '@ideasui/react';

export function Types() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" variant="outline" onPress={() => toast('Default notification')}>
        Default
      </Button>
      <Button
        color="success"
        size="sm"
        variant="soft"
        onPress={() => toast.success('Event has been created')}
      >
        Success
      </Button>
      <Button
        color="info"
        size="sm"
        variant="soft"
        onPress={() => toast.info('New version v2.4 available')}
      >
        Info
      </Button>
      <Button
        color="warning"
        size="sm"
        variant="soft"
        onPress={() => toast.warning('Storage quota is almost full')}
      >
        Warning
      </Button>
      <Button
        color="danger"
        size="sm"
        variant="soft"
        onPress={() => toast.error('Event could not be created')}
      >
        Error
      </Button>
    </div>
  );
}
