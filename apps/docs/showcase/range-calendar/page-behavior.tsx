'use client';

import type { RangeCalendarPageBehavior } from '@ideasui/react';

import { useState } from 'react';
import { Button, ButtonGroup, RangeCalendar } from '@ideasui/react';

const MODES: readonly { readonly value: RangeCalendarPageBehavior; readonly label: string }[] = [
  { value: 'single', label: 'Single month' },
  { value: 'visible', label: 'Visible (2 months)' },
];

export function PageBehavior() {
  const [pageBehavior, setPageBehavior] = useState<RangeCalendarPageBehavior>('single');

  return (
    <div className="flex flex-col items-center gap-4">
      <ButtonGroup size="sm" variant="outline">
        {MODES.map((mode) => (
          <Button
            key={mode.value}
            color={pageBehavior === mode.value ? 'primary' : 'neutral'}
            variant={pageBehavior === mode.value ? 'solid' : 'outline'}
            onPress={() => setPageBehavior(mode.value)}
          >
            {mode.label}
          </Button>
        ))}
      </ButtonGroup>
      <RangeCalendar
        aria-label="Page behavior range calendar"
        defaultFocusedDate="2026-12-01"
        pageBehavior={pageBehavior}
        visibleMonths={2}
      />
    </div>
  );
}
