'use client';

import type { ModalDescriptionProps } from './modal.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredModalContext } from './modal-context';

/** Accessible modal description linked via `aria-describedby`. */
export const ModalDescription = forwardRef<HTMLParagraphElement, ModalDescriptionProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { descriptionId, styles, classNames } = useRequiredModalContext('ModalDescription');

    return (
      <p
        {...rest}
        ref={reference}
        className={cn(styles.description(), classNames?.description, className)}
        data-slot="modal-description"
        id={descriptionId}
      >
        {children}
      </p>
    );
  },
);

ModalDescription.displayName = 'IdeasUI.ModalDescription';
