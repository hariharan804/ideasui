'use client';

import { Alert, Button } from '@ideasui/react';

export function WithAction() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <Alert
        action={
          <Button color="warning" size="sm" variant="solid">
            Upgrade plan
          </Button>
        }
        className="shadow-xs"
        description="Your team has used 92% of the 100 GB monthly storage limit."
        status="warning"
        title="Storage quota almost full"
        variant="accent"
      />
      <Alert
        action={
          <div className="flex items-center gap-2">
            <Button size="sm" variant="ghost">
              View logs
            </Button>
            <Button color="danger" size="sm" variant="soft">
              Retry build
            </Button>
          </div>
        }
        description="Build exited with code 1 while compiling packages/core/theme."
        status="danger"
        title="CI pipeline failed"
        variant="outline"
      />
      <Alert
        action={
          <Button size="sm" variant="outline">
            Release notes
          </Button>
        }
        description="Explore updated accessible primitives, faster builds, and RTL layout polish."
        status="info"
        title="IdeasUI v2.4 is here"
        variant="bordered"
      />
    </div>
  );
}
