'use client';

import type { PopoverContentProps } from './popover.types';
import type { JSX } from 'react';

import { forwardRef, useContext, useEffect, useMemo, useRef } from 'react';
import { Dialog as AriaDialog, OverlayTriggerStateContext } from 'react-aria-components';
import { OverlayPositioner } from '@ideasui/overlay';
import { popover as popoverRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { useRequiredPopoverContext } from './popover-context';

/**
 * Floating popover dialog built on `@ideasui/overlay` `OverlayPositioner` and React Aria `Dialog`.
 * Defaults `isNonModal={true}` to prevent page scrollbar blink while still dismissing on outside click.
 */
export const PopoverContent = forwardRef<HTMLElement, PopoverContentProps>(
  (
    {
      'aria-label': ariaLabel,
      placement,
      shouldFlip,
      offset,
      crossOffset,
      size,
      isDismissable,
      isKeyboardDismissDisabled,
      isNonModal,
      className,
      style,
      children,
    },
    reference,
  ): JSX.Element => {
    const context = useRequiredPopoverContext('PopoverContent');
    const state = useContext(OverlayTriggerStateContext);
    const popoverRef = useRef<HTMLElement>(null);

    const resolvedSize = size ?? context.size;
    const resolvedIsNonModal = isNonModal ?? context.isNonModal;
    const resolvedIsDismissable = isDismissable ?? context.isDismissable;
    const resolvedIsKeyboardDismissDisabled =
      isKeyboardDismissDisabled ?? context.isKeyboardDismissDisabled;

    const styles = useMemo(
      () =>
        resolvedSize === context.size ? context.styles : popoverRecipe({ size: resolvedSize }),
      [resolvedSize, context.size, context.styles],
    );

    useEffect(() => {
      if (!resolvedIsNonModal || !resolvedIsDismissable || !state?.isOpen) {
        return;
      }

      const handlePointerDown = (event: PointerEvent): void => {
        const target = event.target as HTMLElement | null;

        if (!target) {
          return;
        }

        if (
          popoverRef.current?.contains(target) ||
          target.closest(
            '[data-slot="popover-content"], [data-slot="select-popover"], [data-slot="dropdown-menu-content"], [data-slot="overlay-positioner"]',
          ) ||
          target.closest('[aria-haspopup="dialog"][aria-expanded="true"]')
        ) {
          return;
        }

        state.close();
      };

      globalThis.document.addEventListener('pointerdown', handlePointerDown, true);

      return () => {
        globalThis.document.removeEventListener('pointerdown', handlePointerDown, true);
      };
    }, [resolvedIsNonModal, resolvedIsDismissable, state]);

    useEffect(() => {
      if (resolvedIsKeyboardDismissDisabled || !state?.isOpen) {
        return;
      }

      const handleKeyDown = (event: KeyboardEvent): void => {
        if (event.key === 'Escape') {
          state.close();
        }
      };

      globalThis.document.addEventListener('keydown', handleKeyDown, true);

      return () => {
        globalThis.document.removeEventListener('keydown', handleKeyDown, true);
      };
    }, [resolvedIsKeyboardDismissDisabled, state]);

    return (
      <OverlayPositioner
        ref={popoverRef}
        className={cn(styles.content(), context.classNames?.content, className)}
        crossOffset={crossOffset ?? context.crossOffset}
        data-slot="popover-content"
        isKeyboardDismissDisabled={resolvedIsKeyboardDismissDisabled}
        isNonModal={resolvedIsNonModal}
        layer="popover"
        offset={offset ?? context.offset}
        padding="none"
        placement={placement ?? context.placement}
        shouldCloseOnInteractOutside={resolvedIsDismissable ? undefined : () => false}
        shouldFlip={shouldFlip ?? context.shouldFlip}
        style={{ zIndex: 85, ...style }}
      >
        <AriaDialog
          ref={reference as never}
          aria-describedby={context.descriptionId}
          aria-label={ariaLabel}
          className={cn(styles.dialog(), context.classNames?.dialog)}
        >
          {children}
        </AriaDialog>
      </OverlayPositioner>
    );
  },
);

PopoverContent.displayName = 'IdeasUI.PopoverContent';
