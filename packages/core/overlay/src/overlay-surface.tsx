'use client';

import type { OverlaySurfaceProps } from './overlay.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { overlay as overlayRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

/** Shared themed floating surface used by Select, Popover, Tooltip, Modal, Drawer, and Toast. */
export const OverlaySurface = forwardRef<HTMLDivElement, OverlaySurfaceProps>(
  (
    {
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

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(styles.surface(), className)}
        data-layer={layer}
        data-slot="overlay-surface"
        style={style}
      >
        {children}
      </div>
    );
  },
);

OverlaySurface.displayName = 'IdeasUI.OverlaySurface';
