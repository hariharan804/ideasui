'use client';

import type { TableFooterProps } from './table.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredTableContext } from './table-context';

/** Semantic `<tfoot>` section inside `Table`. */
export const TableFooter = forwardRef<HTMLTableSectionElement, TableFooterProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredTableContext('TableFooter');

    return (
      <tfoot
        ref={reference}
        className={cn(styles.footer(), classNames?.footer, className)}
        data-slot="table-footer"
        {...rest}
      >
        {children}
      </tfoot>
    );
  },
);

TableFooter.displayName = 'IdeasUI.TableFooter';
