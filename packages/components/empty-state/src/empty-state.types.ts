import type { ElementType, HTMLAttributes, ReactNode } from 'react';

/** Visual container framing style for the empty state. */
export type EmptyStateVariant = 'default' | 'bordered' | 'surface' | 'minimal';

/** Padding and typography density preset. */
export type EmptyStateSize = 'sm' | 'md' | 'lg';

/** Horizontal content alignment. */
export type EmptyStateAlign = 'center' | 'start';

/** Visual wrapper treatment for `EmptyStateMedia`. */
export type EmptyStateMediaVariant = 'default' | 'icon' | 'outline';

/** Slot class name overrides for EmptyState sub-elements. */
export interface EmptyStateClassNames {
  readonly base?: string;
  readonly media?: string;
  readonly header?: string;
  readonly title?: string;
  readonly description?: string;
  readonly actions?: string;
}

/** Optional extra props forwarded to individual EmptyState slots in shorthand or compound mode. */
export interface EmptyStateSlotProps {
  readonly media?: HTMLAttributes<HTMLDivElement>;
  readonly header?: HTMLAttributes<HTMLDivElement>;
  readonly title?: HTMLAttributes<HTMLHeadingElement>;
  readonly description?: HTMLAttributes<HTMLParagraphElement>;
  readonly actions?: HTMLAttributes<HTMLDivElement>;
}

/** Props for the root `EmptyState` component. */
export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Container framing style. @default 'default' */
  readonly variant?: EmptyStateVariant;
  /** Spacing and typography density. @default 'md' */
  readonly size?: EmptyStateSize;
  /** Content alignment. @default 'center' */
  readonly align?: EmptyStateAlign;
  /** Visual style for the shorthand icon container. @default 'icon' */
  readonly mediaVariant?: EmptyStateMediaVariant;
  /** Shorthand icon or illustration rendered inside `EmptyStateMedia`. */
  readonly icon?: ReactNode;
  /** Shorthand title rendered inside `EmptyStateTitle`. */
  readonly title?: ReactNode;
  /** Shorthand description rendered inside `EmptyStateDescription`. */
  readonly description?: ReactNode;
  /** Shorthand action buttons/links rendered inside `EmptyStateActions`. */
  readonly action?: ReactNode;
  /** Slot class name overrides. */
  readonly classNames?: EmptyStateClassNames;
  /** Additional props forwarded to internal slots (`media`, `header`, `title`, `description`, `actions`). */
  readonly slotProps?: EmptyStateSlotProps;
  /** Compound children overriding shorthand layout. */
  readonly children?: ReactNode;
}

/** Props for `EmptyStateMedia`. */
export interface EmptyStateMediaProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual wrapper style for the icon/illustration. */
  readonly variant?: EmptyStateMediaVariant;
}

/** Props for `EmptyStateHeader`. */
export type EmptyStateHeaderProps = HTMLAttributes<HTMLDivElement>;

/** Props for `EmptyStateTitle`. */
export interface EmptyStateTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Custom heading element to maintain proper document hierarchy. @default 'h3' */
  readonly as?: ElementType;
}

/** Props for `EmptyStateDescription`. */
export type EmptyStateDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

/** Props for `EmptyStateActions`. */
export type EmptyStateActionsProps = HTMLAttributes<HTMLDivElement>;
