'use client';

import { FolderPlus, Upload } from 'lucide-react';
import { Button, Chip, EmptyState } from '@ideasui/react';

export function Default() {
  return (
    <div className="w-full max-w-xl">
      <EmptyState
        action={
          <>
            <Button color="primary">
              <FolderPlus aria-hidden="true" className="size-4" />
              Create project
            </Button>
            <Button variant="outline">
              <Upload aria-hidden="true" className="size-4" />
              Import template
            </Button>
          </>
        }
        className="bg-surface shadow-xs"
        classNames={{
          media: 'bg-primary-subtle text-primary ring-primary/15 size-14 rounded-2xl ring-8',
        }}
        description="Start from scratch or import an existing repository to organize components, tokens, and docs in one place."
        icon={<FolderPlus aria-hidden="true" className="size-6" />}
        title={
          <span className="inline-flex items-center gap-2">
            No projects yet
            <Chip color="primary" size="sm" variant="soft">
              Workspace
            </Chip>
          </span>
        }
        variant="bordered"
      />
    </div>
  );
}
