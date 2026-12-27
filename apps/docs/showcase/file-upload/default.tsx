'use client';

import { useState } from 'react';
import { FileUpload, type FileRejection } from '@ideasui/react';

const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export function Default() {
  const [rejections, setRejections] = useState<FileRejection[]>([]);

  return (
    <div className="w-full max-w-lg">
      <FileUpload
        multiple
        accept="image/png,image/jpeg,application/pdf"
        description="PNG, JPG, or PDF up to 5 MB each."
        errorMessage={rejections.map((r) => r.message).join(' ')}
        isInvalid={rejections.length > 0}
        label="Attachments"
        maxSize={MAX_SIZE_BYTES}
        onFileReject={(next) => setRejections(next)}
        onFilesChange={() => setRejections([])}
      />
    </div>
  );
}
