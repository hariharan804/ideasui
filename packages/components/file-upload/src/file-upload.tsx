import type { FileUploadProps, FileUploadVariant } from './file-upload.types';
import type { FileUploadContextValue } from './file-upload-context';
import type { ReactElement, ReactNode } from 'react';

import { forwardRef, useId, useMemo, useRef } from 'react';
import { fileUpload } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { FileUploadContext } from './file-upload-context';
import { FileUploadDropzone } from './file-upload-dropzone';
import { FileUploadItem } from './file-upload-item';
import { FileUploadItemInfo } from './file-upload-item-info';
import { FileUploadItemPreview } from './file-upload-item-preview';
import { FileUploadItemRemove } from './file-upload-item-remove';
import { FileUploadList } from './file-upload-list';
import { FileUploadTrigger } from './file-upload-trigger';
import { useFileUploadState } from './use-file-upload';

const UPLOAD_ICON = (
  <svg
    aria-hidden="true"
    fill="none"
    height="22"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.75"
    viewBox="0 0 24 24"
    width="22"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </svg>
);

interface DefaultDropzoneProps {
  readonly multiple: boolean;
  readonly promptId: string;
  readonly description?: ReactNode;
  readonly descriptionId: string;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly openPicker: () => void;
  readonly styles: ReturnType<typeof fileUpload>;
  readonly classNames?: NonNullable<FileUploadProps['classNames']>;
  readonly slotProps?: NonNullable<FileUploadProps['slotProps']>;
}

function FileUploadDefaultDropzone({
  multiple,
  promptId,
  description,
  descriptionId,
  isDisabled,
  isReadOnly,
  openPicker,
  styles,
  classNames,
  slotProps,
}: Readonly<DefaultDropzoneProps>): ReactElement {
  const hasDescription = description !== undefined;

  return (
    <FileUploadDropzone {...slotProps?.dropzone}>
      <button
        aria-describedby={hasDescription ? descriptionId : undefined}
        aria-labelledby={promptId}
        className="focus-visible:outline-border-focus absolute inset-0 cursor-pointer rounded-[inherit] border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none"
        disabled={isDisabled || isReadOnly}
        type="button"
        onClick={openPicker}
      />
      <div className="bg-surface text-content-primary border-border-base pointer-events-none flex size-10 shrink-0 items-center justify-center rounded-xl border shadow-xs">
        {UPLOAD_ICON}
      </div>
      <div className="pointer-events-none flex flex-col gap-0.5">
        <span className="text-content-primary font-medium" id={promptId}>
          Drag &amp; drop {multiple ? 'files' : 'a file'} here, or click to browse
        </span>
        {hasDescription ? (
          <span
            data-slot="file-upload-description"
            id={descriptionId}
            {...slotProps?.description}
            className={cn(
              styles.description(),
              classNames?.description,
              slotProps?.description?.className,
            )}
          >
            {description}
          </span>
        ) : null}
      </div>
    </FileUploadDropzone>
  );
}

interface DefaultContentProps {
  readonly variant: FileUploadVariant;
  readonly multiple: boolean;
  readonly promptId: string;
  readonly description?: ReactNode;
  readonly descriptionId: string;
  readonly errorMessage?: ReactNode;
  readonly errorId: string;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly isInvalid: boolean;
  readonly hideFileList: boolean;
  readonly openPicker: () => void;
  readonly styles: ReturnType<typeof fileUpload>;
  readonly classNames?: NonNullable<FileUploadProps['classNames']>;
  readonly slotProps?: NonNullable<FileUploadProps['slotProps']>;
}

function FileUploadDefaultContent({
  variant,
  multiple,
  promptId,
  description,
  descriptionId,
  errorMessage,
  errorId,
  isDisabled,
  isReadOnly,
  isInvalid,
  hideFileList,
  openPicker,
  styles,
  classNames,
  slotProps,
}: Readonly<DefaultContentProps>): ReactElement {
  return (
    <>
      {variant === 'button' ? (
        <div className="flex flex-wrap items-center gap-3">
          <FileUploadTrigger {...slotProps?.trigger}>
            {UPLOAD_ICON}
            <span>{multiple ? 'Choose files' : 'Choose file'}</span>
          </FileUploadTrigger>
        </div>
      ) : (
        <FileUploadDefaultDropzone
          classNames={classNames}
          description={description}
          descriptionId={descriptionId}
          isDisabled={isDisabled}
          isReadOnly={isReadOnly}
          multiple={multiple}
          openPicker={openPicker}
          promptId={promptId}
          slotProps={slotProps}
          styles={styles}
        />
      )}

      {variant === 'button' && description !== undefined && (
        <p
          data-slot="file-upload-description"
          id={descriptionId}
          {...slotProps?.description}
          className={cn(
            styles.description(),
            classNames?.description,
            slotProps?.description?.className,
          )}
        >
          {description}
        </p>
      )}

      {isInvalid && errorMessage !== undefined ? (
        <p
          data-slot="file-upload-error"
          id={errorId}
          role="alert"
          {...slotProps?.error}
          className={cn(styles.error(), classNames?.error, slotProps?.error?.className)}
        >
          {errorMessage}
        </p>
      ) : null}

      {!hideFileList && <FileUploadList {...slotProps?.list} />}
    </>
  );
}

