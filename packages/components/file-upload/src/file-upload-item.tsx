import type { FileUploadItemProps } from './file-upload.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useFileUploadContext } from './file-upload-context';
import { FileUploadItemInfo } from './file-upload-item-info';
import { FileUploadItemPreview } from './file-upload-item-preview';
import { FileUploadItemRemove } from './file-upload-item-remove';

export const FileUploadItem = forwardRef<HTMLLIElement, FileUploadItemProps>(
  ({ className, file, children, ...rest }, ref) => {
    const { styles, classNames } = useFileUploadContext('FileUploadItem');

    return (
      <li
        ref={ref}
        className={cn(styles.item(), classNames?.item, className)}
        data-slot="file-upload-item"
        {...rest}
      >
        {children ?? (
          <>
            <FileUploadItemPreview file={file} />
            <FileUploadItemInfo file={file} />
            <FileUploadItemRemove file={file} />
          </>
        )}
      </li>
    );
  },
);

FileUploadItem.displayName = 'IdeasUI.FileUploadItem';
