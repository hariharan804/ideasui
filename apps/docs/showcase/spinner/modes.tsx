'use client';

import type { SpinnerBackdrop } from '@ideasui/react';
import type { JSX } from 'react';

import { useEffect, useState } from 'react';
import { Button, Card, Spinner } from '@ideasui/react';

const BACKDROPS: readonly SpinnerBackdrop[] = ['blur', 'solid', 'opaque', 'transparent'];

export function Modes(): JSX.Element {
  const [backdrop, setBackdrop] = useState<SpinnerBackdrop>('blur');
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    if (!showOverlay) {
      return;
    }

    const timer = globalThis.setTimeout(() => {
      setShowOverlay(false);
    }, 2000);

    return () => {
      globalThis.clearTimeout(timer);
    };
  }, [showOverlay]);

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {BACKDROPS.map((item) => (
          <Button
            key={item}
            size="xs"
            variant={backdrop === item ? 'solid' : 'outline'}
            onPress={() => setBackdrop(item)}
          >
            {item}
          </Button>
        ))}
        <Button color="primary" size="xs" variant="soft" onPress={() => setShowOverlay(true)}>
          Preview Window Overlay (2s)
        </Button>
      </div>

      <Spinner
        isSpinning
        backdrop={backdrop}
        description={`backdrop="${backdrop}"`}
        label='visualVariant="full"'
        variant="dual-ring"
        visualVariant="full"
      >
        <Card className="p-5">
          <p className="text-content-primary text-sm font-semibold">Workspace Analytics</p>
          <p className="text-content-secondary mt-1 text-2xl font-bold">94.8% uptime</p>
          <p className="text-content-muted mt-2 text-xs">
            Switch backdrop buttons above to compare blur, solid, opaque, and transparent.
          </p>
        </Card>
      </Spinner>

      <Spinner
        backdrop={backdrop}
        description="Closes automatically in 2 seconds"
        isSpinning={showOverlay}
        label="Window overlay loading..."
        size="xl"
        variant="ring"
        visualVariant="overlay"
      />
    </div>
  );
}
