'use client';

import type { TableRowProps } from './table.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredTableContext } from './table-context';

/** Semantic `<tr>` row inside `TableHeader`, `TableBody`, or `TableFooter`. */
export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ isSelected = false, className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredTableContext('TableRow');

    return (
      <tr
        ref={reference}
        aria-selected={isSelected || undefined}
        className={cn(styles.row({ isSelected }), classNames?.row, className)}
        data-selected={isSelected || undefined}
        data-slot="table-row"
        {...rest}
      >
        {children}
      </tr>
    );
  },
);

TableRow.displayName = 'IdeasUI.TableRow';
