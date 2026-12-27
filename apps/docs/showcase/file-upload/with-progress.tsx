'use client';

import { useEffect, useState } from 'react';
import { FileUpload, ProgressBar } from '@ideasui/react';

export function WithProgress() {
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState(0);

  const handleFilesChange = (next: File[]): void => {
    setFiles(next);
    setProgress(next.length > 0 ? 12 : 0);
  };

  useEffect(() => {
    if (files.length === 0) {
      return;
    }

    const timer = globalThis.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          globalThis.clearInterval(timer);

          return 100;
        }

        return Math.min(100, prev + 22);
      });
    }, 350);

    return () => globalThis.clearInterval(timer);
  }, [files.length]);

  const fileSuffix = files.length === 1 ? '' : 's';
  const progressLabel =
    progress === 100 ? `${files.length} file${fileSuffix} uploaded` : 'Uploading files...';

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <FileUpload
        multiple
        description="Select files to preview simulated upload progress."
        files={files}
        label="Upload with progress"
        onFilesChange={handleFilesChange}
      />
      {files.length > 0 && (
        <div className="border-border-base bg-surface rounded-xl border p-3.5 shadow-xs">
          <ProgressBar
            showValueLabel
            color={progress === 100 ? 'success' : 'primary'}
            label={progressLabel}
            size="sm"
            value={progress}
            variant={progress === 100 ? 'solid' : 'animated'}
          />
        </div>
      )}
    </div>
  );
}
