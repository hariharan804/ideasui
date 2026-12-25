'use client';

import type { SkeletonAvatarProps, SkeletonAvatarSize } from './skeleton.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { SkeletonBase } from './skeleton-base';

const AVATAR_SIZE_MAP: Readonly<Record<SkeletonAvatarSize, { circle: string; label: string }>> = {
  xs: { circle: '6', label: '16' },
  sm: { circle: '8', label: '20' },
  md: { circle: '10', label: '24' },
  lg: { circle: '12', label: '28' },
  xl: { circle: '16', label: '32' },
};

/** Circular avatar loading placeholder with optional label line. */
export const SkeletonAvatar = forwardRef<HTMLDivElement, SkeletonAvatarProps>(
  (
    {
      size = 'md',
      hasLabel = false,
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
          data-slot="skeleton-avatar"
        >
          {children}
        </div>
      );
    }

    const { circle, label } = AVATAR_SIZE_MAP[size];

    return (
      <div
        {...rest}
        ref={reference}
        aria-hidden="true"
        className={cn('ideasui-skeleton-avatar flex flex-col items-center gap-2', className)}
        data-slot="skeleton-avatar"
      >
        <SkeletonBase
          animation={animation}
          color={color}
          data-slot="skeleton-avatar-circle"
          h={circle}
          radius="full"
          speed={speed}
          w={circle}
        />
        {hasLabel ? (
          <SkeletonBase
            animation={animation}
            color={color}
            data-slot="skeleton-avatar-label"
            h="3"
            radius="md"
            speed={speed}
            w={label}
          />
        ) : null}
      </div>
    );
  },
);

SkeletonAvatar.displayName = 'IdeasUI.SkeletonAvatar';
