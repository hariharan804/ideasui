import type { FileUploadClassNames } from './file-upload.types';
import type { fileUpload } from '@ideasui/theme/recipes';

import { createContext, useContext } from 'react';

export interface FileUploadContextValue {
  readonly styles: ReturnType<typeof fileUpload>;
  readonly classNames?: FileUploadClassNames;
  readonly files: readonly File[];
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly isInvalid: boolean;
  readonly showPreview: boolean;
  readonly openPicker: () => void;
  readonly addFiles: (incoming: FileList | readonly File[]) => void;
  readonly removeFile: (file: File) => void;
}

export const FileUploadContext = createContext<FileUploadContextValue | null>(null);

export function useFileUploadContext(componentName: string): FileUploadContextValue {
  const context = useContext(FileUploadContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <FileUpload>.`);
  }

  return context;
}