function buildDescribedBy(
  description: ReactNode,
  descriptionId: string,
  isInvalid: boolean,
  errorMessage: ReactNode,
  errorId: string,
): string | undefined {
  const parts: string[] = [];

  if (description) {
    parts.push(descriptionId);
  }
  if (isInvalid && errorMessage) {
    parts.push(errorId);
  }

  return parts.length > 0 ? parts.join(' ') : undefined;
}

const FileUploadRoot = forwardRef<HTMLDivElement, FileUploadProps>((props, ref) => {
  const {
    name,
    label,
    description,
    errorMessage,
    variant = 'dropzone',
    size = 'md',
    accept,
    multiple = false,
    maxSize,
    maxFiles,
    files: controlledFiles,
    defaultFiles = [],
    onFilesChange,
    onFileReject,
    showPreview = true,
    hideFileList = false,
    isRequired = false,
    isDisabled = false,
    isReadOnly = false,
    isInvalid = false,
    className,
    classNames,
    slotProps,
    children,
    id,
    ...rest
  } = props;

  const autoId = useId();
  const inputId = id ?? `file-upload-${autoId}`;
  const promptId = `${inputId}-prompt`;
  const descriptionId = `${inputId}-description`;
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);

  const { files, openPicker, addFiles, removeFile, handleInputChange } = useFileUploadState({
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
  });

  const styles = useMemo(() => fileUpload({ variant, size }), [variant, size]);

  const contextValue = useMemo<FileUploadContextValue>(
    () => ({
      styles,
      classNames,
      files,
      isDisabled,
      isReadOnly,
      isInvalid,
      showPreview,
      openPicker,
      addFiles,
      removeFile,
    }),
    [
      styles,
      classNames,
      files,
      isDisabled,
      isReadOnly,
      isInvalid,
      showPreview,
      openPicker,
      addFiles,
      removeFile,
    ],
  );

  const describedBy = buildDescribedBy(
    description,
    descriptionId,
    isInvalid,
    errorMessage,
    errorId,
  );

  return (
    <FileUploadContext.Provider value={contextValue}>
      <div
        ref={ref}
        className={cn(styles.base(), classNames?.base, className)}
        data-disabled={isDisabled || undefined}
        data-invalid={isInvalid || undefined}
        data-readonly={isReadOnly || undefined}
        data-slot="file-upload"
        data-variant={variant}
        {...rest}
      >
        {label !== undefined && (
          <label
            data-slot="file-upload-label"
            htmlFor={inputId}
            {...slotProps?.label}
            className={cn(styles.label(), classNames?.label, slotProps?.label?.className)}
          >
            {label}
            {isRequired ? (
              <span aria-hidden="true" className="text-danger">
                *
              </span>
            ) : null}
          </label>
        )}

        <input
          ref={inputRef}
          accept={accept}
          aria-describedby={describedBy}
          aria-invalid={isInvalid || undefined}
          className="sr-only"
          disabled={isDisabled || isReadOnly}
          id={inputId}
          multiple={multiple}
          name={name}
          required={isRequired}
          tabIndex={-1}
          type="file"
          onChange={handleInputChange}
        />

        {children ?? (
          <FileUploadDefaultContent
            classNames={classNames}
            description={description}
            descriptionId={descriptionId}
            errorId={errorId}
            errorMessage={errorMessage}
            hideFileList={hideFileList}
            isDisabled={isDisabled}
            isInvalid={isInvalid}
            isReadOnly={isReadOnly}
            multiple={multiple}
            openPicker={openPicker}
            promptId={promptId}
            slotProps={slotProps}
            styles={styles}
            variant={variant}
          />
        )}
      </div>
    </FileUploadContext.Provider>
  );
});

FileUploadRoot.displayName = 'IdeasUI.FileUpload';

export type FileUploadComponent = typeof FileUploadRoot & {
  Dropzone: typeof FileUploadDropzone;
  Trigger: typeof FileUploadTrigger;
  List: typeof FileUploadList;
  Item: typeof FileUploadItem;
  ItemPreview: typeof FileUploadItemPreview;
  ItemInfo: typeof FileUploadItemInfo;
  ItemRemove: typeof FileUploadItemRemove;
};

export const FileUpload = Object.assign(FileUploadRoot, {
  Dropzone: FileUploadDropzone,
  Trigger: FileUploadTrigger,
  List: FileUploadList,
  Item: FileUploadItem,
  ItemPreview: FileUploadItemPreview,
  ItemInfo: FileUploadItemInfo,
  ItemRemove: FileUploadItemRemove,
}) as FileUploadComponent;
