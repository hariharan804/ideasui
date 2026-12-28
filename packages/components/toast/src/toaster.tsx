import type { ToastItem, ToastPosition, ToasterProps } from './toast.types';
import type { CSSProperties, ReactElement } from 'react';

import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';
import { toast as toastRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { ToastItemView } from './toast-item';
import { getServerToastsSnapshot, getToastsSnapshot, subscribeToasts } from './toast-store';

const noopUnsubscribe = (): void => {};
const noopSubscribe = (): (() => void) => noopUnsubscribe;
const getClientMounted = (): boolean => true;
const getServerMounted = (): boolean => false;

const DEFAULT_TOAST_HEIGHT = 72;
const LIST_CLASS_CACHE = new Map<ToastPosition, string>();

function getListClass(position: ToastPosition): string {
  const cached = LIST_CLASS_CACHE.get(position);

  if (cached !== undefined) {
    return cached;
  }

  const next = toastRecipe({ position }).list();

  LIST_CLASS_CACHE.set(position, next);

  return next;
}

function getListOffsetStyle(
  position: ToastPosition,
  offset: string,
  height: number,
  isExpanded: boolean,
): CSSProperties {
  const isTop = position.startsWith('top');
  const style: CSSProperties = {
    height: isExpanded ? height : DEFAULT_TOAST_HEIGHT + 28,
    pointerEvents: 'auto',
  };

  if (isTop) {
    style.insetBlockStart = offset;
  } else {
    style.insetBlockEnd = offset;
  }

  if (position.endsWith('left')) {
    style.insetInlineStart = offset;
  } else if (position.endsWith('right')) {
    style.insetInlineEnd = offset;
  }

  return style;
}

function computeStackLayout(
  items: readonly ToastItem[],
  heights: Readonly<Record<string, number>>,
  gap: number,
): { readonly offsets: number[]; readonly totalHeight: number } {
  let runningOffset = 0;
  const offsets = items.map((item) => {
    const itemOffset = runningOffset;
    const itemHeight = heights[String(item.id)] ?? DEFAULT_TOAST_HEIGHT;

    runningOffset += itemHeight + gap;

    return itemOffset;
  });

  return {
    offsets,
    totalHeight: Math.max(DEFAULT_TOAST_HEIGHT, runningOffset - gap),
  };
}

function groupToastsByPosition(
  items: readonly ToastItem[],
  fallbackPosition: ToastPosition,
): Map<ToastPosition, ToastItem[]> {
  const map = new Map<ToastPosition, ToastItem[]>();

  for (const item of items) {
    const pos = item.position ?? fallbackPosition;
    const existing = map.get(pos);

    if (existing) {
      existing.push(item);
    } else {
      map.set(pos, [item]);
    }
  }

  return map;
}

function useDebouncedHover(): {
  readonly isHovered: boolean;
  readonly onEnter: () => void;
  readonly onLeave: () => void;
} {
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onEnter = useCallback(() => {
    if (timeoutRef.current !== null) {
      globalThis.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsHovered(true);
  }, []);

  const onLeave = useCallback(() => {
    if (timeoutRef.current !== null) {
      globalThis.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = globalThis.setTimeout(() => {
      setIsHovered(false);
      timeoutRef.current = null;
    }, 80);
  }, []);

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) {
        globalThis.clearTimeout(timeoutRef.current);
      }
    },
    [],
  );

  return { isHovered, onEnter, onLeave };
}

