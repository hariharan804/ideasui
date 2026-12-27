import type { FileUploadItemInfoProps } from './file-upload.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useFileUploadContext } from './file-upload-context';
import { formatBytes } from './file-upload-utils';

export const FileUploadItemInfo = forwardRef<HTMLDivElement, FileUploadItemInfoProps>(
  ({ className, file, children, ...rest }, ref) => {
    const { styles, classNames } = useFileUploadContext('FileUploadItemInfo');

    return (
      <div
        ref={ref}
        className={cn(styles.itemInfo(), classNames?.itemInfo, className)}
        data-slot="file-upload-item-info"
        {...rest}
      >
        {children ?? (
          <>
            <span className="text-content-primary truncate text-xs font-medium">{file.name}</span>
            <span className="text-content-muted text-[11px] tabular-nums">
              {formatBytes(file.size)}
            </span>
          </>
        )}
      </div>
    );
  },
);

FileUploadItemInfo.displayName = 'IdeasUI.FileUploadItemInfo';
