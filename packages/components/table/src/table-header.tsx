'use client';

import type { TableHeaderProps } from './table.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredTableContext } from './table-context';

/** Semantic `<thead>` section inside `Table`. */
export const TableHeader = forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredTableContext('TableHeader');

    return (
      <thead
        ref={reference}
        className={cn(styles.header(), classNames?.header, className)}
        data-slot="table-header"
        {...rest}
      >
        {children}
      </thead>
    );
  },
);

TableHeader.displayName = 'IdeasUI.TableHeader';
