'use client';

import type { TableCellProps } from './table.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredTableContext } from './table-context';

/** Semantic `<td>` data cell inside `TableRow`. */
export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ align = 'start', className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredTableContext('TableCell');

    return (
      <td
        ref={reference}
        className={cn(styles.cell({ align }), classNames?.cell, className)}
        data-align={align}
        data-slot="table-cell"
        {...rest}
      >
        {children}
      </td>
    );
  },
);

TableCell.displayName = 'IdeasUI.TableCell';
