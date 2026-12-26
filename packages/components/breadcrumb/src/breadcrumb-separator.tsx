'use client';

import type { BreadcrumbSeparatorProps } from './breadcrumb.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredBreadcrumbContext } from './breadcrumb-context';

/**
 * Decorative separator rendered between breadcrumb items.
 * Uses `<li role="presentation" aria-hidden="true">` for valid HTML5 `<ol>` semantics.
 */
export const BreadcrumbSeparator = forwardRef<HTMLLIElement, BreadcrumbSeparatorProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { separator, styles, classNames } = useRequiredBreadcrumbContext('BreadcrumbSeparator');

    return (
      <li
        {...rest}
        ref={reference}
        aria-hidden="true"
        className={cn(styles.separator(), classNames?.separator, className)}
        data-slot="breadcrumb-separator"
        role="presentation"
      >
        {children ?? separator}
      </li>
    );
  },
);

BreadcrumbSeparator.displayName = 'IdeasUI.BreadcrumbSeparator';
