'use client';

import type { OverlayArrowProps } from './overlay.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { OverlayArrow as AriaOverlayArrow } from 'react-aria-components';
import { overlay as overlayRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

/** Directional pointer arrow for Popover, Popper, and Tooltip overlays. */
export const OverlayArrow = forwardRef<HTMLDivElement, OverlayArrowProps>(
  ({ size = 8, className, style, ...rest }, reference): JSX.Element => {
    const styles = useMemo(() => overlayRecipe(), []);

    return (
      <AriaOverlayArrow
        {...rest}
        ref={reference}
        className={cn(styles.arrow(), className)}
        data-slot="overlay-arrow"
        style={style}
      >
        <svg aria-hidden="true" height={size} viewBox="0 0 8 8" width={size}>
          <path d="M0 0 L4 4 L8 0" />
        </svg>
      </AriaOverlayArrow>
    );
  },
);

OverlayArrow.displayName = 'IdeasUI.OverlayArrow';
