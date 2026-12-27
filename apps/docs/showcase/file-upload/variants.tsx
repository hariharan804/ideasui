'use client';

import { useState } from 'react';
import { FileUpload, Text, type FileRejection, type FileUploadVariant } from '@ideasui/react';

const VARIANT_ITEMS: readonly {
  readonly variant: FileUploadVariant;
  readonly label: string;
  readonly description: string;
  readonly accept: string;
  readonly maxSize: number;
}[] = [
  {
    variant: 'dropzone',
    label: 'Dropzone (default)',
    description: 'PNG, JPG up to 5 MB',
    accept: 'image/png,image/jpeg',
    maxSize: 5 * 1024 * 1024,
  },
  {
    variant: 'card',
    label: 'Card',
    description: 'PDF or DOCX up to 10 MB',
    accept: '.pdf,.docx,application/pdf',
    maxSize: 10 * 1024 * 1024,
  },
  {
    variant: 'compact',
    label: 'Compact',
    description: 'CSV up to 2 MB',
    accept: '.csv,text/csv',
    maxSize: 2 * 1024 * 1024,
  },
  {
    variant: 'button',
    label: 'Button',
    description: 'PDF resume up to 2 MB',
    accept: '.pdf,application/pdf',
    maxSize: 2 * 1024 * 1024,
  },
];

export function Variants() {
  const [errors, setErrors] = useState<Partial<Record<FileUploadVariant, string>>>({});

  const handleReject = (variant: FileUploadVariant, rejections: FileRejection[]): void => {
    setErrors((prev) => ({
      ...prev,
      [variant]: rejections.map((r) => r.message).join(' '),
    }));
  };

  const clearError = (variant: FileUploadVariant): void => {
    setErrors((prev) => ({ ...prev, [variant]: undefined }));
  };

  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      {VARIANT_ITEMS.map((item) => {
        const message = errors[item.variant];

        return (
          <div key={item.variant} className="flex flex-col gap-1.5">
            <Text
              className="text-content-muted text-[10px] font-semibold tracking-wider uppercase"
              variant="caption"
            >
              {item.label}
            </Text>
            <FileUpload
              accept={item.accept}
              description={item.description}
              errorMessage={message}
              isInvalid={Boolean(message)}
              maxSize={item.maxSize}
              variant={item.variant}
              onFileReject={(next) => handleReject(item.variant, next)}
              onFilesChange={() => clearError(item.variant)}
            />
          </div>
        );
      })}
    </div>
  );
}
