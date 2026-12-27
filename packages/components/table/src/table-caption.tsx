'use client';

import type { TableCaptionProps } from './table.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredTableContext } from './table-context';

/** Accessible `<caption>` element describing the contents of a `Table`. */
export const TableCaption = forwardRef<HTMLTableCaptionElement, TableCaptionProps>(
  ({ side, className, children, ...rest }, reference): JSX.Element => {
    const { captionSide, styles, classNames } = useRequiredTableContext('TableCaption');
    const resolvedSide = side ?? captionSide;

    return (
      <caption
        ref={reference}
        className={cn(
          styles.caption({ captionSide: resolvedSide }),
          classNames?.caption,
          className,
        )}
        data-side={resolvedSide}
        data-slot="table-caption"
        {...rest}
      >
        {children}
      </caption>
    );
  },
);

TableCaption.displayName = 'IdeasUI.TableCaption';
