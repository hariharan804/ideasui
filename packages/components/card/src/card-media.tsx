'use client';

import type { CardMediaProps, CardObjectFit } from './card.types';
import type { CSSProperties, JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

const OBJECT_FIT_CLASSES: Readonly<Record<CardObjectFit, string>> = {
  cover: 'object-cover',
  contain: 'object-contain',
  fill: 'object-fill',
  none: 'object-none',
  'scale-down': 'object-scale-down',
};

/**
 * Flush image/video container for Card with aspect-ratio control and optional hover zoom.
 * Degrades gracefully when rendered outside a `Card`.
 */
export const CardMedia = forwardRef<HTMLElement, CardMediaProps>(
  (
    {
      src,
      alt,
      aspectRatio = '16/9',
      objectFit = 'cover',
      position = 'top',
      isZoomed = false,
      renderMedia,
      className,
      style,
      ...rest
    },
    reference,
  ): JSX.Element => {
    const styles = useMemo(() => cardRecipe({ isZoomed }), [isZoomed]);
    const containerStyle: CSSProperties = useMemo(
      () => ({ aspectRatio, ...style }),
      [aspectRatio, style],
    );
    const imageClassName = cn(styles.mediaInner(), OBJECT_FIT_CLASSES[objectFit]);
    const mediaContent = renderMedia
      ? renderMedia({ className: imageClassName, alt, style: { width: '100%', height: '100%' } })
      : null;
    const fallbackImage =
      !renderMedia && src ? <img alt={alt} className={imageClassName} src={src} /> : null;

    return (
      <figure
        {...rest}
        ref={reference}
        className={cn(styles.media(), className)}
        data-position={position}
        data-slot="card-media"
        style={containerStyle}
      >
        {mediaContent ?? fallbackImage}
      </figure>
    );
  },
);

CardMedia.displayName = 'IdeasUI.CardMedia';
