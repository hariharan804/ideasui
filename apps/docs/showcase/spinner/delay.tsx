'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Spinner } from '@ideasui/react';

export function Delay(): JSX.Element {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <Button size="sm" variant="outline" onPress={() => setIsLoading((prev) => !prev)}>
        {isLoading ? 'Stop Loading' : 'Start Loading (500ms delay)'}
      </Button>
      <div className="border-border-base bg-surface flex h-24 w-72 items-center justify-center rounded-xl border">
        {isLoading ? (
          <Spinner delay={500} description="No flash for fast requests" label="Loading..." />
        ) : (
          <span className="text-content-secondary text-sm">Idle — click button to test delay</span>
        )}
      </div>
    </div>
  );
}
