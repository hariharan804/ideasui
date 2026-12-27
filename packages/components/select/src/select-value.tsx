'use client';

import type { SelectValueProps } from './select.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { Chip } from '@ideasui/chip';
import { cn } from '@ideasui/utils';

import { useRequiredSelectContext } from './select-context';

/** Displays the selected value, placeholder, or dismissible `Chip` tags in multiple mode. */
export const SelectValue = forwardRef<HTMLSpanElement, SelectValueProps>(
  ({ placeholder, className, children, ...rest }, reference): JSX.Element => {
    const {
      placeholder: contextPlaceholder,
      selectionMode,
      selectedKeys,
      labelMap,
      maxVisibleChips,
      styles,
      classNames,
    } = useRequiredSelectContext('SelectValue');

    const keys = [...selectedKeys];
    const resolvedPlaceholder = placeholder ?? contextPlaceholder;

    if (children) {
      return (
        <span
          {...rest}
          ref={reference}
          className={cn(styles.value(), classNames?.value, className)}
          data-slot="select-value"
        >
          {children}
        </span>
      );
    }

    if (keys.length === 0) {
      return (
        <span
          {...rest}
          ref={reference}
          className={cn(styles.value(), styles.placeholder(), classNames?.value, className)}
          data-placeholder="true"
          data-slot="select-value"
        >
          {resolvedPlaceholder}
        </span>
      );
    }

    if (selectionMode === 'multiple') {
      const visible = maxVisibleChips ? keys.slice(0, maxVisibleChips) : keys;
      const overflow = keys.length - visible.length;

      return (
        <span
          {...rest}
          ref={reference}
          className={cn(styles.value(), classNames?.value, className)}
          data-slot="select-value"
        >
          {visible.map((key) => {
            const text = labelMap.get(key) ?? String(key);

            return (
              <Chip key={key} color="primary" size="sm" variant="soft">
                {text}
              </Chip>
            );
          })}
          {overflow > 0 ? (
            <Chip color="neutral" size="sm" variant="soft">
              +{overflow}
            </Chip>
          ) : null}
        </span>
      );
    }

    const activeKey = keys[0];

    return (
      <span
        {...rest}
        ref={reference}
        className={cn(styles.value(), classNames?.value, className)}
        data-slot="select-value"
      >
        {labelMap.get(activeKey) ?? String(activeKey)}
      </span>
    );
  },
);

SelectValue.displayName = 'IdeasUI.SelectValue';
