'use client';

import type { TooltipProps } from './tooltip.types';
import type { JSX } from 'react';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { tooltip as tooltipRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { TooltipArrow } from './tooltip-arrow';
import { TooltipContent } from './tooltip-content';
import { TooltipContext, TooltipTriggerRefContext } from './tooltip-context';
import { TooltipTrigger } from './tooltip-trigger';

interface TooltipTimers {
  openWithDelay: () => void;
  openImmediate: () => void;
  closeWithDelay: () => void;
  closeImmediate: () => void;
  cancelClose: () => void;
}

function useTooltipTimers(
  delay: number,
  closeDelay: number,
  setOpen: (next: boolean) => void,
): TooltipTimers {
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback((): void => {
    if (openTimerRef.current !== null) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openImmediate = useCallback((): void => {
    clearTimers();
    setOpen(true);
  }, [clearTimers, setOpen]);

  const closeImmediate = useCallback((): void => {
    clearTimers();
    setOpen(false);
  }, [clearTimers, setOpen]);

  const openWithDelay = useCallback((): void => {
    clearTimers();

    if (delay <= 0) {
      setOpen(true);

      return;
    }
    openTimerRef.current = setTimeout(() => setOpen(true), delay);
  }, [clearTimers, delay, setOpen]);

  const closeWithDelay = useCallback((): void => {
    clearTimers();

    if (closeDelay <= 0) {
      setOpen(false);

      return;
    }
    closeTimerRef.current = setTimeout(() => setOpen(false), closeDelay);
  }, [clearTimers, closeDelay, setOpen]);

  const cancelClose = useCallback((): void => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  return { openWithDelay, openImmediate, closeWithDelay, closeImmediate, cancelClose };
}

function mergeTooltipStyle(
  slotStyle?: TooltipProps['style'],
  style?: TooltipProps['style'],
): TooltipProps['style'] {
  if (!slotStyle && !style) {
    return undefined;
  }

  return { ...slotStyle, ...style };
}

/**
 * Tooltip displays brief, contextual hints on hover or keyboard focus.
 * Built on `@ideasui/overlay` (`OverlayArrow`, `z-[80]`) and React Aria `Tooltip`.
 * Supports both Single Component (Shorthand) (`content` prop) and Compound APIs.
 */
function TooltipBase(props: TooltipProps): JSX.Element {
  const {
    content,
    isOpen: controlledOpen,
    defaultOpen = false,
    onOpenChange,
    placement = 'top',
    shouldFlip = true,
    offset = 6,
    crossOffset = 0,
    showArrow = true,
    size = 'md',
    color = 'default',
    delay = 300,
    closeDelay = 150,
    isDisabled = false,
    trigger: triggerMode = 'hover',
    classNames,
    slotProps,
    className,
    style,
    children,
  } = props;

  const autoId = useId();
  const tooltipId = `ideasui-tooltip-${autoId}`;
  const triggerRef = useRef<HTMLSpanElement | null>(null);

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = isDisabled ? false : (controlledOpen ?? uncontrolledOpen);

  const setOpen = useCallback(
    (next: boolean): void => {
      if (controlledOpen === undefined) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange],
  );

  const timers = useTooltipTimers(delay, closeDelay, setOpen);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        timers.closeImmediate();
      }
    };

    globalThis.document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      globalThis.document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen, timers]);

  const styles = useMemo(() => tooltipRecipe({ size, color }), [size, color]);

  const contextValue = useMemo(
    () => ({
      isOpen,
      isDisabled,
      triggerMode,
      tooltipId,
      openWithDelay: timers.openWithDelay,
      openImmediate: timers.openImmediate,
      closeWithDelay: timers.closeWithDelay,
      closeImmediate: timers.closeImmediate,
      cancelClose: timers.cancelClose,
      size,
      color,
      placement,
      shouldFlip,
      offset,
      crossOffset,
      styles,
      classNames,
    }),
    [
      isOpen,
      isDisabled,
      triggerMode,
      tooltipId,
      timers.openWithDelay,
      timers.openImmediate,
      timers.closeWithDelay,
      timers.closeImmediate,
      timers.cancelClose,
      size,
      color,
      placement,
      shouldFlip,
      offset,
      crossOffset,
      styles,
      classNames,
    ],
  );

  const isShorthand = content !== undefined;

  return (
    <TooltipTriggerRefContext.Provider value={triggerRef}>
      <TooltipContext.Provider value={contextValue}>
        {isShorthand ? (
          <>
            <TooltipTrigger>{children}</TooltipTrigger>
            <TooltipContent
              {...slotProps?.content}
              className={cn(slotProps?.content?.className, className)}
              style={mergeTooltipStyle(slotProps?.content?.style, style)}
            >
              {showArrow ? <TooltipArrow {...slotProps?.arrow} /> : null}
              {content}
            </TooltipContent>
          </>
        ) : (
          children
        )}
      </TooltipContext.Provider>
    </TooltipTriggerRefContext.Provider>
  );
}

TooltipBase.displayName = 'IdeasUI.Tooltip';

export type TooltipComponent = typeof TooltipBase & {
  Trigger: typeof TooltipTrigger;
  Content: typeof TooltipContent;
  Arrow: typeof TooltipArrow;
};

export const Tooltip = TooltipBase as TooltipComponent;

Tooltip.Trigger = TooltipTrigger;
Tooltip.Content = TooltipContent;
Tooltip.Arrow = TooltipArrow;
