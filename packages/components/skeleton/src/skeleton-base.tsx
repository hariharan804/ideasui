'use client';

import type { SkeletonProps } from './skeleton.types';
import type { CSSProperties, JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { skeleton as skeletonRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { resolveSkeletonDimension } from './skeleton-utils';

/**
 * Base Skeleton loading placeholder primitive.
 * Supports shimmer, pulse, or static modes, configurable speed, color, radius, and `isLoaded` crossfade.
 */
export const SkeletonBase = forwardRef<HTMLDivElement, SkeletonProps>(
  (props, reference): JSX.Element => {
    const {
      w = 'full',
      h = '4',
      radius = 'md',
      animation = 'shimmer',
      speed = 'normal',
      color = 'default',
      isLoaded = false,
      className,
      style,
      children,
      'data-slot': dataSlot = 'skeleton',
      ...rest
    } = props;

    const recipeClassName = useMemo(
      () => skeletonRecipe({ radius, animation, speed, color, isLoaded }),
      [radius, animation, speed, color, isLoaded],
    );

    if (isLoaded && children) {
      return (
        <div
          {...rest}
          ref={reference}
          className={cn('ideasui-skeleton-loaded-content', className)}
          data-loaded="true"
          data-slot={dataSlot}
          style={style}
        >
          {children}
        </div>
      );
    }

    const resolvedWidth = resolveSkeletonDimension(w, 'width');
    const resolvedHeight = resolveSkeletonDimension(h, 'height');
    const mergedStyle: CSSProperties | undefined =
      resolvedWidth || resolvedHeight || style
        ? {
            ...(resolvedWidth ? { width: resolvedWidth } : {}),
            ...(resolvedHeight ? { height: resolvedHeight } : {}),
            ...style,
          }
        : undefined;

    return (
      <div
        {...rest}
        ref={reference}
        aria-hidden="true"
        className={cn(recipeClassName, className)}
        data-loaded={isLoaded || undefined}
        data-slot={dataSlot}
        style={mergedStyle}
      />
    );
  },
);

SkeletonBase.displayName = 'IdeasUI.Skeleton';
