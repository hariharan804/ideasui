import type { OverlayLayer } from './overlay.constants';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type {
  OverlayArrowProps as AriaOverlayArrowProps,
  PopoverProps as AriaPopoverProps,
} from 'react-aria-components';

/** Supported floating placement positions relative to an anchor element. */
export type OverlayPlacement =
  | 'top'
  | 'top start'
  | 'top end'
  | 'bottom'
  | 'bottom start'
  | 'bottom end'
  | 'left'
  | 'right'
  | 'start'
  | 'end';

/** Box shadow elevation tokens for overlay surfaces. */
export type OverlayElevation = 'none' | 'sm' | 'md' | 'lg' | 'xl';

/** Border radius tokens for overlay surfaces. */
export type OverlayRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/** Internal padding tokens for overlay surfaces. */
export type OverlayPadding = 'none' | 'sm' | 'md' | 'lg';

/** Props for the SSR-safe OverlayPortal component. */
export interface OverlayPortalProps {
  /** Custom DOM container element to mount into. Defaults to `document.body`. */
  readonly portalContainer?: Element | DocumentFragment | null;
  /** Content rendered inside the portal. */
  readonly children: ReactNode;
}

/** Props for the reusable OverlayBackdrop dimmer component. */
export interface OverlayBackdropProps extends HTMLAttributes<HTMLDivElement> {
  /** Stacking layer matching the overlay it backs. @default 'modal' */
  readonly layer?: OverlayLayer;
  /** Applies a subtle frosted backdrop blur. @default false */
  readonly isBlurred?: boolean;
  /** Custom class names merged onto the backdrop element. */
  readonly className?: string;
  /** Inline style overrides. */
  readonly style?: CSSProperties;
}

/** Props for the shared OverlaySurface floating container. */
export interface OverlaySurfaceProps extends HTMLAttributes<HTMLDivElement> {
  /** Stacking layer token. @default 'popover' */
  readonly layer?: OverlayLayer;
  /** Box shadow elevation token. @default 'lg' */
  readonly elevation?: OverlayElevation;
  /** Border radius token. @default 'xl' */
  readonly radius?: OverlayRadius;
  /** Internal padding token. @default 'sm' */
  readonly padding?: OverlayPadding;
  /** Custom class names merged onto the surface container. */
  readonly className?: string;
  /** Inline style overrides. */
  readonly style?: CSSProperties;
  /** Surface content. */
  readonly children?: ReactNode;
}

/** Props for the directional OverlayArrow pointer. */
export interface OverlayArrowProps extends Omit<
  AriaOverlayArrowProps,
  'className' | 'style' | 'children'
> {
  /** Arrow width/height size in pixels. @default 8 */
  readonly size?: number;
  /** Custom class names merged onto the arrow wrapper. */
  readonly className?: string;
  /** Inline style overrides. */
  readonly style?: CSSProperties;
}

/** Props for the collision-aware auto-flip OverlayPositioner component. */
export interface OverlayPositionerProps extends Omit<
  AriaPopoverProps,
  'className' | 'style' | 'children'
> {
  /** Preferred placement relative to anchor trigger. @default 'bottom start' */
  readonly placement?: OverlayPlacement;
  /** Automatically flips to the opposite side when viewport space is insufficient. @default true */
  readonly shouldFlip?: boolean;
  /** Gap in pixels between anchor and floating surface. @default 6 */
  readonly offset?: number;
  /** Safety margin in pixels from viewport edges. @default 12 */
  readonly containerPadding?: number;
  /** Maximum height in pixels before scrolling inside content. @default 320 */
  readonly maxHeight?: number;
  /** Matches floating surface width to anchor trigger via `--trigger-width`. @default false */
  readonly matchTriggerWidth?: boolean;
  /** Stacking layer token. @default 'popover' */
  readonly layer?: OverlayLayer;
  /** Box shadow elevation token. @default 'lg' */
  readonly elevation?: OverlayElevation;
  /** Border radius token. @default 'xl' */
  readonly radius?: OverlayRadius;
  /** Internal padding token. @default 'sm' */
  readonly padding?: OverlayPadding;
  /** Custom class names merged onto the positioned surface. */
  readonly className?: string;
  /** Inline style overrides. */
  readonly style?: CSSProperties;
  /** Floating content (e.g. `ListBox`, `Dialog`, tooltip text). */
  readonly children?: ReactNode;
}
