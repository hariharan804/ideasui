'use client';

import type { SkeletonButtonProps, SkeletonButtonSize } from './skeleton.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { SkeletonBase } from './skeleton-base';

const BUTTON_SIZE_MAP: Readonly<Record<SkeletonButtonSize, { h: string; w: string }>> = {
  sm: { h: '8', w: '20' },
  md: { h: '9', w: '24' },
  lg: { h: '11', w: '28' },
};

/** Button-shaped loading placeholder. */
export const SkeletonButton = forwardRef<HTMLDivElement, SkeletonButtonProps>(
  (
    {
      size = 'md',
      width = 'auto',
      animation = 'shimmer',
      speed = 'normal',
      color = 'default',
      isLoaded = false,
      className,
      children,
      ...rest
    },
    reference,
  ): JSX.Element => {
    if (isLoaded && children) {
      return (
        <div
          {...rest}
          ref={reference}
          className={cn('ideasui-skeleton-loaded-content', className)}
          data-loaded="true"
          data-slot="skeleton-button"
        >
          {children}
        </div>
      );
    }

    const { h, w } = BUTTON_SIZE_MAP[size];
    const resolvedWidth = width === 'auto' ? w : width;

    return (
      <SkeletonBase
        {...rest}
        ref={reference}
        animation={animation}
        className={className}
        color={color}
        data-slot="skeleton-button"
        h={h}
        radius="lg"
        speed={speed}
        w={resolvedWidth}
      />
    );
  },
);

SkeletonButton.displayName = 'IdeasUI.SkeletonButton';
