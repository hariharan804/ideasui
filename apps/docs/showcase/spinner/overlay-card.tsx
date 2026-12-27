'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Card, Spinner, Switch } from '@ideasui/react';

export function OverlayCard(): JSX.Element {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Switch isSelected={isLoading} onChange={setIsLoading}>
        Simulate loading
      </Switch>
      <Card
        className="relative overflow-hidden"
        description="Monthly active users and conversion metrics."
        title="Workspace Analytics"
      >
        <p className="text-content-secondary text-sm">
          12,480 active sessions across 4 regions this week.
        </p>
        {isLoading ? (
          <div className="bg-surface/80 absolute inset-0 flex items-center justify-center backdrop-blur-[2px]">
            <Spinner label="Refreshing..." size="md" variant="gradient" />
          </div>
        ) : null}
      </Card>
    </div>
  );
}
