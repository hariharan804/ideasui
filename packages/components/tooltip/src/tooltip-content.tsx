'use client';

import type { TooltipContentProps } from './tooltip.types';
import type { JSX } from 'react';

import { forwardRef, useContext, useMemo, useRef } from 'react';
import {
  Tooltip as AriaTooltip,
  TooltipContext as AriaTooltipContext,
  TooltipTriggerStateContext as AriaTooltipTriggerStateContext,
} from 'react-aria-components';
import { tooltip as tooltipRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { TooltipTriggerRefContext, useRequiredTooltipContext } from './tooltip-context';

/**
 * Floating tooltip surface built on React Aria `Tooltip` (`role="tooltip"`, `z-[80]`).
 * Remains open while hovered (WCAG 1.4.13).
 */
export const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(
  (
    { placement, shouldFlip, offset, crossOffset, size, color, className, style, children },
    reference,
  ): JSX.Element => {
    const context = useRequiredTooltipContext('TooltipContent');
    const fallbackRef = useRef<HTMLSpanElement | null>(null);
    const triggerRef = useContext(TooltipTriggerRefContext) ?? fallbackRef;
    const resolvedSize = size ?? context.size;
    const resolvedColor = color ?? context.color;

    const styles = useMemo(
      () =>
        resolvedSize === context.size && resolvedColor === context.color
          ? context.styles
          : tooltipRecipe({ size: resolvedSize, color: resolvedColor }),
      [resolvedSize, resolvedColor, context.size, context.color, context.styles],
    );

    const ariaTooltipContextValue = useMemo(
      () => ({
        id: context.tooltipId,
        triggerRef,
      }),
      [context.tooltipId, triggerRef],
    );

    const { isOpen, openImmediate, closeImmediate, closeWithDelay, cancelClose, classNames } =
      context;

    const ariaTooltipState = useMemo(
      () => ({
        isOpen,
        open: () => openImmediate(),
        close: (immediate?: boolean) => {
          if (immediate) {
            closeImmediate();
          } else {
            closeWithDelay();
          }
        },
      }),
      [isOpen, openImmediate, closeImmediate, closeWithDelay],
    );

    return (
      <AriaTooltipTriggerStateContext.Provider value={ariaTooltipState}>
        <AriaTooltipContext.Provider value={ariaTooltipContextValue}>
          <AriaTooltip
            ref={reference}
            className={cn(styles.content(), classNames?.content, className)}
            crossOffset={crossOffset ?? context.crossOffset}
            data-slot="tooltip-content"
            isOpen={isOpen}
            offset={offset ?? context.offset}
            placement={placement ?? context.placement}
            shouldFlip={shouldFlip ?? context.shouldFlip}
            style={{ zIndex: 80, ...style }}
            triggerRef={triggerRef}
          >
            <div onMouseEnter={cancelClose} onMouseLeave={closeWithDelay}>
              {children}
            </div>
          </AriaTooltip>
        </AriaTooltipContext.Provider>
      </AriaTooltipTriggerStateContext.Provider>
    );
  },
);

TooltipContent.displayName = 'IdeasUI.TooltipContent';
