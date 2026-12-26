'use client';

import type { SelectLabelProps } from './select.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { Label as AriaLabel } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredSelectContext } from './select-context';

/** Accessible field label connected to `SelectTrigger`. */
export const SelectLabel = forwardRef<HTMLLabelElement, SelectLabelProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { labelId, triggerId, isRequired, isDisabled, styles, classNames } =
      useRequiredSelectContext('SelectLabel');

    return (
      <AriaLabel
        {...rest}
        ref={reference}
        className={cn(styles.label(), classNames?.label, className)}
        data-disabled={isDisabled || undefined}
        data-slot="select-label"
        htmlFor={triggerId}
        id={labelId}
      >
        {children}
        {isRequired ? (
          <span aria-hidden="true" className="text-danger ml-0.5">
            *
          </span>
        ) : null}
      </AriaLabel>
    );
  },
);

SelectLabel.displayName = 'IdeasUI.SelectLabel';
