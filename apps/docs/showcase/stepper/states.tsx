'use client';

import { Stepper } from '@ideasui/react';

export function States() {
  return (
    <div className="w-full max-w-2xl">
      <Stepper
        activeStep={1}
        steps={[
          { id: 'auth', title: 'Auth', status: 'completed', description: 'Verified' },
          { id: 'build', title: 'Build', status: 'loading', description: 'Compiling...' },
          { id: 'tests', title: 'Tests', status: 'error', description: '2 failed' },
          { id: 'notes', title: 'Notes', isOptional: true, isDisabled: true },
        ]}
      />
    </div>
  );
}
