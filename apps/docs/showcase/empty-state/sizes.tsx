'use client';

import { SearchX } from 'lucide-react';
import { EmptyState } from '@ideasui/react';

export function Sizes() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <EmptyState
        description="Compact density for tables and popovers."
        icon={<SearchX aria-hidden="true" />}
        size="sm"
        title="Small (sm)"
        variant="surface"
      />
      <EmptyState
        description="Balanced spacing for cards and sections."
        icon={<SearchX aria-hidden="true" />}
        size="md"
        title="Medium (md)"
        variant="surface"
      />
      <EmptyState
        description="Generous padding for full-page zero states."
        icon={<SearchX aria-hidden="true" />}
        size="lg"
        title="Large (lg)"
        variant="surface"
      />
    </div>
  );
}
