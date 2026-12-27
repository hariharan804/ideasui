'use client';

import type { SelectDescriptionProps } from './select.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredSelectContext } from './select-context';

/** Helper description text linked to `SelectTrigger` via `aria-describedby`. */
export const SelectDescription = forwardRef<HTMLParagraphElement, SelectDescriptionProps>(
  ({ className, children, ...rest }, reference): JSX.Element | null => {
    const { descriptionId, isInvalid, styles, classNames } =
      useRequiredSelectContext('SelectDescription');

    if (isInvalid) {
      return null;
    }

    return (
      <p
        {...rest}
        ref={reference}
        className={cn(styles.description(), classNames?.description, className)}
        data-slot="select-description"
        id={descriptionId}
      >
        {children}
      </p>
    );
  },
);

SelectDescription.displayName = 'IdeasUI.SelectDescription';
