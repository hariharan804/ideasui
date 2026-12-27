'use client';

import { useState } from 'react';
import { Button, FileUpload } from '@ideasui/react';

export function Controlled() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <FileUpload
        multiple
        description="Managed externally via React state."
        files={files}
        label="Controlled uploads"
        onFilesChange={setFiles}
      />
      <div className="flex items-center justify-between">
        <span className="text-content-muted text-xs tabular-nums">
          {files.length} file{files.length === 1 ? '' : 's'} selected
        </span>
        <Button
          isDisabled={files.length === 0}
          size="sm"
          variant="outline"
          onPress={() => setFiles([])}
        >
          Clear all
        </Button>
      </div>
    </div>
  );
}
