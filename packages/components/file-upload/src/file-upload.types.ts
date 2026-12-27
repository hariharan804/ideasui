import type { ButtonHTMLAttributes, HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';

/** Visual layout style for the file upload control. */
export type FileUploadVariant = 'dropzone' | 'button' | 'card' | 'compact';

/** Spacing and typography density preset. */
export type FileUploadSize = 'sm' | 'md' | 'lg';

/** Reason code when a selected file fails client-side validation. */
export type FileRejectionReason = 'file-invalid-type' | 'file-too-large' | 'too-many-files';

/** Describes a file rejected during selection or drop validation. */
export interface FileRejection {
  readonly file: File;
  readonly reason: FileRejectionReason;
  readonly message: string;
}

/** Slot class name overrides for FileUpload sub-elements. */
export interface FileUploadClassNames {
  readonly base?: string;
  readonly label?: string;
  readonly dropzone?: string;
  readonly trigger?: string;
  readonly list?: string;
  readonly item?: string;
  readonly itemPreview?: string;
  readonly itemInfo?: string;
  readonly itemRemove?: string;
  readonly description?: string;
  readonly error?: string;
}

/** Additional props forwarded to internal FileUpload shorthand slots. */
export interface FileUploadSlotProps {
  readonly label?: HTMLAttributes<HTMLLabelElement>;
  readonly dropzone?: FileUploadDropzoneProps;
  readonly trigger?: FileUploadTriggerProps;
  readonly list?: FileUploadListProps;
  readonly description?: HTMLAttributes<HTMLElement>;
  readonly error?: HTMLAttributes<HTMLParagraphElement>;
}

/** Props for the root `FileUpload` component. */
export interface FileUploadProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Form field name forwarded to the hidden `<input type="file">`. */
  readonly name?: string;
  /** Visible field label associated with the file input. */
  readonly label?: ReactNode;
  /** Helper text displayed below the label or dropzone. */
  readonly description?: ReactNode;
  /** Validation error message displayed when `isInvalid` is true. */
  readonly errorMessage?: ReactNode;
  /** Visual presentation variant. @default 'dropzone' */
  readonly variant?: FileUploadVariant;
  /** Spacing density preset. @default 'md' */
  readonly size?: FileUploadSize;
  /** Comma-separated MIME types or file extensions (e.g., `'image/*,.pdf'`). */
  readonly accept?: string;
  /** Allows selecting multiple files. @default false */
  readonly multiple?: boolean;
  /** Maximum allowed size per file in bytes. */
  readonly maxSize?: number;
  /** Maximum total number of files accepted when `multiple` is true. */
  readonly maxFiles?: number;
  /** Controlled list of selected files. */
  readonly files?: readonly File[];
  /** Uncontrolled initial list of selected files. */
  readonly defaultFiles?: readonly File[];
  /** Fired when accepted files change (add or remove). */
  readonly onFilesChange?: (files: File[]) => void;
  /** Fired when one or more files fail validation. */
  readonly onFileReject?: (rejections: FileRejection[]) => void;
  /** Shows image thumbnail previews for image files. @default true */
  readonly showPreview?: boolean;
  /** Hides the built-in file list when rendering files externally. @default false */
  readonly hideFileList?: boolean;
  /** Marks the field as required. @default false */
  readonly isRequired?: boolean;
  /** Disables selection, drag-and-drop, and removal. @default false */
  readonly isDisabled?: boolean;
  /** Prevents adding or removing files while keeping them readable. @default false */
  readonly isReadOnly?: boolean;
  /** Displays invalid styling and announces `errorMessage`. @default false */
  readonly isInvalid?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: FileUploadClassNames;
  /** Additional props forwarded to internal shorthand slots. */
  readonly slotProps?: FileUploadSlotProps;
  /** Compound children overriding shorthand layout. */
  readonly children?: ReactNode;
}

/** Props for `FileUploadDropzone`. */
export type FileUploadDropzoneProps = HTMLAttributes<HTMLDivElement>;

/** Props for `FileUploadTrigger`. */
export type FileUploadTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Props for `FileUploadList`. */
export interface FileUploadListProps extends Omit<HTMLAttributes<HTMLUListElement>, 'children'> {
  /** Optional custom renderer for each file item. */
  readonly children?: ReactNode | ((file: File, index: number) => ReactNode);
}

/** Props for `FileUploadItem`. */
export interface FileUploadItemProps extends LiHTMLAttributes<HTMLLIElement> {
  readonly file: File;
}

/** Props for `FileUploadItemPreview`. */
export interface FileUploadItemPreviewProps extends HTMLAttributes<HTMLDivElement> {
  readonly file: File;
}

/** Props for `FileUploadItemInfo`. */
export interface FileUploadItemInfoProps extends HTMLAttributes<HTMLDivElement> {
  readonly file: File;
}

/** Props for `FileUploadItemRemove`. */
export interface FileUploadItemRemoveProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly file: File;
}
