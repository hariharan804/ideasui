'use client';

import { useState } from 'react';
import { Button, ProgressBar } from '@ideasui/react';

export function Controlled() {
  const [value, setValue] = useState(40);

  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <ProgressBar
        showValueLabel
        color={value === 100 ? 'success' : 'primary'}
        label={value === 100 ? 'Upload complete' : 'Uploading release bundle...'}
        value={value}
        variant={value === 100 ? 'solid' : 'animated'}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onPress={() => setValue((v) => Math.max(0, v - 20))}>
          -20%
        </Button>
        <Button size="sm" variant="solid" onPress={() => setValue((v) => Math.min(100, v + 20))}>
          +20%
        </Button>
        <Button size="sm" variant="ghost" onPress={() => setValue(0)}>
          Reset
        </Button>
      </div>
    </div>
  );
}
