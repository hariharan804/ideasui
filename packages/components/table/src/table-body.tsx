'use client';

import type { TableBodyProps } from './table.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredTableContext } from './table-context';

/** Semantic `<tbody>` section inside `Table`. */
export const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredTableContext('TableBody');

    return (
      <tbody
        ref={reference}
        className={cn(styles.body(), classNames?.body, className)}
        data-slot="table-body"
        {...rest}
      >
        {children}
      </tbody>
    );
  },
);

TableBody.displayName = 'IdeasUI.TableBody';
