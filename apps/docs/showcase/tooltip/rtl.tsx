'use client';

import type { JSX } from 'react';

import { Button, Tooltip } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div dir="rtl">
      <Tooltip>
        <Tooltip.Trigger>
          <Button variant="outline">مرّر المؤشر هنا</Button>
        </Tooltip.Trigger>
        <Tooltip.Content>تلميح يدعم اتجاه RTL</Tooltip.Content>
      </Tooltip>
    </div>
  );
}
