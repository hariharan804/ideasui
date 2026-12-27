'use client';

import { useState } from 'react';
import { Checkbox, ProgressBar } from '@ideasui/react';

const TASKS = [
  { id: 'profile', label: 'Complete workspace profile' },
  { id: 'theme', label: 'Choose an OKLCH brand theme' },
  { id: 'invite', label: 'Invite Hariharan & Lavanya' },
  { id: 'deploy', label: 'Deploy first preview build' },
];

export function OnboardingCard() {
  const [done, setDone] = useState<string[]>(['profile', 'theme']);

  const toggle = (id: string, checked: boolean): void => {
    setDone((prev) => (checked ? [...prev, id] : prev.filter((item) => item !== id)));
  };

  const percent = Math.round((done.length / TASKS.length) * 100);

  return (
    <div className="border-border-base bg-surface flex w-full max-w-lg flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <p className="text-content-primary text-sm font-semibold">Getting Started</p>
          <span className="text-content-muted text-xs font-medium tabular-nums">
            {done.length}/{TASKS.length} completed
          </span>
        </div>
        <ProgressBar
          aria-label="Onboarding completion"
          color={percent === 100 ? 'success' : 'primary'}
          size="sm"
          value={percent}
        />
      </div>

      <div className="flex flex-col gap-2.5">
        {TASKS.map((task) => (
          <Checkbox
            key={task.id}
            isSelected={done.includes(task.id)}
            size="sm"
            onChange={(checked) => toggle(task.id, checked)}
          >
            {task.label}
          </Checkbox>
        ))}
      </div>
    </div>
  );
}
