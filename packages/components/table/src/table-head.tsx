'use client';

import type { TableHeadProps } from './table.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredTableContext } from './table-context';

/** Semantic `<th>` column or row header cell. Defaults to `scope="col"`. */
export const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ align = 'start', scope = 'col', className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredTableContext('TableHead');

    return (
      <th
        ref={reference}
        className={cn(styles.head({ align }), classNames?.head, className)}
        data-align={align}
        data-slot="table-head"
        scope={scope}
        {...rest}
      >
        {children}
      </th>
    );
  },
);

TableHead.displayName = 'IdeasUI.TableHead';
