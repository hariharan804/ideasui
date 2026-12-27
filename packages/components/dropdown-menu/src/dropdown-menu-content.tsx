'use client';

import type { DropdownMenuContentProps } from './dropdown-menu.types';
import type { JSX } from 'react';

import { forwardRef, useContext, useEffect, useRef } from 'react';
import { Menu as AriaMenu, OverlayTriggerStateContext } from 'react-aria-components';
import { OverlayPositioner } from '@ideasui/overlay';
import { cn } from '@ideasui/utils';

import { useRequiredDropdownMenuContext } from './dropdown-menu-context';

/**
 * Floating menu popover built on `@ideasui/overlay` `OverlayPositioner` and React Aria `Menu`.
 * Defaults `isNonModal={true}` to prevent page scrollbar lock/blink while still closing on outside click.
 */
export const DropdownMenuContent = forwardRef<HTMLDivElement, DropdownMenuContentProps>(
  (
    {
      'aria-label': ariaLabel,
      placement,
      shouldFlip,
      offset,
      selectionMode,
      selectedKeys,
      defaultSelectedKeys,
      onSelectionChange,
      onAction,
      isNonModal,
      isKeyboardDismissDisabled,
      className,
      style,
      children,
    },
    reference,
  ): JSX.Element => {
    const context = useRequiredDropdownMenuContext('DropdownMenuContent');
    const state = useContext(OverlayTriggerStateContext);
    const popoverReference = useRef<HTMLElement>(null);
    const resolvedIsNonModal = isNonModal ?? context.isNonModal;
    const resolvedIsKeyboardDismissDisabled =
      isKeyboardDismissDisabled ?? context.isKeyboardDismissDisabled;
    const resolvedSelectionMode = selectionMode ?? context.selectionMode;
    const resolvedOnAction = onAction ?? context.onAction;

    useEffect(() => {
      if (!resolvedIsNonModal || !state?.isOpen) {
        return;
      }

      const handlePointerDown = (event: PointerEvent): void => {
        const target = event.target as HTMLElement | null;

        if (!target) {
          return;
        }

        if (
          popoverReference.current?.contains(target) ||
          target.closest('[data-slot="dropdown-menu-content"]') ||
          target.closest('[aria-haspopup="menu"][aria-expanded="true"]')
        ) {
          return;
        }

        state.close();
      };

      globalThis.document.addEventListener('pointerdown', handlePointerDown, true);

      return () => {
        globalThis.document.removeEventListener('pointerdown', handlePointerDown, true);
      };
    }, [resolvedIsNonModal, state]);

    return (
      <OverlayPositioner
        ref={popoverReference}
        className={cn(context.styles.popover(), context.classNames?.popover)}
        data-slot="dropdown-menu-content"
        isKeyboardDismissDisabled={resolvedIsKeyboardDismissDisabled}
        isNonModal={resolvedIsNonModal}
        layer="dropdown"
        offset={offset ?? context.offset}
        placement={placement ?? context.placement}
        shouldFlip={shouldFlip ?? context.shouldFlip}
        style={{ zIndex: 90, ...style }}
      >
        <AriaMenu
          ref={reference}
          aria-label={ariaLabel}
          className={cn(context.styles.menu(), context.classNames?.menu, className)}
          defaultSelectedKeys={defaultSelectedKeys ?? context.defaultSelectedKeys}
          selectedKeys={selectedKeys ?? context.selectedKeys}
          selectionMode={resolvedSelectionMode}
          onAction={resolvedOnAction ? (key) => resolvedOnAction(key) : undefined}
          onSelectionChange={onSelectionChange ?? context.onSelectionChange}
        >
          {children}
        </AriaMenu>
      </OverlayPositioner>
    );
  },
);

DropdownMenuContent.displayName = 'IdeasUI.DropdownMenuContent';
