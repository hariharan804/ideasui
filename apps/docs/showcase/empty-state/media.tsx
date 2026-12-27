'use client';

import { CloudUpload } from 'lucide-react';
import { EmptyState } from '@ideasui/react';

export function Media() {
  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
      <EmptyState
        description="Bare icon with no box."
        icon={<CloudUpload aria-hidden="true" className="size-7" />}
        mediaVariant="default"
        size="sm"
        title="Default"
        variant="bordered"
      />
      <EmptyState
        description="Tinted rounded tile."
        icon={<CloudUpload aria-hidden="true" />}
        mediaVariant="icon"
        size="sm"
        title="Icon"
        variant="bordered"
      />
      <EmptyState
        description="Bordered surface tile."
        icon={<CloudUpload aria-hidden="true" />}
        mediaVariant="outline"
        size="sm"
        title="Outline"
        variant="bordered"
      />
    </div>
  );
}
