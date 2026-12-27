/**
 * Canonical z-index stacking scale shared across all IdeasUI floating and overlay components.
 * Ensures tooltips inside modals and selects inside drawers always stack predictably.
 */
export const OVERLAY_Z_INDEX = {
  sticky: 20,
  dropdown: 50,
  popover: 60,
  modal: 70,
  drawer: 70,
  tooltip: 80,
  toast: 90,
} as const;

/** Stacking layer keys accepted by overlay primitives. */
export type OverlayLayer = Exclude<keyof typeof OVERLAY_Z_INDEX, 'sticky'>;
