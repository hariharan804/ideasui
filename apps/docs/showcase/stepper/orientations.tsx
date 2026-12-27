'use client';

import { Stepper } from '@ideasui/react';

const STEPS = [
  { id: 'profile', title: 'Profile', description: 'Name and avatar' },
  { id: 'team', title: 'Team', description: 'Invite members' },
  { id: 'done', title: 'Complete', description: 'Start building' },
];

export function Orientations() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-8">
      <Stepper activeStep={1} orientation="horizontal" steps={STEPS} />
      <Stepper activeStep={1} orientation="vertical" steps={STEPS} />
    </div>
  );
}
