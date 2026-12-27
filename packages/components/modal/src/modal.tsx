'use client';

import type { ModalProps } from './modal.types';
import type { UseBottomSheetDragReturn } from './use-bottom-sheet';
import type { JSX } from 'react';

import { forwardRef, useCallback, useId, useState } from 'react';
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
import {
  resolveBreakpointPx,
  useBottomSheetDrag,
  useIsBelowBreakpoint,
  useMergedDialogRef,
  usePreventWindowScroll,
} from './use-bottom-sheet';

const DEFAULT_DISMISS_HEIGHT_THRESHOLD = 100;

function resolveModalLayout(
  placement: NonNullable<ModalProps['placement']>,
  mobilePlacement: NonNullable<ModalProps['mobilePlacement']>,
  showHandle: boolean,
  isBelowBreakpoint: boolean,
): { effectivePlacement: NonNullable<ModalProps['placement']>; shouldShowHandle: boolean } {
  const effectivePlacement =
    mobilePlacement === 'bottom' && isBelowBreakpoint ? 'bottom-sheet' : placement;
  const shouldShowHandle =
    showHandle && (effectivePlacement === 'bottom-sheet' || mobilePlacement !== 'bottom');

  return { effectivePlacement, shouldShowHandle };
}

function renderModalHandle(
  shouldShowHandle: boolean,
  canDragSheet: boolean,
  className: string,
  dragHandlers: UseBottomSheetDragReturn,
): JSX.Element | null {
  if (!shouldShowHandle) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={className}
      data-draggable={canDragSheet ? 'true' : undefined}
      data-slot="modal-handle"
      onPointerCancel={dragHandlers.onPointerCancel}
      onPointerDown={dragHandlers.onPointerDown}
      onPointerMove={dragHandlers.onPointerMove}
      onPointerUp={dragHandlers.onPointerUp}
    />
  );
}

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
    mobilePlacement = 'auto',
    mobileBreakpoint = 640,
    showHandle = false,
    isSheetDraggable = true,
    dismissHeightThreshold = DEFAULT_DISMISS_HEIGHT_THRESHOLD,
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

  usePreventWindowScroll(isOpen);

  const { internalDialogRef, setDialogRef } = useMergedDialogRef(reference);
  const breakpointPx = resolveBreakpointPx(mobileBreakpoint);
  const isBelowBreakpoint = useIsBelowBreakpoint(mobilePlacement === 'bottom', breakpointPx);
  const { effectivePlacement, shouldShowHandle } = resolveModalLayout(
    placement,
    mobilePlacement,
    showHandle,
    isBelowBreakpoint,
  );
  const canDragSheet = effectivePlacement === 'bottom-sheet' && isSheetDraggable;
  const dragHandlers = useBottomSheetDrag({
    enabled: canDragSheet,
    isOpen,
    dismissHeightThreshold,
    dialogRef: internalDialogRef,
    onDismiss: close,
  });

  const styles = modalRecipe({
    size,
    placement: effectivePlacement,
    backdrop,
    scrollBehavior,
  });

  const contextValue = { size, descriptionId, close, styles, classNames };
  const hasShorthand = title !== undefined || description !== undefined || footer !== undefined;

  return (
    <ModalContext.Provider value={contextValue}>
      <AriaModalOverlay
        className={cn(styles.overlay(), classNames?.overlay)}
        data-mobile-breakpoint={breakpointPx}
        data-mobile-placement={mobilePlacement}
        data-placement={effectivePlacement}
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
          ref={setDialogRef}
          className={cn(styles.dialog(), classNames?.dialog, className)}
          data-slot="modal-content"
          style={style}
        >
          <AriaDialog
            aria-describedby={descriptionId}
            className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden outline-none"
            role={role}
          >
            {renderModalHandle(
              shouldShowHandle,
              canDragSheet,
              cn(styles.handle(), classNames?.handle),
              dragHandlers,
            )}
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
