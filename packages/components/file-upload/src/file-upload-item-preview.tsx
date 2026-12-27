import type { FileUploadItemPreviewProps } from './file-upload.types';

import { forwardRef, useEffect, useRef } from 'react';
import { cn } from '@ideasui/utils';

import { useFileUploadContext } from './file-upload-context';

const FILE_ICON = (
  <svg
    aria-hidden="true"
    fill="none"
    height="18"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.75"
    viewBox="0 0 24 24"
    width="18"
  >
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  </svg>
);

export const FileUploadItemPreview = forwardRef<HTMLDivElement, FileUploadItemPreviewProps>(
  ({ className, file, children, ...rest }, ref) => {
    const { styles, classNames, showPreview } = useFileUploadContext('FileUploadItemPreview');
    const isImage = showPreview && file.type.startsWith('image/');
    const canCreatePreview = isImage && typeof URL.createObjectURL === 'function';
    const imgRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
      const img = imgRef.current;

      if (!canCreatePreview || !img) {
        return;
      }

      const url = URL.createObjectURL(file);

      img.src = url;

      return () => {
        img.removeAttribute('src');
        URL.revokeObjectURL(url);
      };
    }, [file, canCreatePreview]);

    return (
      <div
        ref={ref}
        className={cn(styles.itemPreview(), classNames?.itemPreview, className)}
        data-slot="file-upload-item-preview"
        {...rest}
      >
        {children ??
          (canCreatePreview ? (
            <img ref={imgRef} alt={file.name} className="h-full w-full object-cover" />
          ) : (
            FILE_ICON
          ))}
      </div>
    );
  },
);

FileUploadItemPreview.displayName = 'IdeasUI.FileUploadItemPreview';
