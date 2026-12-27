'use client';

import type { ModalTitleProps } from './modal.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { Heading } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredModalContext } from './modal-context';

/** Semantic dialog heading auto-linked to `aria-labelledby` via React Aria. */
export const ModalTitle = forwardRef<HTMLHeadingElement, ModalTitleProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredModalContext('ModalTitle');

    return (
      <Heading
        {...(rest as Record<string, unknown>)}
        ref={reference}
        className={cn(styles.title(), classNames?.title, className)}
        data-slot="modal-title"
        slot="title"
      >
        {children}
      </Heading>
    );
  },
);

ModalTitle.displayName = 'IdeasUI.ModalTitle';
