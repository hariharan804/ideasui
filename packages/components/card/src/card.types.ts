import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

/** Visual style variants for Card. */
export type CardVariant = 'elevated' | 'outlined' | 'filled' | 'ghost';

/** Semantic color tint schemes for Card. */
export type CardColor = 'default' | 'primary' | 'neutral' | 'success' | 'warning' | 'danger';

/** Size scale controlling Card slot padding and typography. */
export type CardSize = 'sm' | 'md' | 'lg';

/** Border radius override tokens for Card. */
export type CardRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/** Shadow elevation override tokens for Card. */
export type CardShadow = 'none' | 'sm' | 'md' | 'lg' | 'xl';

/** Aspect ratio values for CardMedia containers. */
export type CardAspectRatio = '1/1' | '4/3' | '16/9' | '21/9' | '3/4' | '9/16' | (string & {});

/** CSS `object-fit` options for CardMedia images. */
export type CardObjectFit = 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';

/** Position metadata attribute for CardMedia. */
export type CardMediaPosition = 'top' | 'bottom';

/** Horizontal alignment options for CardFooter content. */
export type CardFooterJustify = 'start' | 'center' | 'end' | 'between';

/** Props passed to `CardMedia`'s `renderMedia` render prop. */
export interface CardMediaRenderProps {
  readonly className?: string;
  readonly alt?: string;
  readonly style?: CSSProperties;
}

/** Slot class name overrides for Card shorthand and root slots. */
export interface CardClassNames {
  readonly base?: string;
  readonly header?: string;
  readonly title?: string;
  readonly description?: string;
  readonly body?: string;
  readonly footer?: string;
}

/** Additional props forwarded to internal Card shorthand slots. */
export interface CardSlotProps {
  readonly header?: CardHeaderProps;
  readonly title?: CardTitleProps;
  readonly description?: CardDescriptionProps;
  readonly body?: CardBodyProps;
  readonly footer?: CardFooterProps;
}

/** Props for the root Card component. */
export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Shorthand card title rendered inside `CardHeader` / `CardTitle`. */
  readonly title?: ReactNode;
  /** Shorthand card description rendered inside `CardHeader` / `CardDescription`. */
  readonly description?: ReactNode;
  /** Shorthand custom header content (overrides `title` / `description` header). */
  readonly header?: ReactNode;
  /** Shorthand footer content rendered inside `CardFooter`. */
  readonly footer?: ReactNode;
  /** Adds a bottom divider to the shorthand header. @default false */
  readonly hasHeaderDivider?: boolean;
  /** Adds a top divider to the shorthand footer. @default false */
  readonly hasFooterDivider?: boolean;
  /** Horizontal alignment for the shorthand footer. @default 'start' */
  readonly footerJustify?: CardFooterJustify;
  /** Visual style variant. @default 'elevated' */
  readonly variant?: CardVariant;
  /** Semantic color tint scheme. @default 'default' */
  readonly color?: CardColor;
  /** Size scale controlling padding and typography. @default 'md' */
  readonly size?: CardSize;
  /** Border radius override. @default 'xl' */
  readonly radius?: CardRadius;
  /** Box shadow elevation override. */
  readonly shadow?: CardShadow;
  /** Adds smooth hover lift and shadow upgrade. @default false */
  readonly isHoverable?: boolean;
  /** Renders the card as a keyboard-accessible button (`role="button"`). @default false */
  readonly isPressable?: boolean;
  /** Callback fired when a pressable card is clicked or activated with Enter/Space. */
  readonly onPress?: () => void;
  /** Wraps the card in a native `<a>` for full-card SEO-correct navigation. @default false */
  readonly isLinkable?: boolean;
  /** Destination URL when `isLinkable` is `true`. */
  readonly href?: string;
  /** Link target when `isLinkable` is `true`. */
  readonly target?: string;
  /** Link `rel` tokens — merged with `noopener noreferrer` when `target="_blank"`. */
  readonly rel?: string;
  /** Disables the card across all rendering modes. @default false */
  readonly isDisabled?: boolean;
  /** Applies frosted glass `backdrop-filter: blur(12px)` surface effect. @default false */
  readonly isBlurred?: boolean;
  /** Slot class name overrides (`base`, `header`, `title`, `description`, `body`, `footer`). */
  readonly classNames?: CardClassNames;
  /** Additional props forwarded to internal shorthand slots (`header`, `title`, `description`, `body`, `footer`). */
  readonly slotProps?: CardSlotProps;
  /** Custom class names merged onto the root element. */
  readonly className?: string;
  /** Inline style overrides for the root element. */
  readonly style?: CSSProperties;
  /** Card slot content. */
  readonly children?: ReactNode;
}

/** Props for CardHeader. */
export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Renders a bottom divider line. @default false */
  readonly hasDivider?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for CardBody. */
export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for CardFooter. */
export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  /** Renders a top divider line. @default false */
  readonly hasDivider?: boolean;
  /** Horizontal alignment of footer content. @default 'start' */
  readonly justify?: CardFooterJustify;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for CardMedia. */
export interface CardMediaProps extends HTMLAttributes<HTMLElement> {
  /** Native image source URL. */
  readonly src?: string;
  /** Accessible alt text (required; pass `""` for decorative images). */
  readonly alt: string;
  /** Aspect ratio of the media container. @default '16/9' */
  readonly aspectRatio?: CardAspectRatio;
  /** CSS `object-fit` mode for the image. @default 'cover' */
  readonly objectFit?: CardObjectFit;
  /** Logical position marker (`data-position`). @default 'top' */
  readonly position?: CardMediaPosition;
  /** Scales the image on parent card hover (requires `isHoverable` on Card). @default false */
  readonly isZoomed?: boolean;
  /** Render prop for custom image components (e.g. Next.js `<Image>`). */
  readonly renderMedia?: (props: CardMediaRenderProps) => ReactNode;
  readonly className?: string;
  readonly style?: CSSProperties;
}

/** Props for CardTitle. */
export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Semantic heading element. @default 'h3' */
  readonly as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for CardDescription. */
export interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Clamps visible text to N lines with ellipsis. */
  readonly lineClamp?: 1 | 2 | 3 | 4 | 5 | 6;
  readonly className?: string;
  readonly children?: ReactNode;
}
