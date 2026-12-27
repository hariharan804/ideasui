'use client';

import type { SelectTriggerProps } from './select.types';
import type { JSX } from 'react';
import type { KeyboardEvent } from 'react';

import { forwardRef, useCallback } from 'react';
import { Button as AriaButton } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredSelectContext } from './select-context';

function ChevronIcon(): JSX.Element {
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
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Interactive button trigger that opens and closes `SelectPopover`. */
export const SelectTrigger = forwardRef<HTMLButtonElement, SelectTriggerProps>(
  (
    { startContent, endContent, className, onKeyDown, children, ...rest },
    reference,
  ): JSX.Element => {
    const {
      triggerId,
      labelId,
      descriptionId,
      errorId,
      isOpen,
      setIsOpen,
      isDisabled,
      isInvalid,
      styles,
      classNames,
    } = useRequiredSelectContext('SelectTrigger');

    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLButtonElement>): void => {
        if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
          event.preventDefault();
          setIsOpen(true);
        }
        onKeyDown?.(event);
      },
      [isOpen, onKeyDown, setIsOpen],
    );

    const describedBy = isInvalid ? errorId : descriptionId;

    return (
      <AriaButton
        {...(rest as Record<string, unknown>)}
        ref={reference}
        aria-describedby={describedBy}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-invalid={isInvalid || undefined}
        aria-labelledby={`${labelId} ${triggerId}`}
        className={cn(styles.trigger(), classNames?.trigger, className)}
        data-disabled={isDisabled || undefined}
        data-invalid={isInvalid || undefined}
        data-open={isOpen || undefined}
        data-slot="select-trigger"
        id={triggerId}
        isDisabled={isDisabled}
        onKeyDown={handleKeyDown}
      >
        {startContent ? (
          <span
            aria-hidden="true"
            className={cn(styles.startContent(), classNames?.startContent)}
            data-slot="select-start-content"
          >
            {startContent}
          </span>
        ) : null}
        {children}
        <span
          className={cn(styles.endContent(), classNames?.endContent)}
          data-slot="select-end-content"
        >
          {endContent}
          <span
            aria-hidden="true"
            className={cn(styles.indicator(), classNames?.indicator)}
            data-slot="select-indicator"
          >
            <ChevronIcon />
          </span>
        </span>
      </AriaButton>
    );
  },
);

SelectTrigger.displayName = 'IdeasUI.SelectTrigger';
