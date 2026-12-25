'use client';

import type { SkeletonProps } from './skeleton.types';
import type { CSSProperties, JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { skeleton as skeletonRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

const CSS_LENGTH_REGEX = /[%a-z]$/i;
const TW_KEYWORDS = new Set([
  'auto',
  'full',
  'screen',
  'svh',
  'lvh',
  'dvh',
  'min',
  'max',
  'fit',
  'px',
]);

function isCssLength(value: string | undefined): boolean {
  if (!value || TW_KEYWORDS.has(value) || value.includes('/')) {
    return false;
  }

  return CSS_LENGTH_REGEX.test(value);
}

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

    const widthIsCss = isCssLength(w);
    const heightIsCss = isCssLength(h);
    const sizeClasses = cn(w && !widthIsCss ? `w-${w}` : '', h && !heightIsCss ? `h-${h}` : '');
    const mergedStyle: CSSProperties | undefined =
      widthIsCss || heightIsCss || style
        ? {
            ...(widthIsCss ? { width: w } : {}),
            ...(heightIsCss ? { height: h } : {}),
            ...style,
          }
        : undefined;

    return (
      <div
        {...rest}
        ref={reference}
        aria-hidden="true"
        className={cn(recipeClassName, sizeClasses, className)}
        data-loaded={isLoaded || undefined}
        data-slot={dataSlot}
        style={mergedStyle}
      />
    );
  },
);

SkeletonBase.displayName = 'IdeasUI.Skeleton';
