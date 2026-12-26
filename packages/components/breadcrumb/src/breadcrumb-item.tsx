'use client';

import type { BreadcrumbItemProps } from './breadcrumb.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { Link } from '@ideasui/link';
import { cn } from '@ideasui/utils';

import { useRequiredBreadcrumbContext } from './breadcrumb-context';

/**
 * Individual breadcrumb entry. Renders `@ideasui/link` for navigable ancestors
 * and non-interactive text with `aria-current="page"` for the active leaf.
 */
export const BreadcrumbItem = forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  (
    {
      href,
      as,
      isCurrent = false,
      isDisabled: itemDisabled = false,
      startContent,
      endContent,
      className,
      children,
      ...rest
    },
    reference,
  ): JSX.Element => {
    const {
      isDisabled: groupDisabled,
      styles,
      classNames,
    } = useRequiredBreadcrumbContext('BreadcrumbItem');
    const disabled = itemDisabled || groupDisabled;

    const content = (
      <>
        {startContent ? (
          <span aria-hidden="true" className="inline-flex shrink-0 items-center">
            {startContent}
          </span>
        ) : null}
        {children}
        {endContent ? (
          <span aria-hidden="true" className="inline-flex shrink-0 items-center">
            {endContent}
          </span>
        ) : null}
      </>
    );

    return (
      <li
        {...rest}
        ref={reference}
        className={cn(styles.item({ isCurrent }), classNames?.item, className)}
        data-current={isCurrent ? 'true' : undefined}
        data-disabled={disabled ? 'true' : undefined}
        data-slot="breadcrumb-item"
      >
        {isCurrent || !href ? (
          <span
            aria-current={isCurrent ? 'page' : undefined}
            className="inline-flex items-center gap-1.5"
          >
            {content}
          </span>
        ) : (
          <Link
            as={as}
            className="inline-flex items-center gap-1.5"
            color="inherit"
            href={href}
            isDisabled={disabled}
            variant="hover-underline"
          >
            {content}
          </Link>
        )}
      </li>
    );
  },
);

BreadcrumbItem.displayName = 'IdeasUI.BreadcrumbItem';
