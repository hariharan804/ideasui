'use client';

import type { SelectPopoverProps } from './select.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { OverlayPositioner } from '@ideasui/overlay';
import { cn } from '@ideasui/utils';

import { useRequiredSelectContext } from './select-context';

/**
 * Floating dropdown popover reusing `@ideasui/overlay` `OverlayPositioner`.
 * Automatically flips from bottom to top when bottom viewport space is unavailable.
 */
export const SelectPopover = forwardRef<HTMLElement, SelectPopoverProps>(
  (
    { placement, shouldFlip, matchTriggerWidth = true, className, children, ...rest },
    reference,
  ): JSX.Element => {
    const context = useRequiredSelectContext('SelectPopover');

    return (
      <OverlayPositioner
        {...rest}
        ref={reference}
        className={cn(context.styles.popover(), context.classNames?.popover, className)}
        data-slot="select-popover"
        isNonModal={rest.isNonModal ?? true}
        layer="dropdown"
        matchTriggerWidth={matchTriggerWidth}
        placement={placement ?? context.placement}
        shouldFlip={shouldFlip ?? context.shouldFlip}
      >
        {children}
      </OverlayPositioner>
    );
  },
);

SelectPopover.displayName = 'IdeasUI.SelectPopover';
