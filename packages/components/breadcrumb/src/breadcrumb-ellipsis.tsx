'use client';

import type { BreadcrumbEllipsisProps } from './breadcrumb.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredBreadcrumbContext } from './breadcrumb-context';

/** Collapsed overflow indicator rendered when middle breadcrumb items are truncated. */
export const BreadcrumbEllipsis = forwardRef<HTMLLIElement, BreadcrumbEllipsisProps>(
  ({ 'aria-label': ariaLabel = 'More', className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredBreadcrumbContext('BreadcrumbEllipsis');

    return (
      <li
        {...rest}
        ref={reference}
        className={cn(styles.ellipsis(), classNames?.ellipsis, className)}
        data-slot="breadcrumb-ellipsis"
      >
        <span aria-hidden="true">{children ?? '…'}</span>
        <span className="sr-only">{ariaLabel}</span>
      </li>
    );
  },
);

BreadcrumbEllipsis.displayName = 'IdeasUI.BreadcrumbEllipsis';
