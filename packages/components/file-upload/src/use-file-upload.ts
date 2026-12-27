import type { FileRejection } from './file-upload.types';
import type { ChangeEvent, RefObject } from 'react';

import { useCallback, useEffect, useRef, useState } from 'react';

import { getFileKey, validateFiles } from './file-upload-utils';

export interface UseFileUploadOptions {
  readonly accept?: string;
  readonly multiple: boolean;
  readonly maxSize?: number;
  readonly maxFiles?: number;
  readonly files?: readonly File[];
  readonly defaultFiles: readonly File[];
  readonly onFilesChange?: (files: File[]) => void;
  readonly onFileReject?: (rejections: FileRejection[]) => void;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly inputRef: RefObject<HTMLInputElement | null>;
}

export interface UseFileUploadResult {
  readonly files: readonly File[];
  readonly openPicker: () => void;
  readonly addFiles: (incoming: FileList | readonly File[]) => void;
  readonly removeFile: (target: File) => void;
  readonly handleInputChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function useFileUploadState(options: Readonly<UseFileUploadOptions>): UseFileUploadResult {
  const {
    accept,
    multiple,
    maxSize,
    maxFiles,
    files: controlledFiles,
    defaultFiles,
    onFilesChange,
    onFileReject,
    isDisabled,
    isReadOnly,
    inputRef,
  } = options;

  const isControlled = controlledFiles !== undefined;
  const [internalFiles, setInternalFiles] = useState<readonly File[]>(defaultFiles);
  const files = isControlled ? controlledFiles : internalFiles;

  const onFilesChangeRef = useRef(onFilesChange);
  const onFileRejectRef = useRef(onFileReject);
  const filesRef = useRef(files);

  useEffect(() => {
    onFilesChangeRef.current = onFilesChange;
    onFileRejectRef.current = onFileReject;
    filesRef.current = files;
  }, [onFilesChange, onFileReject, files]);

  const openPicker = useCallback(() => {
    if (!isDisabled && !isReadOnly) {
      inputRef.current?.click();
    }
  }, [isDisabled, isReadOnly, inputRef]);

  const addFiles = useCallback(
    (incoming: FileList | readonly File[]) => {
      if (isDisabled || isReadOnly) {
        return;
      }

      const { accepted, rejected } = validateFiles({
        existing: filesRef.current,
        // eslint-disable-next-line unicorn/prefer-spread
        incoming: Array.from(incoming),
        accept,
        maxSize,
        maxFiles,
        multiple,
      });

      if (rejected.length > 0) {
        onFileRejectRef.current?.(rejected);
      }

      if (accepted.length > 0) {
        const nextFiles = multiple ? [...filesRef.current, ...accepted] : accepted.slice(0, 1);

        if (!isControlled) {
          setInternalFiles(nextFiles);
        }
        onFilesChangeRef.current?.(nextFiles);
      }
    },
    [isDisabled, isReadOnly, accept, maxSize, maxFiles, multiple, isControlled],
  );

  const removeFile = useCallback(
    (target: File) => {
      if (isDisabled || isReadOnly) {
        return;
      }

      const targetKey = getFileKey(target);
      const nextFiles = filesRef.current.filter((file) => getFileKey(file) !== targetKey);

      if (!isControlled) {
        setInternalFiles(nextFiles);
      }
      onFilesChangeRef.current?.(nextFiles);
    },
    [isDisabled, isReadOnly, isControlled],
  );

  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (event.target.files && event.target.files.length > 0) {
        addFiles(event.target.files);
      }
      event.target.value = '';
    },
    [addFiles],
  );

  return { files, openPicker, addFiles, removeFile, handleInputChange };
}
