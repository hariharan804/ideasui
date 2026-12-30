'use client';

import type { TimeClockValue } from '@ideasui/react';

import { useState } from 'react';
import { Button, Chip, Drawer, formatClockTime, TimeClock } from '@ideasui/react';

export function InDrawer() {
  const [open, setOpen] = useState(false);
  const [alarmTime, setAlarmTime] = useState<TimeClockValue>({ hour: 7, minute: 30, second: 0 });

  return (
    <div className="flex flex-col items-center gap-3">
      <Drawer isOpen={open} placement="end" size="sm" onOpenChange={setOpen}>
        <Drawer.Trigger>
          <Button color="primary">Set Alarm Time</Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Daily Alarm</Drawer.Title>
            <Drawer.Description>
              Pick an hour and drag to your preferred minute. The drawer closes automatically on
              completion.
            </Drawer.Description>
          </Drawer.Header>
          <Drawer.Body className="flex items-center justify-center py-6">
            <TimeClock
              value={alarmTime}
              variant="flat"
              onChange={setAlarmTime}
              onComplete={() => setOpen(false)}
            />
          </Drawer.Body>
          <Drawer.Footer>
            <Button color="primary" size="sm" onPress={() => setOpen(false)}>
              Done
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>

      <div className="flex items-center gap-2 text-xs">
        <span className="text-content-muted">Scheduled alarm:</span>
        <Chip color="success" size="sm" variant="soft">
          {formatClockTime(alarmTime, 12)}
        </Chip>
      </div>
    </div>
  );
}
