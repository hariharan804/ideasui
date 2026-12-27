'use client';

import { CloudUpload } from 'lucide-react';
import { FileUpload } from '@ideasui/react';

export function Compound() {
  return (
    <div className="w-full max-w-lg">
      <FileUpload multiple accept="image/*" label="Brand assets">
        <FileUpload.Dropzone>
          <CloudUpload aria-hidden="true" className="text-primary size-7" />
          <p className="text-content-primary text-sm font-medium">Drop your images here</p>
          <p className="text-content-muted text-xs">SVG, PNG, or WebP recommended</p>
          <FileUpload.Trigger className="mt-2">Browse computer</FileUpload.Trigger>
        </FileUpload.Dropzone>
        <FileUpload.List />
      </FileUpload>
    </div>
  );
}
