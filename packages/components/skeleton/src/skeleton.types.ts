import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

/** Animation mode for Skeleton placeholders. */
export type SkeletonAnimation = 'shimmer' | 'pulse' | 'none';

/** Animation speed presets for Skeleton. */
export type SkeletonSpeed = 'slow' | 'normal' | 'fast';

/** Base semantic background color for Skeleton. */
export type SkeletonColor = 'default' | 'primary' | 'neutral';

/** Border radius scale tokens for Skeleton. */
export type SkeletonRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

/** Size scale for SkeletonAvatar. */
export type SkeletonAvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** Size scale for SkeletonButton. */
export type SkeletonButtonSize = 'sm' | 'md' | 'lg';

/** Width preset for SkeletonButton. */
export type SkeletonButtonWidth = 'auto' | 'full';

/** Props for the base Skeleton primitive. */
export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Width token (`w-{value}`) or CSS length/percentage (e.g. `'40%'`, `'120px'`). @default 'full' */
  readonly w?: string;
  /** Height token (`h-{value}`) or CSS length/percentage (e.g. `'48px'`). @default '4' */
  readonly h?: string;
  /** Border radius scale token. @default 'md' */
  readonly radius?: SkeletonRadius;
  /** Animation style. @default 'shimmer' */
  readonly animation?: SkeletonAnimation;
  /** Animation speed. @default 'normal' */
  readonly speed?: SkeletonSpeed;
  /** Base semantic background color. @default 'default' */
  readonly color?: SkeletonColor;
  /** When `true`, hides the skeleton and fades in `children`. @default false */
  readonly isLoaded?: boolean;
  /** Custom class names merged onto the root element. */
  readonly className?: string;
  /** Inline style overrides. */
  readonly style?: CSSProperties;
  /** Content revealed when `isLoaded` is `true`. */
  readonly children?: ReactNode;
  /** Optional custom slot name override. */
  readonly 'data-slot'?: string;
}

/** Props omitted from compound Skeleton sub-components. */
type SkeletonDimensionKeys = 'w' | 'h' | 'radius';

/** Props for SkeletonText multi-line placeholder. */
export interface SkeletonTextProps extends Omit<SkeletonProps, SkeletonDimensionKeys> {
  /** Number of lines to render. @default 3 */
  readonly lines?: number;
  /** Width of the last line as any CSS width value. @default '60%' */
  readonly lastLineWidth?: string;
  /** Gap between lines (Tailwind spacing scale token). @default '2' */
  readonly gap?: string;
}

/** Props for SkeletonAvatar circular placeholder. */
export interface SkeletonAvatarProps extends Omit<SkeletonProps, SkeletonDimensionKeys> {
  /** Avatar circle size. @default 'md' */
  readonly size?: SkeletonAvatarSize;
  /** Renders a short label line below the circle. @default false */
  readonly hasLabel?: boolean;
}

/** Props for SkeletonButton placeholder. */
export interface SkeletonButtonProps extends Omit<SkeletonProps, SkeletonDimensionKeys> {
  /** Button height/width preset. @default 'md' */
  readonly size?: SkeletonButtonSize;
  /** Button width (`'auto'`, `'full'`, or any Tailwind/CSS width). @default 'auto' */
  readonly width?: SkeletonButtonWidth | (string & {});
}
