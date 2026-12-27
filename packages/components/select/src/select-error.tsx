'use client';

import type { SelectErrorProps } from './select.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredSelectContext } from './select-context';

/** Validation error message displayed when `isInvalid` is `true`. */
export const SelectError = forwardRef<HTMLParagraphElement, SelectErrorProps>(
  ({ className, children, ...rest }, reference): JSX.Element | null => {
    const { errorId, isInvalid, styles, classNames } = useRequiredSelectContext('SelectError');

    if (!isInvalid) {
      return null;
    }

    return (
      <p
        {...rest}
        ref={reference}
        className={cn(styles.errorMessage(), classNames?.errorMessage, className)}
        data-slot="select-error"
        id={errorId}
        role="alert"
      >
        {children}
      </p>
    );
  },
);

SelectError.displayName = 'IdeasUI.SelectError';
