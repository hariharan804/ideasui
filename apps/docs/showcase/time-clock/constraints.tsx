'use client';

import { Chip, TimeClock } from '@ideasui/react';

export function Constraints() {
  return (
    <div className="flex flex-col items-center gap-3">
      <TimeClock defaultValue="10:00" hourCycle={24} maxTime="18:00" minTime="09:00" />
      <div className="flex items-center gap-2 text-xs">
        <Chip color="warning" size="sm" variant="soft">
          Business hours only: 09:00 – 18:00
        </Chip>
      </div>
    </div>
  );
}
