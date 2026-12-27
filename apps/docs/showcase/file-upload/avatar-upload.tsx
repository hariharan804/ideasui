'use client';

import { useEffect, useRef, useState } from 'react';
import { Avatar, Button, FileUpload, type FileRejection } from '@ideasui/react';

export function AvatarUpload() {
  const [src, setSrc] = useState<string | undefined>();
  const [error, setError] = useState<string | null>(null);
  const activeUrlRef = useRef<string | undefined>(undefined);

  const replacePreview = (nextFile?: File): void => {
    if (activeUrlRef.current) {
      URL.revokeObjectURL(activeUrlRef.current);
      activeUrlRef.current = undefined;
    }

    if (nextFile && typeof URL.createObjectURL === 'function') {
      const nextUrl = URL.createObjectURL(nextFile);

      activeUrlRef.current = nextUrl;
      setSrc(nextUrl);
    } else {
      setSrc(undefined);
    }
  };

  useEffect(() => {
    return () => {
      if (activeUrlRef.current) {
        URL.revokeObjectURL(activeUrlRef.current);
        activeUrlRef.current = undefined;
      }
    };
  }, []);

  return (
    <div className="border-border-base bg-surface flex w-full max-w-lg items-center gap-4 rounded-2xl border p-4 shadow-xs">
      <Avatar name="Hariharan" size="lg" src={src} />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div>
          <p className="text-content-primary text-sm font-semibold">Profile photo</p>
          <p className="text-content-muted text-xs">PNG, JPG, or WebP up to 2 MB</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FileUpload
            hideFileList
            accept="image/png,image/jpeg,image/webp"
            className="w-auto"
            isInvalid={Boolean(error)}
            maxSize={2 * 1024 * 1024}
            size="sm"
            variant="button"
            onFileReject={(rejections: FileRejection[]) =>
              setError(rejections.map((r) => r.message).join(' '))
            }
            onFilesChange={(next) => {
              setError(null);
              replacePreview(next[0]);
            }}
          />
          {Boolean(src) && (
            <Button
              size="sm"
              variant="ghost"
              onPress={() => {
                setError(null);
                replacePreview();
              }}
            >
              Remove
            </Button>
          )}
        </div>
        {error && (
          <p className="text-danger text-xs" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
