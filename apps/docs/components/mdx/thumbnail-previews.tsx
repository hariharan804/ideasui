'use client';

import type { ComponentType } from 'react';

import { THUMBNAIL_PREVIEWS } from './thumbnails';

interface ThumbnailPreviewProps {
  readonly name: string;
  readonly title: string;
  readonly DemoComponent?: ComponentType;
}

export function ComponentThumbnailPreview({
  name,
  title,
  DemoComponent,
}: Readonly<ThumbnailPreviewProps>) {
  const renderPreview = THUMBNAIL_PREVIEWS[name];

  if (renderPreview) {
    return renderPreview();
  }

  if (DemoComponent) {
    return (
      <div className="flex w-full max-w-[210px] items-center justify-center overflow-hidden [&_.w-80]:w-full [&_.w-80]:max-w-[210px]">
        <DemoComponent />
      </div>
    );
  }

  return <span className="text-content-tertiary font-mono text-xs font-semibold">{title}</span>;
}
