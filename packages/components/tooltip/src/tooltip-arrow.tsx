'use client';

import type { TooltipArrowProps } from './tooltip.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { OverlayArrow } from '@ideasui/overlay';
import { cn } from '@ideasui/utils';

import { useRequiredTooltipContext } from './tooltip-context';

/** Directional arrow indicator for `Tooltip`, reusing `@ideasui/overlay` `OverlayArrow`. */
export const TooltipArrow = forwardRef<HTMLDivElement, TooltipArrowProps>(
  ({ size = 8, className, style }, reference): JSX.Element => {
    const context = useRequiredTooltipContext('TooltipArrow');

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

TooltipArrow.displayName = 'IdeasUI.TooltipArrow';
