'use client';

import type { ModalBreakpoint, ModalMobileBreakpoint } from './modal.types';
import type { ForwardedRef, PointerEvent as ReactPointerEvent, RefObject } from 'react';

import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';

const MODAL_BREAKPOINTS: Record<ModalBreakpoint, number> = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
};

const SCROLLABLE_OVERLAY_SELECTOR =
  '[data-slot="modal-content"], [data-slot="overlay-positioner"], [data-slot="select-popover"], [data-slot="dropdown-menu-content"]';

export function resolveBreakpointPx(breakpoint: ModalMobileBreakpoint): number {
  return typeof breakpoint === 'number' ? breakpoint : MODAL_BREAKPOINTS[breakpoint];
}

function getBreakpointMediaQuery(enabled: boolean, breakpointPx: number): MediaQueryList | null {
  if (!enabled || typeof globalThis.matchMedia !== 'function') {
    return null;
  }

  return globalThis.matchMedia(`(max-width: ${breakpointPx - 0.02}px)`);
}

export function useIsBelowBreakpoint(enabled: boolean, breakpointPx: number): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void): (() => void) => {
      const query = getBreakpointMediaQuery(enabled, breakpointPx);

      if (!query) {
        return () => {};
      }

      query.addEventListener('change', onStoreChange);

      return () => {
        query.removeEventListener('change', onStoreChange);
      };
    },
    [enabled, breakpointPx],
  );

  const getSnapshot = useCallback(
    (): boolean => getBreakpointMediaQuery(enabled, breakpointPx)?.matches ?? false,
    [enabled, breakpointPx],
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

function canScrollInsideOverlay(target: Element | null): boolean {
  if (!target) {
    return false;
  }

  const container = target.closest(SCROLLABLE_OVERLAY_SELECTOR);

  if (!container) {
    return false;
  }

  let current: Element | null = target;

  while (current && current !== container.parentElement) {
    if (current instanceof HTMLElement && current.scrollHeight > current.clientHeight) {
      const overflowY = globalThis.getComputedStyle(current).overflowY;

      if (overflowY === 'auto' || overflowY === 'scroll') {
        return true;
      }
    }
    current = current.parentElement;
  }

  return false;
}

/**
 * Prevents background window scrolling while a modal is open WITHOUT toggling
 * root `overflow-y` (avoiding scrollbar hide/show UI blinking).
 */
export function usePreventWindowScroll(isOpen: boolean): void {
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') {
      return;
    }

    const handleScrollEvent = (event: WheelEvent | TouchEvent): void => {
      const target = event.target instanceof Element ? event.target : null;

      if (canScrollInsideOverlay(target)) {
        return;
      }

      event.preventDefault();
    };

    document.addEventListener('wheel', handleScrollEvent, { passive: false });
    document.addEventListener('touchmove', handleScrollEvent, { passive: false });

    return () => {
      document.removeEventListener('wheel', handleScrollEvent);
      document.removeEventListener('touchmove', handleScrollEvent);
    };
  }, [isOpen]);
}

interface DragState {
  pointerId: number;
  startY: number;
  startHeight: number;
  currentHeight: number;
  maxHeight: number;
  dialogElement: HTMLDivElement;
}

export interface UseBottomSheetDragOptions {
  enabled: boolean;
  isOpen: boolean;
  dismissHeightThreshold: number;
  dialogRef: RefObject<HTMLDivElement | null>;
  onDismiss: () => void;
}

export interface UseBottomSheetDragReturn {
  onPointerDown: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerMove: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerUp: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerCancel: (event: ReactPointerEvent<HTMLDivElement>) => void;
}

function setDialogStyle(
  element: HTMLDivElement | null,
  height: string,
  maxHeight: string,
  transition: string,
): void {
  if (!element) {
    return;
  }
  element.style.height = height;
  element.style.maxHeight = maxHeight;
  element.style.transition = transition;
}

function resetDialogInlineHeight(dialogElement: HTMLDivElement | null): void {
  setDialogStyle(dialogElement, '', '', '');
}

export function useBottomSheetDrag({
  enabled,
  isOpen,
  dismissHeightThreshold,
  dialogRef,
  onDismiss,
}: UseBottomSheetDragOptions): UseBottomSheetDragReturn {
  const dragStateRef = useRef<DragState | null>(null);

  useEffect(() => {
    if (!isOpen) {
      dragStateRef.current = null;
      resetDialogInlineHeight(dialogRef.current);
    }
  }, [isOpen, dialogRef]);

  const finishDrag = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>): void => {
      const state = dragStateRef.current;

      if (!state || state.pointerId !== event.pointerId) {
        return;
      }

      if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      dragStateRef.current = null;

      if (state.currentHeight < dismissHeightThreshold) {
        state.dialogElement.style.transition = '';
        onDismiss();

        return;
      }

      const prefersReduced =
        typeof globalThis.matchMedia === 'function' &&
        globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;

      setDialogStyle(
        state.dialogElement,
        `${state.currentHeight}px`,
        '100dvh',
        prefersReduced ? '' : 'height 160ms ease-out',
      );

      if (!prefersReduced) {
        globalThis.setTimeout(() => {
          if (state.dialogElement && !dragStateRef.current) {
            state.dialogElement.style.transition = '';
          }
        }, 180);
      }
    },
    [dismissHeightThreshold, onDismiss],
  );

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>): void => {
      const dialogElement = event.currentTarget.closest<HTMLDivElement>(
        '[data-slot="modal-content"]',
      );

      if (!enabled || !dialogElement) {
        return;
      }

      const startHeight = dialogElement.getBoundingClientRect().height;
      const maxHeight = Math.max(dismissHeightThreshold + 40, globalThis.innerHeight - 16);

      dragStateRef.current = {
        pointerId: event.pointerId,
        startY: event.clientY,
        startHeight,
        currentHeight: startHeight,
        maxHeight,
        dialogElement,
      };
      setDialogStyle(dialogElement, `${startHeight}px`, '100dvh', 'none');
      event.currentTarget.setPointerCapture?.(event.pointerId);
    },
    [enabled, dismissHeightThreshold],
  );

  const onPointerMove = useCallback((event: ReactPointerEvent<HTMLDivElement>): void => {
    const state = dragStateRef.current;

    if (!state || state.pointerId !== event.pointerId) {
      return;
    }

    const deltaY = state.startY - event.clientY;
    const nextHeight = Math.min(state.maxHeight, Math.max(0, state.startHeight + deltaY));

    dragStateRef.current = { ...state, currentHeight: nextHeight };
    setDialogStyle(state.dialogElement, `${nextHeight}px`, '100dvh', 'none');
  }, []);

  return { onPointerDown, onPointerMove, onPointerUp: finishDrag, onPointerCancel: finishDrag };
}

function assignForwardedRef(
  forwardedRef: ForwardedRef<HTMLDivElement>,
  node: HTMLDivElement | null,
): void {
  if (typeof forwardedRef === 'function') {
    forwardedRef(node);
  } else if (forwardedRef) {
    forwardedRef.current = node;
  }
}

export function useMergedDialogRef(forwardedRef: ForwardedRef<HTMLDivElement>): {
  internalDialogRef: RefObject<HTMLDivElement | null>;
  setDialogRef: (node: HTMLDivElement | null) => void;
} {
  const internalDialogRef = useRef<HTMLDivElement | null>(null);
  const setDialogRef = useCallback(
    (node: HTMLDivElement | null): void => {
      internalDialogRef.current = node;
      assignForwardedRef(forwardedRef, node);
    },
    [forwardedRef],
  );

  return { internalDialogRef, setDialogRef };
}
