'use client';

import { Alert, Text } from '@ideasui/react';

export function Sizes() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Text
          className="text-content-muted text-[10px] font-semibold tracking-wider uppercase"
          variant="caption"
        >
          Small (sm)
        </Text>
        <Alert
          description="Compact inline notice for tables, popovers, and dense forms."
          size="sm"
          status="success"
          title="Verification complete"
          variant="bordered"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Text
          className="text-content-muted text-[10px] font-semibold tracking-wider uppercase"
          variant="caption"
        >
          Medium (md — default)
        </Text>
        <Alert
          description="Balanced padding and typography for cards and page sections."
          size="md"
          status="success"
          title="Verification complete"
          variant="bordered"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Text
          className="text-content-muted text-[10px] font-semibold tracking-wider uppercase"
          variant="caption"
        >
          Large (lg)
        </Text>
        <Alert
          description="Generous spacing for hero announcements and full-page feedback."
          size="lg"
          status="success"
          title="Verification complete"
          variant="bordered"
        />
      </div>
    </div>
  );
}
