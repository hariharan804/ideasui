'use client';

import { Alert } from '@ideasui/react';

const STATUS_ITEMS = [
  {
    status: 'default' as const,
    title: 'Scheduled maintenance',
    description: 'Read-only mode will run Sunday from 02:00 to 03:00 UTC.',
  },
  {
    status: 'info' as const,
    title: 'New billing cycle started',
    description: 'Your next invoice will be generated on February 1, 2027.',
  },
  {
    status: 'success' as const,
    title: 'Production deployment live',
    description: 'All 12 edge regions are serving commit 9f4a21c with zero errors.',
  },
  {
    status: 'warning' as const,
    title: 'API key expiring in 5 days',
    description: 'Rotate your production token soon to prevent service interruption.',
  },
  {
    status: 'danger' as const,
    title: 'Payment method declined',
    description: 'Update your card details within 48 hours to keep your workspace active.',
  },
];

export function Statuses() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      {STATUS_ITEMS.map((item) => (
        <Alert
          key={item.status}
          description={item.description}
          status={item.status}
          title={item.title}
        />
      ))}
    </div>
  );
}
