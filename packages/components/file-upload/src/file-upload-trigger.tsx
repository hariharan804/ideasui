import type { FileUploadTriggerProps } from './file-upload.types';
import type { MouseEvent } from 'react';

import { forwardRef, useCallback } from 'react';
import { cn } from '@ideasui/utils';

import { useFileUploadContext } from './file-upload-context';

export const FileUploadTrigger = forwardRef<HTMLButtonElement, FileUploadTriggerProps>(
  ({ className, onClick, disabled, ...rest }, ref) => {
    const { styles, classNames, isDisabled, isReadOnly, openPicker } =
      useFileUploadContext('FileUploadTrigger');

    const resolvedDisabled = disabled ?? (isDisabled || isReadOnly);

    const handleClick = useCallback(
      (event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented && !resolvedDisabled) {
          openPicker();
        }
      },
      [onClick, resolvedDisabled, openPicker],
    );

    return (
      <button
        ref={ref}
        className={cn(styles.trigger(), classNames?.trigger, className)}
        data-slot="file-upload-trigger"
        disabled={resolvedDisabled}
        type="button"
        {...rest}
        onClick={handleClick}
      />
    );
  },
);

FileUploadTrigger.displayName = 'IdeasUI.FileUploadTrigger';
