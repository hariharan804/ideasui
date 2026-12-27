'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Card, Spinner } from '@ideasui/react';

export function OverlayWrapper(): JSX.Element {
  const [isSpinning, setIsSpinning] = useState(true);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex justify-end">
        <Button size="sm" variant="outline" onPress={() => setIsSpinning((prev) => !prev)}>
          {isSpinning ? 'Finish Sync' : 'Refresh Data'}
        </Button>
      </div>
      <Spinner
        backdropBlur
        description="Syncing 248 records..."
        isSpinning={isSpinning}
        label="Updating report"
        variant="ring"
      >
        <Card className="p-5">
          <p className="text-content-primary text-sm font-semibold">Quarterly Revenue</p>
          <p className="text-content-secondary mt-1 text-2xl font-bold">$128,450</p>
          <p className="text-content-muted mt-2 text-xs">Last updated 2 minutes ago</p>
        </Card>
      </Spinner>
    </div>
  );
}
