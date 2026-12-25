'use client';

import type { LinkProps, LinkRenderProps } from './link.types';
import type { HTMLAttributes, JSX, MouseEvent } from 'react';

import { forwardRef, useCallback, useMemo } from 'react';
import { link as linkRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

/**
 * Merges consumer `rel` tokens with required security tokens for external links.
 */
function resolveRel(rel: string | undefined, isExternal: boolean): string | undefined {
  const parts = new Set(rel ? rel.split(/\s+/).filter(Boolean) : []);

  if (isExternal) {
    parts.add('noopener');
    parts.add('noreferrer');
  }

  return parts.size > 0 ? [...parts].join(' ') : undefined;
}

interface ExternalIconProps {
  readonly className: string;
  readonly slotProps?: HTMLAttributes<HTMLSpanElement>;
}

function ExternalIcon({ className, slotProps }: ExternalIconProps): JSX.Element {
  return (
    <span
      {...slotProps}
      aria-hidden="true"
      className={cn(className, slotProps?.className)}
      data-slot="link-external-icon"
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="0.75em"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 12 12"
        width="0.75em"
      >
        <path d="M1 11 10 2M4 2h6v6" />
      </svg>
    </span>
  );
}

interface LinkContentOptions {
  readonly children: LinkProps['children'];
  readonly isExternal: boolean;
  readonly showExternalIcon: boolean;
  readonly iconClassName: string;
  readonly externalIconSlotProps?: HTMLAttributes<HTMLSpanElement>;
}

function renderLinkContent({
  children,
  isExternal,
  showExternalIcon,
  iconClassName,
  externalIconSlotProps,
}: LinkContentOptions): JSX.Element {
  return (
    <>
      {children}
      {isExternal && showExternalIcon ? (
        <ExternalIcon className={iconClassName} slotProps={externalIconSlotProps} />
      ) : null}
      {isExternal ? <span className="sr-only"> (opens in new tab)</span> : null}
    </>
  );
}

/**
 * Link is a fully accessible, SEO-ready, theme-aware anchor component.
 * Renders a native `<a>` by default and supports an `as` render prop for framework router integration.
 *
 * @example
 * ```tsx
 * <Link href="https://example.com" isExternal showExternalIcon>
 *   Visit Example
 * </Link>
 * ```
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>((props, reference): JSX.Element => {
  const {
    href,
    as: renderAs,
    variant = 'hover-underline',
    color = 'primary',
    size,
    isExternal = false,
    showExternalIcon = false,
    isDisabled = false,
    isBold = false,
    isBlock = false,
    className,
    classNames,
    slotProps,
    style,
    children,
    rel,
    target,
    download,
    hrefLang,
    referrerPolicy,
    onClick,
    tabIndex,
    ...rest
  } = props;

  const styles = useMemo(
    () => linkRecipe({ variant, color, size, isDisabled, isBold, isBlock }),
    [variant, color, size, isDisabled, isBold, isBlock],
  );

  const resolvedRel = useMemo(() => resolveRel(rel, isExternal), [rel, isExternal]);

  const handleClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>): void => {
      if (isDisabled) {
        event.preventDefault();
        event.stopPropagation();

        return;
      }
      onClick?.(event);
    },
    [isDisabled, onClick],
  );

  const baseSlot = slotProps?.base;
  const content = renderLinkContent({
    children,
    isExternal,
    showExternalIcon,
    iconClassName: cn(styles.externalIcon(), classNames?.externalIcon),
    externalIconSlotProps: slotProps?.externalIcon,
  });

  const sharedProps: LinkRenderProps = {
    ...baseSlot,
    ...rest,
    href,
    className: cn(styles.base(), classNames?.base, baseSlot?.className, className),
    'data-slot': 'link',
    'data-disabled': isDisabled || undefined,
    'data-external': isExternal || undefined,
    'aria-disabled': isDisabled ? 'true' : rest['aria-disabled'],
    tabIndex: isDisabled ? -1 : tabIndex,
    target: isExternal ? '_blank' : target,
    rel: resolvedRel,
    download,
    hrefLang,
    referrerPolicy,
    style: baseSlot?.style || style ? { ...baseSlot?.style, ...style } : undefined,
    onClick: handleClick,
    children: content,
  };

  if (renderAs) {
    return renderAs(sharedProps);
  }

  return (
    <a {...sharedProps} ref={reference}>
      {content}
    </a>
  );
});

Link.displayName = 'IdeasUI.Link';
