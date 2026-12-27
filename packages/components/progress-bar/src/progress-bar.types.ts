import type { HTMLAttributes, ReactNode } from 'react';
import type { ProgressBarProps as AriaProgressBarProps } from 'react-aria-components';

/** Semantic color tone for the progress indicator. */
export type ProgressBarColor =
  'default' | 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'danger' | 'info';

/** Visual style treatment for the indicator bar. */
export type ProgressBarVariant = 'solid' | 'striped' | 'animated' | 'gradient';

/** Height and typography density preset. */
export type ProgressBarSize = 'xs' | 'sm' | 'md' | 'lg';

/** Corner radius preset for track and indicator. */
export type ProgressBarRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

/** Slot class name overrides for ProgressBar sub-elements. */
export interface ProgressBarClassNames {
  readonly base?: string;
  readonly header?: string;
  readonly label?: string;
  readonly value?: string;
  readonly track?: string;
  readonly indicator?: string;
}

/** Additional props forwarded to internal ProgressBar slots. */
export interface ProgressBarSlotProps {
  readonly header?: HTMLAttributes<HTMLDivElement>;
  readonly label?: HTMLAttributes<HTMLLabelElement>;
  readonly value?: HTMLAttributes<HTMLSpanElement>;
  readonly track?: HTMLAttributes<HTMLDivElement>;
  readonly indicator?: HTMLAttributes<HTMLDivElement>;
}

/** Render state passed to compound children render prop. */
export interface ProgressBarRenderState {
  readonly percentage?: number;
  readonly valueText?: string;
  readonly isIndeterminate: boolean;
}

/** Props for the root `ProgressBar` component. */
export interface ProgressBarProps extends Omit<AriaProgressBarProps, 'className' | 'children'> {
  /** Visible label rendered in `ProgressBarLabel` (shorthand mode). */
  readonly label?: ReactNode;
  /** Shows the formatted percentage/value text beside the label. @default false */
  readonly showValueLabel?: boolean;
  /** Semantic color tone. @default 'primary' */
  readonly color?: ProgressBarColor;
  /** Visual bar variant. @default 'solid' */
  readonly variant?: ProgressBarVariant;
  /** Track height density preset. @default 'md' */
  readonly size?: ProgressBarSize;
  /** Corner radius preset. @default 'full' */
  readonly radius?: ProgressBarRadius;
  /** Extra root class name override. */
  readonly className?: string;
  /** Slot class name overrides. */
  readonly classNames?: ProgressBarClassNames;
  /** Additional props forwarded to internal slots (`header`, `label`, `value`, `track`, `indicator`). */
  readonly slotProps?: ProgressBarSlotProps;
  /** Optional compound children overriding shorthand layout. */
  readonly children?: ReactNode | ((renderProps: ProgressBarRenderState) => ReactNode);
}

/** Props for `ProgressBarHeader`. */
export type ProgressBarHeaderProps = HTMLAttributes<HTMLDivElement>;

/** Props for `ProgressBarLabel`. */
export type ProgressBarLabelProps = HTMLAttributes<HTMLSpanElement>;

/** Props for `ProgressBarValue`. */
export interface ProgressBarValueProps extends HTMLAttributes<HTMLSpanElement> {
  /** Optional override text replacing the formatted value from context. */
  readonly children?: ReactNode;
}

/** Props for `ProgressBarTrack`. */
export type ProgressBarTrackProps = HTMLAttributes<HTMLDivElement>;

/** Props for `ProgressBarIndicator`. */
export type ProgressBarIndicatorProps = HTMLAttributes<HTMLDivElement>;
