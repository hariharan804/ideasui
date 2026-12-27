import type { FileUploadItemRemoveProps } from './file-upload.types';
import type { MouseEvent } from 'react';

import { forwardRef, useCallback } from 'react';
import { cn } from '@ideasui/utils';

import { useFileUploadContext } from './file-upload-context';

const REMOVE_ICON = (
  <svg
    aria-hidden="true"
    fill="none"
    height="15"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
    width="15"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const FileUploadItemRemove = forwardRef<HTMLButtonElement, FileUploadItemRemoveProps>(
  ({ className, file, children, onClick, disabled, 'aria-label': ariaLabel, ...rest }, ref) => {
    const { styles, classNames, isDisabled, isReadOnly, removeFile } =
      useFileUploadContext('FileUploadItemRemove');

    const resolvedDisabled = disabled ?? (isDisabled || isReadOnly);

    const handleClick = useCallback(
      (event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented && !resolvedDisabled) {
          removeFile(file);
        }
      },
      [onClick, resolvedDisabled, removeFile, file],
    );

    return (
      <button
        ref={ref}
        aria-label={ariaLabel ?? `Remove ${file.name}`}
        className={cn(styles.itemRemove(), classNames?.itemRemove, className)}
        data-slot="file-upload-item-remove"
        disabled={resolvedDisabled}
        type="button"
        {...rest}
        onClick={handleClick}
      >
        {children ?? REMOVE_ICON}
      </button>
    );
  },
);

FileUploadItemRemove.displayName = 'IdeasUI.FileUploadItemRemove';
