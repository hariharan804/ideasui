'use client';

import type { OverlayPortalProps } from './overlay.types';
import type { ReactPortal } from 'react';

import { useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

const noop = (): void => {};
const emptySubscribe = (): (() => void) => noop;

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

/**
 * SSR-safe portal primitive mounting overlay content into `portalContainer` or `document.body`.
 * Uses `useSyncExternalStore` to avoid hydration mismatches and cascading effect renders.
 */
export function OverlayPortal({
  portalContainer,
  children,
}: OverlayPortalProps): ReactPortal | null {
  const isClient = useIsClient();

  if (!isClient) {
    return null;
  }

  const target = portalContainer ?? globalThis.document?.body;

  if (!target) {
    return null;
  }

  return createPortal(children, target);
}

OverlayPortal.displayName = 'IdeasUI.OverlayPortal';
