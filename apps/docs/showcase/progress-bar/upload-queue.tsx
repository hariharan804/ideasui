'use client';

import { FileArchive, FileImage, FileText } from 'lucide-react';
import { Chip, ProgressBar } from '@ideasui/react';

const UPLOADS = [
  {
    name: 'design-system-v2.fig',
    meta: '48.2 MB • Done',
    value: 100,
    color: 'success' as const,
    variant: 'solid' as const,
    status: 'Complete',
    chipColor: 'success' as const,
    icon: FileImage,
  },
  {
    name: 'release-bundle.tar.gz',
    meta: '124.8 MB • 14 MB/s',
    value: 68,
    color: 'primary' as const,
    variant: 'animated' as const,
    status: 'Uploading',
    chipColor: 'primary' as const,
    icon: FileArchive,
  },
  {
    name: 'quarterly-report.pdf',
    meta: '12.4 MB • Retrying',
    value: 32,
    color: 'warning' as const,
    variant: 'striped' as const,
    status: 'Paused',
    chipColor: 'warning' as const,
    icon: FileText,
  },
];

export function UploadQueue() {
  return (
    <div className="border-border-base bg-surface flex w-full max-w-lg flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-content-primary text-sm font-semibold">Upload Queue</p>
          <p className="text-content-muted text-xs">1 of 3 files finished</p>
        </div>
        <Chip color="primary" size="sm" variant="soft">
          Active
        </Chip>
      </div>

      <div className="flex flex-col gap-4">
        {UPLOADS.map((file) => {
          const Icon = file.icon;

          return (
            <div key={file.name} className="flex items-start gap-3">
              <div className="bg-surface-subtle text-content-secondary flex size-9 shrink-0 items-center justify-center rounded-xl">
                <Icon aria-hidden="true" className="size-4" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-content-primary truncate text-xs font-medium">
                    {file.name}
                  </span>
                  <Chip color={file.chipColor} size="sm" variant="soft">
                    {file.status}
                  </Chip>
                </div>
                <ProgressBar
                  aria-label={`Upload progress for ${file.name}`}
                  color={file.color}
                  size="sm"
                  value={file.value}
                  variant={file.variant}
                />
                <span className="text-content-muted text-[11px]">{file.meta}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
