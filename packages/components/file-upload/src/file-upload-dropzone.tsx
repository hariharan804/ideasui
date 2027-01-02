import type { FileUploadDropzoneProps } from './file-upload.types';
import type { DragEvent } from 'react';

import { forwardRef, useCallback, useRef, useState } from 'react';
import { cn } from '@ideasui/utils';

import { useFileUploadContext } from './file-upload-context';

export const FileUploadDropzone = forwardRef<HTMLDivElement, FileUploadDropzoneProps>(
  ({ className, onDragEnter, onDragOver, onDragLeave, onDrop, ...rest }, ref) => {
    const { styles, classNames, isDisabled, isReadOnly, isInvalid, addFiles } =
      useFileUploadContext('FileUploadDropzone');

    const [isDragActive, setIsDragActive] = useState(false);
    const dragDepthRef = useRef(0);
    const isInteractive = !isDisabled && !isReadOnly;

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
        className={cn(styles.dropzone(), classNames?.dropzone, className)}
        data-disabled={isDisabled || undefined}
        data-drag-active={isDragActive || undefined}
        data-invalid={isInvalid || undefined}
        data-slot="file-upload-dropzone"
        {...rest}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      />
    );
  },
);

FileUploadDropzone.displayName = 'IdeasUI.FileUploadDropzone';
