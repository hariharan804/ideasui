'use client';

import type { SkeletonTextProps } from './skeleton.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { SkeletonBase } from './skeleton-base';
import { resolveSkeletonDimension } from './skeleton-utils';

/** Multi-line text block loading placeholder. */
export const SkeletonText = forwardRef<HTMLDivElement, SkeletonTextProps>(
  (
    {
      lines = 3,
      lastLineWidth = '60%',
      gap = '2',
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
          data-slot="skeleton-text"
        >
          {children}
        </div>
      );
    }

    const lineIds = Array.from({ length: lines }, (_, index) => index + 1);

    const resolvedGap = resolveSkeletonDimension(gap, 'gap');

    return (
      <div
        {...rest}
        ref={reference}
        aria-hidden="true"
        className={cn('ideasui-skeleton-text flex flex-col', className)}
        data-slot="skeleton-text"
        style={resolvedGap ? { gap: resolvedGap } : undefined}
      >
        {lineIds.map((lineNumber) => {
          const isLast = lineNumber === lines;

          return (
            <SkeletonBase
              key={`line-${lineNumber}`}
              animation={animation}
              color={color}
              data-slot="skeleton-text-line"
              h="4"
              radius="md"
              speed={speed}
              style={isLast ? { width: lastLineWidth } : undefined}
              w={isLast ? undefined : 'full'}
            />
          );
        })}
      </div>
    );
  },
);

SkeletonText.displayName = 'IdeasUI.SkeletonText';
