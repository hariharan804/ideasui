'use client';

import { useState } from 'react';
import { FileUpload, type FileRejection } from '@ideasui/react';

export function Multiple() {
  const [rejections, setRejections] = useState<FileRejection[]>([]);

  return (
    <div className="w-full max-w-lg">
      <FileUpload
        multiple
        accept="image/*,.pdf"
        description="Upload up to 4 images or PDFs (max 5 MB each)."
        errorMessage={rejections.map((r) => r.message).join(' ')}
        isInvalid={rejections.length > 0}
        label="Product assets"
        maxFiles={4}
        maxSize={5 * 1024 * 1024}
        onFileReject={(next) => setRejections(next)}
        onFilesChange={() => setRejections([])}
      />
    </div>
  );
}
