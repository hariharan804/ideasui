'use client';

import { FileUpload } from '@ideasui/react';

export function States() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <FileUpload
        isRequired
        description="Required field indicator."
        label="Required"
        variant="compact"
      />
      <FileUpload
        isDisabled
        description="Interactions are disabled."
        label="Disabled"
        variant="compact"
      />
      <FileUpload
        isReadOnly
        description="Cannot add or remove files."
        label="Read-only"
        variant="compact"
      />
      <FileUpload
        isInvalid
        errorMessage="Please attach a signed PDF document."
        label="Invalid"
        variant="compact"
      />
    </div>
  );
}
