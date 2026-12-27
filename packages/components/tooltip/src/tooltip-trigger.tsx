'use client';

import type { TooltipTriggerProps } from './tooltip.types';
import type { JSX } from 'react';

import { useContext } from 'react';

import { TooltipTriggerRefContext, useRequiredTooltipContext } from './tooltip-context';

/**
 * Trigger wrapper for `Tooltip`. Safely wraps any child (IdeasUI Button, native elements, icons,
 * or disabled controls) with reliable hover/focus listeners and a real DOM ref for positioning.
 */
export function TooltipTrigger({ children }: TooltipTriggerProps): JSX.Element {
  const context = useRequiredTooltipContext('TooltipTrigger');
  const triggerRef = useContext(TooltipTriggerRefContext);

  const handleMouseEnter = (): void => {
    if (context.isDisabled || context.triggerMode === 'focus') {
      return;
    }
    context.openWithDelay();
  };

  const handleMouseLeave = (): void => {
    if (context.triggerMode === 'focus') {
      return;
    }
    context.closeWithDelay();
  };

  const handleFocus = (): void => {
    if (context.isDisabled) {
      return;
    }
    context.openImmediate();
  };

  const handleBlur = (): void => {
    context.closeImmediate();
  };

  return (
    <span
      ref={triggerRef}
      aria-describedby={context.isOpen ? context.tooltipId : undefined}
      className="inline-flex items-center"
      data-slot="tooltip-trigger"
      onBlur={handleBlur}
      onFocus={handleFocus}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </span>
  );
}

TooltipTrigger.displayName = 'IdeasUI.TooltipTrigger';
