'use client';

import type { PopoverArrowProps } from './popover.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { OverlayArrow } from '@ideasui/overlay';
import { cn } from '@ideasui/utils';

import { useRequiredPopoverContext } from './popover-context';

/** Directional arrow indicator for `Popover`, reusing `@ideasui/overlay` `OverlayArrow`. */
export const PopoverArrow = forwardRef<HTMLDivElement, PopoverArrowProps>(
  ({ size = 8, className, style }, reference): JSX.Element => {
    const context = useRequiredPopoverContext('PopoverArrow');

    return (
      <OverlayArrow
        ref={reference}
        className={cn(context.styles.arrow(), context.classNames?.arrow, className)}
        size={size}
        style={style}
      />
    );
  },
);

PopoverArrow.displayName = 'IdeasUI.PopoverArrow';
