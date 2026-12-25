'use client';

import { SkeletonAvatar } from './skeleton-avatar';
import { SkeletonBase } from './skeleton-base';
import { SkeletonButton } from './skeleton-button';
import { SkeletonText } from './skeleton-text';

export type SkeletonComponent = typeof SkeletonBase & {
  Text: typeof SkeletonText;
  Avatar: typeof SkeletonAvatar;
  Button: typeof SkeletonButton;
};

export const Skeleton = SkeletonBase as SkeletonComponent;

Skeleton.Text = SkeletonText;
Skeleton.Avatar = SkeletonAvatar;
Skeleton.Button = SkeletonButton;
