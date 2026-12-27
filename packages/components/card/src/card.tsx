'use client';

import type { CardProps } from './card.types';
import type {
  AnchorHTMLAttributes,
  HTMLAttributes,
  JSX,
  KeyboardEvent,
  MouseEvent,
  Ref,
} from 'react';

import { forwardRef, useCallback, useMemo } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { CardBody } from './card-body';
import { CardContext } from './card-context';
import { CardDescription } from './card-description';
import { CardFooter } from './card-footer';
import { CardHeader } from './card-header';
import { CardMedia } from './card-media';
import { CardTitle } from './card-title';

function resolveRel(rel: string | undefined, target: string | undefined): string | undefined {
  const parts = new Set(rel ? rel.split(/\s+/).filter(Boolean) : []);

  if (target === '_blank') {
    parts.add('noopener');
    parts.add('noreferrer');
  }

  return parts.size > 0 ? [...parts].join(' ') : undefined;
}

function renderCardShorthand(props: CardProps): {
  readonly content: CardProps['children'];
  readonly domProps: Omit<
    CardProps,
    | 'title'
    | 'description'
    | 'header'
    | 'footer'
    | 'hasHeaderDivider'
    | 'hasFooterDivider'
    | 'footerJustify'
    | 'slotProps'
    | 'children'
  >;
} {
  const {
    title,
    description,
    header,
    footer,
    hasHeaderDivider = false,
    hasFooterDivider = false,
    footerJustify = 'start',
    slotProps,
    children,
    ...domProps
  } = props;

  const hasShorthand =
    title !== undefined ||
    description !== undefined ||
    header !== undefined ||
    footer !== undefined;

  if (!hasShorthand) {
    return { content: children, domProps };
  }

  let renderedHeader: JSX.Element | null = null;

  if (header !== undefined) {
    renderedHeader = (
      <CardHeader hasDivider={hasHeaderDivider} {...slotProps?.header}>
        {header}
      </CardHeader>
    );
  } else if (title !== undefined || description !== undefined) {
    renderedHeader = (
      <CardHeader hasDivider={hasHeaderDivider} {...slotProps?.header}>
        {title === undefined ? null : <CardTitle {...slotProps?.title}>{title}</CardTitle>}
        {description === undefined ? null : (
          <CardDescription {...slotProps?.description}>{description}</CardDescription>
        )}
      </CardHeader>
    );
  }

  return {
    domProps,
    content: (
      <>
        {renderedHeader}
        {children ? <CardBody {...slotProps?.body}>{children}</CardBody> : null}
        {footer === undefined ? null : (
          <CardFooter hasDivider={hasFooterDivider} justify={footerJustify} {...slotProps?.footer}>
            {footer}
          </CardFooter>
        )}
      </>
    ),
  };
}

/**
 * Card is a compound, theme-aware surface container supporting static,
 * hoverable, pressable (`role="button"`), and linkable (`<a>`) modes.
 */
export const CardBase = forwardRef<HTMLElement, CardProps>((props, reference): JSX.Element => {
  const { content: cardContent, domProps } = renderCardShorthand(props);
  const {
    variant = 'elevated',
    color = 'default',
    size = 'md',
    radius = 'xl',
    shadow,
    isHoverable = false,
    isPressable = false,
    onPress,
    isLinkable = false,
    href,
    target,
    rel,
    isDisabled = false,
    isBlurred = false,
    className,
    style,
    onClick,
    onKeyDown,
    ...rest
  } = domProps;

  const styles = useMemo(
    () =>
      cardRecipe({
        variant,
        color,
        size,
        radius,
        shadow,
        isHoverable,
        isPressable,
        isDisabled,
        isBlurred,
      }),
    [variant, color, size, radius, shadow, isHoverable, isPressable, isDisabled, isBlurred],
  );

  const contextValue = useMemo(
    () => ({ variant, color, size, isDisabled, isPressable, isHoverable }),
    [variant, color, size, isDisabled, isPressable, isHoverable],
  );

  const rootClassName = cn(styles.base(), 'group/card', className);
  const ariaDisabled = isDisabled ? 'true' : rest['aria-disabled'];

  const handleClick = useCallback(
    (event: MouseEvent<HTMLElement>): void => {
      if (isDisabled) {
        event.preventDefault();
        event.stopPropagation();

        return;
      }

      onClick?.(event);

      if (isPressable) {
        onPress?.();
      }
    },
    [isDisabled, isPressable, onClick, onPress],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>): void => {
      if (!isDisabled && isPressable && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        onPress?.();
      }

      onKeyDown?.(event);
    },
    [isDisabled, isPressable, onKeyDown, onPress],
  );

  if (isLinkable && href) {
    return (
      <CardContext.Provider value={contextValue}>
        <a
          {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
          ref={reference as Ref<HTMLAnchorElement>}
          aria-disabled={ariaDisabled}
          className={rootClassName}
          data-disabled={isDisabled || undefined}
          data-slot="card"
          href={href}
          rel={resolveRel(rel, target)}
          style={style}
          tabIndex={isDisabled ? -1 : rest.tabIndex}
          target={target}
          onClick={handleClick}
        >
          {cardContent}
        </a>
      </CardContext.Provider>
    );
  }

  const pressableTabIndex = isDisabled ? -1 : (rest.tabIndex ?? 0);

  return (
    <CardContext.Provider value={contextValue}>
      <div
        {...(rest as HTMLAttributes<HTMLDivElement>)}
        ref={reference as Ref<HTMLDivElement>}
        aria-disabled={ariaDisabled}
        className={rootClassName}
        data-disabled={isDisabled || undefined}
        data-slot="card"
        role={isPressable ? 'button' : rest.role}
        style={style}
        tabIndex={isPressable ? pressableTabIndex : rest.tabIndex}
        onClick={isPressable || onClick ? handleClick : undefined}
        onKeyDown={isPressable || onKeyDown ? handleKeyDown : undefined}
      >
        {cardContent}
      </div>
    </CardContext.Provider>
  );
});

CardBase.displayName = 'IdeasUI.Card';

export type CardComponent = typeof CardBase & {
  Header: typeof CardHeader;
  Body: typeof CardBody;
  Footer: typeof CardFooter;
  Media: typeof CardMedia;
  Title: typeof CardTitle;
  Description: typeof CardDescription;
};

export const Card = CardBase as CardComponent;

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
Card.Media = CardMedia;
Card.Title = CardTitle;
Card.Description = CardDescription;
