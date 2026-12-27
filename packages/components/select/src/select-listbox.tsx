'use client';

import type { SelectListBoxProps } from './select.types';
import type { JSX } from 'react';
import type { Key, Selection } from 'react-aria-components';

import { forwardRef, useCallback } from 'react';
import { ListBox as AriaListBox } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredSelectContext } from './select-context';

/** Scrollable `role="listbox"` container supporting single and multiple selection. */
export const SelectListBox = forwardRef<HTMLDivElement, SelectListBoxProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const {
      triggerId,
      labelId,
      selectionMode,
      selectedKeys,
      disabledKeys,
      onSelectionChange,
      setIsOpen,
      styles,
      classNames,
    } = useRequiredSelectContext('SelectListBox');

    const handleSelectionChange = useCallback(
      (selection: Selection): void => {
        if (selection === 'all') {
          return;
        }

        onSelectionChange(new Set<Key>(selection));

        if (selectionMode === 'single') {
          setIsOpen(false);
          globalThis.document?.getElementById(triggerId)?.focus();
        }
      },
      [onSelectionChange, selectionMode, setIsOpen, triggerId],
    );

    return (
      <AriaListBox
        {...(rest as Record<string, unknown>)}
        ref={reference}
        shouldFocusWrap
        aria-labelledby={labelId}
        // eslint-disable-next-line jsx-a11y/no-autofocus -- WAI-ARIA listbox focuses first/selected option when opened
        autoFocus="first"
        className={cn(styles.listbox(), classNames?.listbox, className)}
        data-slot="select-listbox"
        disabledKeys={disabledKeys}
        selectedKeys={selectedKeys}
        selectionMode={selectionMode}
        onSelectionChange={handleSelectionChange}
      >
        {children}
      </AriaListBox>
    );
  },
);

SelectListBox.displayName = 'IdeasUI.SelectListBox';
