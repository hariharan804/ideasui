'use client';

import type { ModalProps } from './modal.types';
import type { JSX } from 'react';

import { forwardRef, useCallback, useId, useMemo, useState } from 'react';
import {
  Dialog as AriaDialog,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
} from 'react-aria-components';
import { modal as modalRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { ModalBody } from './modal-body';
import { ModalCloseButton } from './modal-close-button';
import { ModalContext } from './modal-context';
import { ModalDescription } from './modal-description';
import { ModalFooter } from './modal-footer';
import { ModalHeader } from './modal-header';
import { ModalTitle } from './modal-title';

function renderModalShorthand(props: ModalProps): JSX.Element {
  const {
    title,
    description,
    footer,
    hasHeaderDivider = false,
    hasFooterDivider = false,
    footerJustify = 'end',
    children,
  } = props;

  return (
    <>
      {title !== undefined || description !== undefined ? (
        <ModalHeader hasDivider={hasHeaderDivider}>
          {title === undefined ? null : <ModalTitle>{title}</ModalTitle>}
          {description === undefined ? null : <ModalDescription>{description}</ModalDescription>}
        </ModalHeader>
      ) : null}
      {children ? <ModalBody>{children}</ModalBody> : null}
      {footer === undefined ? null : (
        <ModalFooter hasDivider={hasFooterDivider} justify={footerJustify}>
          {footer}
        </ModalFooter>
      )}
    </>
  );
}

/**
 * Modal displays accessible dialogs, confirmations, and workflows above the page.
 * Built on React Aria `ModalOverlay` / `Modal` / `Dialog` with `@ideasui/overlay` z-index layering.
 * Supports both Compound (`Modal.Header`, `.Body`, `.Footer`) and Single Component (Shorthand) APIs.
 */
const ModalBase = forwardRef<HTMLDivElement, ModalProps>((props, reference): JSX.Element => {
  const {
    isOpen: controlledOpen,
    defaultOpen = false,
    onOpenChange,
    size = 'md',
    placement = 'center',
    backdrop = 'opaque',
    scrollBehavior = 'inside',
    role = 'dialog',
    isDismissable = true,
    isKeyboardDismissDisabled = false,
    hideCloseButton = false,
    title,
    description,
    footer,
    classNames,
    className,
    style,
    children,
  } = props;

  const autoId = useId();
  const descriptionId = `ideasui-modal-desc-${autoId}`;

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = controlledOpen ?? uncontrolledOpen;

  const handleOpenChange = useCallback(
    (next: boolean): void => {
      if (controlledOpen === undefined) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange],
  );

  const close = useCallback((): void => {
    handleOpenChange(false);
  }, [handleOpenChange]);

  const styles = useMemo(
    () => modalRecipe({ size, placement, backdrop, scrollBehavior }),
    [size, placement, backdrop, scrollBehavior],
  );

  const contextValue = useMemo(
    () => ({ size, descriptionId, close, styles, classNames }),
    [size, descriptionId, close, styles, classNames],
  );

  const hasShorthand = title !== undefined || description !== undefined || footer !== undefined;

  return (
    <ModalContext.Provider value={contextValue}>
      <AriaModalOverlay
        className={cn(styles.overlay(), classNames?.overlay)}
        data-slot="modal"
        isDismissable={isDismissable}
        isKeyboardDismissDisabled={isKeyboardDismissDisabled}
        isOpen={isOpen}
        shouldCloseOnInteractOutside={(element) =>
          !element.closest(
            '[data-slot="overlay-positioner"], [data-slot="select-popover"], [data-slot="dropdown-menu-content"]',
          )
        }
        onOpenChange={handleOpenChange}
      >
        <AriaModal
          ref={reference}
          className={cn(styles.dialog(), classNames?.dialog, className)}
          data-slot="modal-content"
          style={style}
        >
          <AriaDialog
            aria-describedby={descriptionId}
            className="relative flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden outline-none"
            role={role}
          >
            {hideCloseButton ? null : <ModalCloseButton />}
            {hasShorthand ? renderModalShorthand(props) : children}
          </AriaDialog>
        </AriaModal>
      </AriaModalOverlay>
    </ModalContext.Provider>
  );
});

ModalBase.displayName = 'IdeasUI.Modal';

export type ModalComponent = typeof ModalBase & {
  Header: typeof ModalHeader;
  Title: typeof ModalTitle;
  Description: typeof ModalDescription;
  Body: typeof ModalBody;
  Footer: typeof ModalFooter;
  CloseButton: typeof ModalCloseButton;
};

export const Modal = ModalBase as ModalComponent;

Modal.Header = ModalHeader;
Modal.Title = ModalTitle;
Modal.Description = ModalDescription;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
Modal.CloseButton = ModalCloseButton;