export const Toaster = forwardRef<HTMLElement, ToasterProps>((props, ref): ReactElement | null => {
  const {
    id: toasterId,
    position: defaultPosition = 'bottom-right',
    expand = false,
    visibleToasts = 3,
    richColors = false,
    closeButton = false,
    invert = false,
    duration = 4000,
    gap = 12,
    offset = '24px',
    dir = 'auto',
    containerAriaLabel = 'Notifications',
    toastOptions,
    icons,
    classNames,
    slotProps,
  } = props;

  const isMounted = useSyncExternalStore(noopSubscribe, getClientMounted, getServerMounted);
  const allToasts = useSyncExternalStore(
    subscribeToasts,
    getToastsSnapshot,
    getServerToastsSnapshot,
  );

  const { isHovered, onEnter, onLeave } = useDebouncedHover();
  const [isPageHidden, setIsPageHidden] = useState(false);
  const [heights, setHeights] = useState<Readonly<Record<string, number>>>({});

  const scopedToasts = useMemo(
    () =>
      allToasts.filter((item) =>
        toasterId === undefined ? item.toasterId === undefined : item.toasterId === toasterId,
      ),
    [allToasts, toasterId],
  );

  const hasToasts = scopedToasts.length > 0;

  // Prune dismissed toast heights to prevent unbounded memory growth
  const activeHeights = useMemo(() => {
    if (!hasToasts) {
      return {};
    }

    const next: Record<string, number> = {};

    for (const item of scopedToasts) {
      const key = String(item.id);
      const val = heights[key];

      if (val !== undefined) {
        next[key] = val;
      }
    }

    return next;
  }, [hasToasts, scopedToasts, heights]);

  const handleHeightChange = useCallback((id: string | number, nextHeight: number) => {
    const key = String(id);

    setHeights((prev) => (prev[key] === nextHeight ? prev : { ...prev, [key]: nextHeight }));
  }, []);

  useEffect(() => {
    if (!hasToasts) {
      return;
    }

    const handleVisibility = (): void => {
      setIsPageHidden(document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [hasToasts]);

  const groupedByPosition = useMemo(
    () => groupToastsByPosition(scopedToasts, toastOptions?.position ?? defaultPosition),
    [scopedToasts, toastOptions?.position, defaultPosition],
  );

  const rootToasterClass = useMemo(
    () => cn(toastRecipe({ position: defaultPosition }).toaster(), classNames?.toaster),
    [defaultPosition, classNames?.toaster],
  );

  if (!isMounted || typeof document === 'undefined') {
    return null;
  }

  const offsetValue = typeof offset === 'number' ? `${offset}px` : offset;
  const isExpanded = expand || isHovered;
  const isPaused = isHovered || isPageHidden;

  return createPortal(
    <section
      ref={ref}
      aria-atomic="false"
      aria-label={containerAriaLabel}
      aria-live="polite"
      aria-relevant="additions text"
      data-react-aria-top-layer="true"
      data-slot="toaster"
      dir={dir === 'auto' ? undefined : dir}
      tabIndex={-1}
      {...slotProps?.toaster}
      className={cn(rootToasterClass, slotProps?.toaster?.className)}
    >
      {[...groupedByPosition.entries()].map(([position, items]) => {
        const visibleItems = items.slice(0, Math.max(1, visibleToasts));
        const { offsets, totalHeight } = computeStackLayout(visibleItems, activeHeights, gap);

        return (
          <ol
            key={position}
            data-expanded={isExpanded || undefined}
            data-position={position}
            data-slot="toast-list"
            style={getListOffsetStyle(position, offsetValue, totalHeight, isExpanded)}
            onBlur={onLeave}
            onFocus={onEnter}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            {...slotProps?.list}
            className={cn(getListClass(position), classNames?.list, slotProps?.list?.className)}
          >
            {visibleItems.map((item, index) => (
              <ToastItemView
                key={item.id}
                defaultCloseButton={item.closeButton ?? toastOptions?.closeButton ?? closeButton}
                defaultDuration={item.duration ?? toastOptions?.duration ?? duration}
                defaultInvert={item.invert ?? toastOptions?.invert ?? invert}
                expandedOffset={offsets[index] ?? 0}
                index={index}
                isExpanded={isExpanded}
                isPaused={isPaused}
                item={item}
                position={position}
                richColors={richColors}
                toasterClassNames={classNames}
                toasterIcons={icons}
                onHeightChange={handleHeightChange}
              />
            ))}
          </ol>
        );
      })}
    </section>,
    document.body,
  );
});

Toaster.displayName = 'IdeasUI.Toaster';
