'use client';

import { useState } from 'react';
import { Alert, FileUpload, type FileRejection } from '@ideasui/react';

export function Validation() {
  const [rejections, setRejections] = useState<FileRejection[]>([]);

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <FileUpload
        multiple
        accept="image/png,image/jpeg"
        description="Only PNG or JPG files under 1 MB are accepted."
        isInvalid={rejections.length > 0}
        label="Avatar uploads"
        maxFiles={3}
        maxSize={1024 * 1024}
        onFileReject={(next) => setRejections(next)}
        onFilesChange={() => setRejections([])}
      />
      {rejections.length > 0 && (
        <Alert
          isDismissable
          description={rejections.map((r) => r.message).join(' ')}
          size="sm"
          status="danger"
          title="Some files were rejected"
          variant="soft"
          onClose={() => setRejections([])}
        />
      )}
    </div>
  );
}
