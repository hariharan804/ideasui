'use client';

import type { ModalFooterProps } from './modal.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredModalContext } from './modal-context';

/** Bottom action bar inside a `Modal`. */
export const ModalFooter = forwardRef<HTMLDivElement, ModalFooterProps>(
  (
    { hasDivider = false, justify = 'end', className, children, ...rest },
    reference,
  ): JSX.Element => {
    const { styles, classNames } = useRequiredModalContext('ModalFooter');

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(
          styles.footer({ hasDivider, footerJustify: justify }),
          classNames?.footer,
          className,
        )}
        data-slot="modal-footer"
      >
        {children}
      </div>
    );
  },
);

ModalFooter.displayName = 'IdeasUI.ModalFooter';
