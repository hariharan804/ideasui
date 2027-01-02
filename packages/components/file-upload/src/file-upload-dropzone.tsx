import type { FileUploadDropzoneProps } from './file-upload.types';
import type { DragEvent, KeyboardEvent, MouseEvent } from 'react';

import { forwardRef, useCallback, useRef, useState } from 'react';
import { cn } from '@ideasui/utils';

import { useFileUploadContext } from './file-upload-context';

export const FileUploadDropzone = forwardRef<HTMLDivElement, FileUploadDropzoneProps>(
  (
    { className, onClick, onKeyDown, onDragEnter, onDragOver, onDragLeave, onDrop, ...rest },
    ref,
  ) => {
    const { styles, classNames, isDisabled, isReadOnly, isInvalid, openPicker, addFiles } =
      useFileUploadContext('FileUploadDropzone');

    const [isDragActive, setIsDragActive] = useState(false);
    const dragDepthRef = useRef(0);
    const isInteractive = !isDisabled && !isReadOnly;

    const handleClick = useCallback(
      (event: MouseEvent<HTMLDivElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented && isInteractive) {
          const target = event.target as HTMLElement | null;

          if (!target?.closest('button, a, input, [data-slot="file-upload-trigger"]')) {
            openPicker();
          }
        }
      },
      [onClick, isInteractive, openPicker],
    );

    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event);
        if (event.defaultPrevented || !isInteractive) {
          return;
        }
        const target = event.target as HTMLElement | null;

        if (
          event.target !== event.currentTarget &&
          target?.closest('button, a, input, [data-slot="file-upload-trigger"]')
        ) {
          return;
        }
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openPicker();
        }
      },
      [onKeyDown, isInteractive, openPicker],
    );

    const handleDragEnter = useCallback(
      (event: DragEvent<HTMLDivElement>) => {
        onDragEnter?.(event);
        if (!isInteractive) {
          return;
        }
        event.preventDefault();
        dragDepthRef.current += 1;
        setIsDragActive(true);
      },
      [onDragEnter, isInteractive],
    );

    const handleDragOver = useCallback(
      (event: DragEvent<HTMLDivElement>) => {
        onDragOver?.(event);
        if (isInteractive) {
          event.preventDefault();
        }
      },
      [onDragOver, isInteractive],
    );

    const handleDragLeave = useCallback(
      (event: DragEvent<HTMLDivElement>) => {
        onDragLeave?.(event);
        if (!isInteractive) {
          return;
        }
        dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
        if (dragDepthRef.current === 0) {
          setIsDragActive(false);
        }
      },
      [onDragLeave, isInteractive],
    );

    const handleDrop = useCallback(
      (event: DragEvent<HTMLDivElement>) => {
        onDrop?.(event);
        if (!isInteractive) {
          return;
        }
        event.preventDefault();
        dragDepthRef.current = 0;
        setIsDragActive(false);
        if (event.dataTransfer.files.length > 0) {
          addFiles(event.dataTransfer.files);
        }
      },
      [onDrop, isInteractive, addFiles],
    );

    return (
      <div
        ref={ref}
        aria-disabled={isDisabled || undefined}
        className={cn(styles.dropzone(), classNames?.dropzone, className)}
        data-disabled={isDisabled || undefined}
        data-drag-active={isDragActive || undefined}
        data-invalid={isInvalid || undefined}
        data-slot="file-upload-dropzone"
        role="button" // NOSONAR: compound dropzone may wrap nested interactive triggers (<button> invalid)
        tabIndex={isInteractive ? 0 : -1}
        {...rest}
        onClick={handleClick}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onKeyDown={handleKeyDown}
      />
    );
  },
);

FileUploadDropzone.displayName = 'IdeasUI.FileUploadDropzone';
