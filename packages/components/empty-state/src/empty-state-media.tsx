import type {
  EmptyStateMediaProps,
  EmptyStateMediaVariant,
  EmptyStateSize,
} from './empty-state.types';

import { forwardRef, memo, useMemo } from 'react';
import { emptyState } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { useEmptyStateContext } from './empty-state-context';

const MEDIA_OVERRIDE_CACHE = new Map<string, string>();

function getMediaOverrideClass(size: EmptyStateSize, mediaVariant: EmptyStateMediaVariant): string {
  const key = `${size}:${mediaVariant}`;
  const cached = MEDIA_OVERRIDE_CACHE.get(key);

  if (cached !== undefined) {
    return cached;
  }

  const next = emptyState({ size, mediaVariant }).media();

  MEDIA_OVERRIDE_CACHE.set(key, next);

  return next;
}

export const EmptyStateMedia = memo(
  forwardRef<HTMLDivElement, EmptyStateMediaProps>(
    ({ className, variant: variantOverride, ...rest }, ref) => {
      const { styles, classNames, slotProps, size, mediaVariant } =
        useEmptyStateContext('EmptyStateMedia');

      const mediaClass = useMemo(() => {
        if (!variantOverride || variantOverride === mediaVariant) {
          return styles.media();
        }

        return getMediaOverrideClass(size, variantOverride);
      }, [variantOverride, mediaVariant, styles, size]);

      return (
        <div
          ref={ref}
          aria-hidden="true"
          data-slot="empty-state-media"
          {...slotProps?.media}
          {...rest}
          className={cn(mediaClass, classNames?.media, slotProps?.media?.className, className)}
        />
      );
    },
  ),
);

EmptyStateMedia.displayName = 'IdeasUI.EmptyStateMedia';
