import type {
  AnchorHTMLAttributes,
  CSSProperties,
  FocusEventHandler,
  HTMLAttributes,
  MouseEventHandler,
  ReactElement,
  ReactNode,
} from 'react';

/** Visual underline style variants for Link. */
export type LinkVariant = 'default' | 'underline' | 'hover-underline' | 'ghost';

/** Semantic color schemes for Link text. */
export type LinkColor = 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'inherit';

/** Font size scale tokens for Link. */
export type LinkSize = 'sm' | 'md' | 'lg';

/** Slot class name overrides for Link. */
export interface LinkClassNames {
  /** Custom class names applied to the root anchor element. */
  readonly base?: string;
  /** Custom class names applied to the external icon wrapper. */
  readonly externalIcon?: string;
}

/** Slot prop overrides for Link. */
export interface LinkSlotProps {
  /** Custom HTML attributes applied to the root anchor element. */
  readonly base?: AnchorHTMLAttributes<HTMLAnchorElement>;
  /** Custom HTML attributes applied to the external icon wrapper. */
  readonly externalIcon?: HTMLAttributes<HTMLSpanElement>;
}

/**
 * Props passed to the `as` render prop.
 * Consumers must spread these onto the underlying `<a>` element.
 */
export interface LinkRenderProps {
  readonly href: string;
  readonly className?: string;
  readonly children?: ReactNode;
  readonly target?: string;
  readonly rel?: string;
  readonly 'aria-disabled'?: 'true' | 'false' | boolean;
  readonly 'aria-label'?: string;
  readonly 'aria-describedby'?: string;
  readonly 'data-slot'?: string;
  readonly 'data-disabled'?: boolean;
  readonly 'data-external'?: boolean;
  readonly tabIndex?: number;
  readonly onClick?: MouseEventHandler<HTMLAnchorElement>;
  readonly onFocus?: FocusEventHandler<HTMLAnchorElement>;
  readonly onBlur?: FocusEventHandler<HTMLAnchorElement>;
  readonly download?: string | boolean;
  readonly hrefLang?: string;
  readonly referrerPolicy?: AnchorHTMLAttributes<HTMLAnchorElement>['referrerPolicy'];
  readonly style?: CSSProperties;
  readonly [key: string]: unknown;
}

/**
 * Props for the accessible, SEO-ready IdeasUI Link component.
 */
export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'color'> {
  /**
   * Destination URL. Required for valid, crawlable `<a>` semantics.
   */
  readonly href: string;

  /**
   * Render prop for framework router integration (Next.js, React Router, Remix, TanStack Router).
   * Receives `LinkRenderProps` and must return a React element that renders an `<a>`.
   */
  readonly as?: (props: LinkRenderProps) => ReactElement;

  /**
   * Visual style of the link underline.
   * @default 'hover-underline'
   */
  readonly variant?: LinkVariant;

  /**
   * Color scheme of the link text. Use `'inherit'` to match surrounding text.
   * @default 'primary'
   */
  readonly color?: LinkColor;

  /**
   * Font size token. When omitted, inherits from parent typography.
   */
  readonly size?: LinkSize;

  /**
   * Opens the link in a new tab (`target="_blank"`) and merges `noopener noreferrer` into `rel`.
   * Always appends a screen-reader-only "(opens in new tab)" hint.
   * @default false
   */
  readonly isExternal?: boolean;

  /**
   * When `true` and `isExternal` is `true`, displays an `aria-hidden` external link icon.
   * @default false
   */
  readonly showExternalIcon?: boolean;

  /**
   * Disables the link using `aria-disabled="true"`, `tabIndex={-1}`, click guard,
   * and CSS pointer-event suppression (never the invalid HTML `disabled` attribute).
   * @default false
   */
  readonly isDisabled?: boolean;

  /**
   * Applies semibold font weight (`font-weight: 600`).
   * @default false
   */
  readonly isBold?: boolean;

  /**
   * Renders the link as a full-width flex block element.
   * @default false
   */
  readonly isBlock?: boolean;

  /** Custom CSS class names merged onto the root element. */
  readonly className?: string;
  /** Slot class name overrides. */
  readonly classNames?: LinkClassNames;
  /** Slot prop overrides. */
  readonly slotProps?: LinkSlotProps;
  /** Inline style overrides applied to the root element. */
  readonly style?: CSSProperties;
  /** Link content — text, icon, or ReactNode. */
  readonly children?: ReactNode;
}
