'use client';

import { Alert, Chip } from '@ideasui/react';

export function Default() {
  return (
    <div className="w-full max-w-2xl">
      <Alert
        className="shadow-xs"
        description="Install @ideasui/alert individually or import everything from the unified @ideasui/react bundle."
        status="info"
        title={
          <span className="flex items-center gap-2">
            IdeasUI v2.4 is now available
            <Chip color="primary" size="sm" variant="soft">
              New
            </Chip>
          </span>
        }
        variant="bordered"
      />
    </div>
  );
}
