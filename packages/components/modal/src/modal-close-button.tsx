'use client';

import type { ModalCloseButtonProps } from './modal.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredModalContext } from './modal-context';

function CloseIcon(): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

/** Accessible close button positioned at the top-right corner of a `Modal`. */
export const ModalCloseButton = forwardRef<HTMLButtonElement, ModalCloseButtonProps>(
  (
    { 'aria-label': ariaLabel = 'Close', className, onClick, children, ...rest },
    reference,
  ): JSX.Element => {
    const { close, styles, classNames } = useRequiredModalContext('ModalCloseButton');

    return (
      <button
        {...rest}
        ref={reference}
        aria-label={ariaLabel}
        className={cn(styles.closeButton(), classNames?.closeButton, className)}
        data-slot="modal-close-button"
        type="button"
        onClick={(event) => {
          onClick?.(event);
          close();
        }}
      >
        {children ?? <CloseIcon />}
      </button>
    );
  },
);

ModalCloseButton.displayName = 'IdeasUI.ModalCloseButton';
