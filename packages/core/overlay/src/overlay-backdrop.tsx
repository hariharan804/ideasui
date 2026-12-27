'use client';

import type { OverlayBackdropProps } from './overlay.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { overlay as overlayRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

/** Shared backdrop dimmer for Modal, Drawer, and full-screen overlays. */
export const OverlayBackdrop = forwardRef<HTMLDivElement, OverlayBackdropProps>(
  ({ layer = 'modal', isBlurred = false, className, style, ...rest }, reference): JSX.Element => {
    const styles = useMemo(() => overlayRecipe({ layer, isBlurred }), [layer, isBlurred]);

    return (
      <div
        {...rest}
        ref={reference}
        aria-hidden="true"
        className={cn(styles.backdrop(), className)}
        data-layer={layer}
        data-slot="overlay-backdrop"
        style={style}
      />
    );
  },
);

OverlayBackdrop.displayName = 'IdeasUI.OverlayBackdrop';
