'use client';

import type { OverlayPositionerProps } from './overlay.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { Popover as AriaPopover } from 'react-aria-components';
import { overlay as overlayRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

/**
 * Collision-aware floating positioner wrapping React Aria `Popover`.
 * Automatically flips from bottom to top when bottom viewport space is unavailable.
 * Reused across SelectPopover, Popover, Popper, Dropdown, and Tooltip.
 */
export const OverlayPositioner = forwardRef<HTMLElement, OverlayPositionerProps>(
  (
    {
      placement = 'bottom start',
      shouldFlip = true,
      offset = 6,
      containerPadding = 12,
      maxHeight = 320,
      matchTriggerWidth = false,
      layer = 'popover',
      elevation = 'lg',
      radius = 'xl',
      padding = 'sm',
      className,
      style,
      children,
      ...rest
    },
    reference,
  ): JSX.Element => {
    const styles = useMemo(
      () => overlayRecipe({ layer, elevation, radius, padding }),
      [layer, elevation, radius, padding],
    );

    const mergedStyle = matchTriggerWidth ? { width: 'var(--trigger-width)', ...style } : style;

    return (
      <AriaPopover
        {...rest}
        ref={reference}
        className={cn(styles.surface(), styles.positioner(), className)}
        containerPadding={containerPadding}
        data-layer={layer}
        data-match-width={matchTriggerWidth ? 'true' : undefined}
        data-slot="overlay-positioner"
        maxHeight={maxHeight}
        offset={offset}
        placement={placement}
        shouldFlip={shouldFlip}
        style={mergedStyle}
      >
        {children}
      </AriaPopover>
    );
  },
);

OverlayPositioner.displayName = 'IdeasUI.OverlayPositioner';
