'use client';

import { FileUpload } from '@ideasui/react';

export function Sizes() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <FileUpload description="Compact dropzone" label="Small (sm)" size="sm" />
      <FileUpload description="Default dropzone" label="Medium (md)" size="md" />
      <FileUpload description="Spacious dropzone" label="Large (lg)" size="lg" />
    </div>
  );
}
