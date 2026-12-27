'use client';

import type { ReactNode } from 'react';

import { buttonThumbnails } from './buttons';
import { feedbackDataThumbnails } from './feedback-data';
import { inputThumbnails } from './inputs';
import { layoutThumbnails } from './layout';
import { mediaThumbnails } from './media';
import { navigationThumbnails } from './navigation';
import { overlayThumbnails } from './overlays';

export const THUMBNAIL_PREVIEWS: Readonly<Record<string, () => ReactNode>> = {
  ...buttonThumbnails,
  ...inputThumbnails,
  ...layoutThumbnails,
  ...mediaThumbnails,
  ...navigationThumbnails,
  ...overlayThumbnails,
  ...feedbackDataThumbnails,
};
