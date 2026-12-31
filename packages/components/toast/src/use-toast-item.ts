import type { ToastPosition } from './toast.types';
import type { PointerEvent } from 'react';

import { useCallback, useEffect, useRef } from 'react';

import { removeToastById } from './toast-store';

const SWIPE_THRESHOLD = 45;

function getSwipeDismissed(
  dx: number,
  dy: number,
  position: ToastPosition,
  isRtl: boolean,
): boolean {
  if (position === 'top-center') {
    return dy < -SWIPE_THRESHOLD;
  }
  if (position === 'bottom-center') {
    return dy > SWIPE_THRESHOLD;
  }
  const dismissLeft = isRtl ? position.endsWith('right') : position.endsWith('left');

  if (dismissLeft) {
    return dx < -SWIPE_THRESHOLD;
  }

  return dx > SWIPE_THRESHOLD;
}

export interface UseToastItemOptions {
  readonly id: string | number;
  readonly createdAt: number;
  readonly duration: number;
  readonly isPaused: boolean;
  readonly dismissible: boolean;
  readonly position: ToastPosition;
  readonly baseTranslateY: number;
  readonly baseScale: number;
}

export interface UseToastItemResult {
  readonly handleDismiss: () => void;
  readonly handlePointerDown: (event: PointerEvent<HTMLLIElement>) => void;
  readonly handlePointerMove: (event: PointerEvent<HTMLLIElement>) => void;
  readonly handlePointerUp: (event: PointerEvent<HTMLLIElement>) => void;
}

export function useToastItem({
  id,
  createdAt,
  duration,
  isPaused,
  dismissible,
  position,
  baseTranslateY,
  baseScale,
}: Readonly<UseToastItemOptions>): UseToastItemResult {
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const latestOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const remainingRef = useRef<number>(duration);
  const startTimeRef = useRef<number>(0);
  const baseTransformRef = useRef({ y: baseTranslateY, scale: baseScale });

  useEffect(() => {
    baseTransformRef.current = { y: baseTranslateY, scale: baseScale };
  }, [baseTranslateY, baseScale]);

  useEffect(() => {
    remainingRef.current = duration;
  }, [duration, createdAt]);

  useEffect(() => {
    if (!Number.isFinite(duration) || duration <= 0 || isPaused) {
      return;
    }

    startTimeRef.current = Date.now();
    const timer = globalThis.setTimeout(
      () => {
        if (!isDraggingRef.current) {
          removeToastById(id, 'auto');
        }
      },
      Math.max(0, remainingRef.current),
    );

    return () => {
      globalThis.clearTimeout(timer);
      const elapsed = Date.now() - startTimeRef.current;

      remainingRef.current = Math.max(0, remainingRef.current - elapsed);
    };
  }, [duration, isPaused, id, createdAt]);

  const handleDismiss = useCallback(() => {
    if (dismissible) {
      removeToastById(id, 'dismiss');
    }
  }, [dismissible, id]);

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLLIElement>) => {
      event.stopPropagation();
      if (!dismissible || event.button !== 0) {
        return;
      }
      const target = event.target as HTMLElement | null;

      if (target?.closest('button, a')) {
        return;
      }

      dragStartRef.current = { x: event.clientX, y: event.clientY };
      latestOffsetRef.current = { x: 0, y: 0 };
      isDraggingRef.current = true;
      event.currentTarget.dataset.swiping = 'true';

      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failures on synthetic pointer events
      }
    },
    [dismissible],
  );

  const handlePointerMove = useCallback((event: PointerEvent<HTMLLIElement>) => {
    const start = dragStartRef.current;

    if (!start) {
      return;
    }

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    latestOffsetRef.current = { x: dx, y: dy };
    const { y: baseY, scale } = baseTransformRef.current;
    const distance = Math.max(Math.abs(dx), Math.abs(dy));
    const el = event.currentTarget;

    el.style.transform = `translate3d(${dx}px, ${baseY + dy}px, 0) scale(${scale})`;
    el.style.opacity = String(Math.max(0.25, 1 - distance / 180));
  }, []);

  const handlePointerUp = useCallback(
    (event: PointerEvent<HTMLLIElement>) => {
      const start = dragStartRef.current;

      if (!start) {
        return;
      }

      dragStartRef.current = null;
      isDraggingRef.current = false;
      const el = event.currentTarget;

      delete el.dataset.swiping;

      try {
        if (el.hasPointerCapture?.(event.pointerId)) {
          el.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore release failures on synthetic pointer events
      }

      const { x, y } = latestOffsetRef.current;

      latestOffsetRef.current = { x: 0, y: 0 };

      const isRtl = el.closest('[dir="rtl"]') !== null;

      if (getSwipeDismissed(x, y, position, isRtl)) {
        removeToastById(id, 'dismiss');
      } else {
        const { y: baseY, scale } = baseTransformRef.current;

        el.style.transform = `translate3d(0px, ${baseY}px, 0) scale(${scale})`;
        el.style.opacity = '1';
      }
    },
    [position, id],
  );

  return {
    handleDismiss,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
}
