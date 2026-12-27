import type { FileUploadListProps } from './file-upload.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useFileUploadContext } from './file-upload-context';
import { FileUploadItem } from './file-upload-item';
import { getFileKey } from './file-upload-utils';

export const FileUploadList = forwardRef<HTMLUListElement, FileUploadListProps>(
  ({ className, children, ...rest }, ref) => {
    const { styles, classNames, files } = useFileUploadContext('FileUploadList');

    if (files.length === 0 && typeof children !== 'object') {
      return null;
    }

    return (
      <ul
        ref={ref}
        className={cn(styles.list(), classNames?.list, className)}
        data-slot="file-upload-list"
        {...rest}
      >
        {typeof children === 'function'
          ? files.map((file, index) => children(file, index))
          : (children ??
            files.map((file) => <FileUploadItem key={getFileKey(file)} file={file} />))}
      </ul>
    );
  },
);

FileUploadList.displayName = 'IdeasUI.FileUploadList';
