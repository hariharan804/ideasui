import type { BoxAlign, BoxJustify, BoxProps, BoxSpacing, BoxWrap } from '@ideasui/box';
import type { ElementType, HTMLAttributes, ReactNode } from 'react';

/** Flex direction axis values supported by Stack. */
export type StackDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';

/** Slot class name overrides for Stack. */
export interface StackClassNames {
  /** Custom class names applied to the root Stack element. */
  readonly base?: string;
  /** Custom class names applied to each injected divider wrapper. */
  readonly divider?: string;
}

/** Slot prop overrides for Stack. */
export interface StackSlotProps {
  /** Custom HTML attributes applied to the root Stack element. */
  readonly base?: HTMLAttributes<HTMLElement>;
  /** Custom HTML attributes applied to each injected divider wrapper. */
  readonly divider?: HTMLAttributes<HTMLSpanElement>;
}

/** Own props specific to the Stack layout primitive. */
export interface StackOwnProps {
  /**
   * Flex direction — axis of the stack.
   * Avoid `row-reverse` / `column-reverse` with interactive children to preserve focus order (WCAG 2.4.3).
   * @default 'column'
   */
  readonly direction?: StackDirection;

  /**
   * Spacing between children mapped to the IdeasUI spacing scale.
   * @default '0'
   */
  readonly gap?: BoxSpacing;

  /**
   * Cross-axis alignment of children.
   * @default 'stretch' (`'center'` on `HStack`)
   */
  readonly align?: BoxAlign;

  /**
   * Main-axis distribution of children.
   * @default 'start'
   */
  readonly justify?: BoxJustify;

  /**
   * Flex wrap behavior.
   * @default 'nowrap'
   */
  readonly wrap?: BoxWrap;

  /**
   * When `true`, renders `inline-flex` instead of `flex`.
   * @default false
   */
  readonly isInline?: boolean;

  /**
   * Optional element rendered between each valid child (e.g. `<Divider />`).
   * Each divider is wrapped in a `<span data-slot="stack-divider" aria-hidden="true">`.
   */
  readonly divider?: ReactNode;

  /** Slot class name overrides. */
  readonly classNames?: StackClassNames;

  /** Slot prop overrides. */
  readonly slotProps?: StackSlotProps;
}

/**
 * Polymorphic Stack props built on top of `BoxProps<T>`.
 */
export type StackProps<T extends ElementType = 'div'> = Omit<
  BoxProps<T>,
  'display' | 'direction' | 'align' | 'justify' | 'wrap' | 'gap' | 'classNames' | 'slotProps'
> &
  StackOwnProps;

/** Horizontal stack props — `direction` is pre-bound to `'row'`. */
export type HStackProps<T extends ElementType = 'div'> = Omit<StackProps<T>, 'direction'>;

/** Vertical stack props — `direction` is pre-bound to `'column'`. */
export type VStackProps<T extends ElementType = 'div'> = Omit<StackProps<T>, 'direction'>;
