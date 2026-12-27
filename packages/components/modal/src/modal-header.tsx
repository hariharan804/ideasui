'use client';

import type { ModalHeaderProps } from './modal.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredModalContext } from './modal-context';

/** Top header section inside a `Modal`. */
export const ModalHeader = forwardRef<HTMLDivElement, ModalHeaderProps>(
  ({ hasDivider = false, className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredModalContext('ModalHeader');

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(styles.header({ hasDivider }), classNames?.header, className)}
        data-slot="modal-header"
      >
        {children}
      </div>
    );
  },
);

ModalHeader.displayName = 'IdeasUI.ModalHeader';
