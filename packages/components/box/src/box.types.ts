import type {
  CSSProperties,
  ComponentPropsWithRef,
  ElementType,
  HTMLAttributes,
  ReactNode,
} from 'react';

/** Spacing scale values supported by Box padding, margin, and gap props. */
export type BoxSpacing =
  | '0'
  | 'px'
  | '0.5'
  | '1'
  | '1.5'
  | '2'
  | '2.5'
  | '3'
  | '3.5'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | '11'
  | '12'
  | '14'
  | '16'
  | '20'
  | '24'
  | '28'
  | '32'
  | '36'
  | '40'
  | '44'
  | '48'
  | '52'
  | '56'
  | '60'
  | '64'
  | '72'
  | '80'
  | '96'
  | 'auto';

/** Sizing scale values supported by Box width and height props. */
export type BoxSizing =
  | BoxSpacing
  | 'full'
  | 'screen'
  | 'svh'
  | 'lvh'
  | 'dvh'
  | 'min'
  | 'max'
  | 'fit'
  | 'prose'
  | '1/2'
  | '1/3'
  | '2/3'
  | '1/4'
  | '3/4';

/** Semantic surface token keys for Box backgrounds. */
export type BoxSurface = 'default' | 'muted' | 'subtle' | 'raised' | 'overlay';

/** Border radius scale keys for Box. */
export type BoxRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

/** Elevation shadow scale keys for Box. */
export type BoxShadow = 'none' | 'sm' | 'md' | 'lg' | 'xl';

/** CSS display modes for Box. */
export type BoxDisplay =
  'block' | 'inline' | 'inline-block' | 'flex' | 'inline-flex' | 'grid' | 'inline-grid' | 'none';

/** CSS position modes for Box. */
export type BoxPosition = 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';

/** CSS overflow modes for Box. */
export type BoxOverflow = 'auto' | 'hidden' | 'visible' | 'scroll' | 'clip';

/** Flex direction values for Box. */
export type BoxDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse';

/** Cross-axis alignment values for flex/grid Box containers. */
export type BoxAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

/** Main-axis distribution values for flex/grid Box containers. */
export type BoxJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

/** Flex wrapping modes for Box. */
export type BoxWrap = 'wrap' | 'nowrap' | 'wrap-reverse';

/** Semantic border color tokens for Box. */
export type BoxBorderColor = 'default' | 'primary' | 'neutral' | 'success' | 'warning' | 'danger';

/** Border line style options for Box. */
export type BoxBorderStyle = 'solid' | 'dashed' | 'dotted';

/** Slot class name overrides for Box. */
export interface BoxClassNames {
  /** Custom class names applied to the root Box element. */
  readonly base?: string;
}

/** Slot prop overrides for Box. */
export interface BoxSlotProps {
  /** Custom HTML attributes applied to the root Box element. */
  readonly base?: HTMLAttributes<HTMLElement>;
}

/** Own props accepted by the Box layout primitive. */
export interface BoxOwnProps<T extends ElementType = 'div'> {
  /**
   * The HTML element or React component to render as.
   * @default 'div'
   */
  readonly as?: T;

  /** Padding — all sides. */
  readonly p?: BoxSpacing;
  /** Padding — horizontal (inline start + end). */
  readonly px?: BoxSpacing;
  /** Padding — vertical (block start + end). */
  readonly py?: BoxSpacing;
  /** Padding top. */
  readonly pt?: BoxSpacing;
  /** Padding right. */
  readonly pr?: BoxSpacing;
  /** Padding bottom. */
  readonly pb?: BoxSpacing;
  /** Padding left. */
  readonly pl?: BoxSpacing;

  /** Margin — all sides. */
  readonly m?: BoxSpacing;
  /** Margin — horizontal (inline start + end). */
  readonly mx?: BoxSpacing;
  /** Margin — vertical (block start + end). */
  readonly my?: BoxSpacing;
  /** Margin top. */
  readonly mt?: BoxSpacing;
  /** Margin right. */
  readonly mr?: BoxSpacing;
  /** Margin bottom. */
  readonly mb?: BoxSpacing;
  /** Margin left. */
  readonly ml?: BoxSpacing;

  /** Gap between flex or grid children. */
  readonly gap?: BoxSpacing;
  /** Column gap between flex or grid children. */
  readonly gapX?: BoxSpacing;
  /** Row gap between flex or grid children. */
  readonly gapY?: BoxSpacing;

  /** Width. */
  readonly w?: BoxSizing;
  /** Height. */
  readonly h?: BoxSizing;
  /** Minimum width. */
  readonly minW?: BoxSizing;
  /** Minimum height. */
  readonly minH?: BoxSizing;
  /** Maximum width. */
  readonly maxW?: BoxSizing;
  /** Maximum height. */
  readonly maxH?: BoxSizing;

  /** Background surface token. */
  readonly surface?: BoxSurface;

  /**
   * Renders a 1px border using the semantic `borderColor` token.
   * @default false
   */
  readonly border?: boolean;
  /**
   * Border color token. Only applies when `border` is `true`.
   * @default 'default'
   */
  readonly borderColor?: BoxBorderColor;
  /**
   * Border style. Only applies when `border` is `true`.
   * @default 'solid'
   */
  readonly borderStyle?: BoxBorderStyle;

  /** Border radius scale token. */
  readonly radius?: BoxRadius;
  /** Box shadow elevation token. */
  readonly shadow?: BoxShadow;

  /** CSS display mode. */
  readonly display?: BoxDisplay;
  /** Flex direction (applies when `display` is flex/inline-flex). */
  readonly direction?: BoxDirection;
  /** Cross-axis alignment (applies when `display` is flex/grid). */
  readonly align?: BoxAlign;
  /** Main-axis distribution (applies when `display` is flex/grid). */
  readonly justify?: BoxJustify;
  /** Flex wrap behavior (applies when `display` is flex/inline-flex). */
  readonly wrap?: BoxWrap;
  /** Grid template columns (number 1–12 or custom CSS track list). */
  readonly cols?: number | string;
  /** Grid template rows (number 1–6 or custom CSS track list). */
  readonly rows?: number | string;

  /** Overflow on both axes. */
  readonly overflow?: BoxOverflow;
  /** Horizontal overflow. */
  readonly overflowX?: BoxOverflow;
  /** Vertical overflow. */
  readonly overflowY?: BoxOverflow;

  /** CSS position value. */
  readonly position?: BoxPosition;

  /**
   * Disables the box region. Sets `aria-disabled="true"`, `data-disabled`,
   * reduced opacity, and disables pointer events.
   * @default false
   */
  readonly isDisabled?: boolean;

  /**
   * Visually hides the element while keeping it accessible to screen readers.
   * @default false
   */
  readonly srOnly?: boolean;

  /** Custom class name merged onto the root element. */
  readonly className?: string;
  /** Slot class name overrides. */
  readonly classNames?: BoxClassNames;
  /** Slot prop overrides. */
  readonly slotProps?: BoxSlotProps;
  /** Inline style overrides forwarded to the rendered element. */
  readonly style?: CSSProperties;
  /** Content rendered inside the Box. */
  readonly children?: ReactNode;
}

/**
 * Polymorphic Box props. Defaults to `'div'` when `as` is omitted.
 */
export type BoxProps<T extends ElementType = 'div'> = BoxOwnProps<T> &
  Omit<ComponentPropsWithRef<T>, keyof BoxOwnProps<T> | 'color'>;
