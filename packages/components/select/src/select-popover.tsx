'use client';

import type { SelectPopoverProps } from './select.types';
import type { JSX } from 'react';

import { forwardRef, useEffect, useRef } from 'react';
import { OverlayPositioner } from '@ideasui/overlay';
import { cn } from '@ideasui/utils';

import { useRequiredSelectContext } from './select-context';

/**
 * Floating dropdown popover reusing `@ideasui/overlay` `OverlayPositioner`.
 * Automatically flips from bottom to top when bottom viewport space is unavailable.
 * Defaults `isNonModal={true}` to prevent page scrollbar blink while still closing on outside click.
 */
export const SelectPopover = forwardRef<HTMLElement, SelectPopoverProps>(
  (
    { placement, shouldFlip, matchTriggerWidth = true, className, style, children, ...rest },
    reference,
  ): JSX.Element => {
    const context = useRequiredSelectContext('SelectPopover');
    const {
      isOpen,
      setIsOpen,
      triggerId,
      isKeyboardDismissDisabled: contextKeyboardDismissDisabled,
      styles,
      classNames,
    } = context;
    const popoverRef = useRef<HTMLElement | null>(null);
    const resolvedIsNonModal = rest.isNonModal ?? true;
    const resolvedIsKeyboardDismissDisabled =
      rest.isKeyboardDismissDisabled ?? contextKeyboardDismissDisabled;

    useEffect(() => {
      if (!resolvedIsNonModal || !isOpen) {
        return;
      }

      const handlePointerDown = (event: PointerEvent): void => {
        const target = event.target as HTMLElement | null;

        if (!target) {
          return;
        }

        const triggerElement = globalThis.document?.getElementById(triggerId);

        if (
          popoverRef.current?.contains(target) ||
          triggerElement?.contains(target) ||
          target.closest('[data-slot="select-popover"]')
        ) {
          return;
        }

        setIsOpen(false);
      };

      globalThis.document.addEventListener('pointerdown', handlePointerDown, true);

      return () => {
        globalThis.document.removeEventListener('pointerdown', handlePointerDown, true);
      };
    }, [resolvedIsNonModal, isOpen, setIsOpen, triggerId]);

    const setMergedRef = (node: HTMLElement | null): void => {
      popoverRef.current = node;

      if (typeof reference === 'function') {
        reference(node);
      } else if (reference) {
        reference.current = node;
      }
    };

    return (
      <OverlayPositioner
        {...rest}
        ref={setMergedRef}
        className={cn(styles.popover(), classNames?.popover, className)}
        data-slot="select-popover"
        isKeyboardDismissDisabled={resolvedIsKeyboardDismissDisabled}
        isNonModal={resolvedIsNonModal}
        layer="dropdown"
        matchTriggerWidth={matchTriggerWidth}
        placement={placement ?? context.placement}
        shouldFlip={shouldFlip ?? context.shouldFlip}
        style={{ zIndex: 90, ...style }}
      >
        {children}
      </OverlayPositioner>
    );
  },
);

SelectPopover.displayName = 'IdeasUI.SelectPopover';
