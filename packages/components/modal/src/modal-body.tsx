'use client';

import type { ModalBodyProps } from './modal.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredModalContext } from './modal-context';

/** Scrollable body content region inside a `Modal`. */
export const ModalBody = forwardRef<HTMLDivElement, ModalBodyProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredModalContext('ModalBody');

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(styles.body(), classNames?.body, className)}
        data-slot="modal-body"
      >
        {children}
      </div>
    );
  },
);

ModalBody.displayName = 'IdeasUI.ModalBody';
