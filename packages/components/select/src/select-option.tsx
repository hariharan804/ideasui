'use client';

import type { SelectOptionProps } from './select.types';
import type { JSX } from 'react';

import { forwardRef, useEffect } from 'react';
import { ListBoxItem as AriaListBoxItem } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredSelectContext } from './select-context';

function CheckIcon(): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className="text-primary size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/** Individual option row inside `SelectListBox`. */
export const SelectOption = forwardRef<HTMLDivElement, SelectOptionProps>(
  (
    { id, textValue, description, startContent, endContent, isDisabled, className, children },
    reference,
  ): JSX.Element => {
    const { registerLabel, styles, classNames } = useRequiredSelectContext('SelectOption');
    const resolvedTextValue = textValue ?? (typeof children === 'string' ? children : String(id));

    useEffect(() => {
      registerLabel(id, children);
    }, [id, children, registerLabel]);

    return (
      <AriaListBoxItem
        ref={reference}
        className={cn(styles.option(), classNames?.option, className)}
        data-slot="select-option"
        id={id}
        isDisabled={isDisabled}
        textValue={resolvedTextValue}
      >
        {({ isSelected }) => (
          <>
            <span className="flex min-w-0 flex-1 items-center gap-2">
              {startContent ? (
                <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                  {startContent}
                </span>
              ) : null}
              <span className="flex min-w-0 flex-col">
                <span className="truncate">{children}</span>
                {description ? (
                  <span className="text-content-muted truncate text-xs font-normal">
                    {description}
                  </span>
                ) : null}
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5">
              {endContent}
              {isSelected ? <CheckIcon /> : null}
            </span>
          </>
        )}
      </AriaListBoxItem>
    );
  },
);

SelectOption.displayName = 'IdeasUI.SelectOption';
