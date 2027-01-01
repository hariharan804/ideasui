'use client';

import type { ModalProps } from './modal.types';
import type { UseBottomSheetDragReturn } from './use-bottom-sheet';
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
    slotProps,
    children,
  } = props;

  return (
    <>
      {title !== undefined || description !== undefined ? (
        <ModalHeader hasDivider={hasHeaderDivider} {...slotProps?.header}>
          {title === undefined ? null : <ModalTitle {...slotProps?.title}>{title}</ModalTitle>}
          {description === undefined ? null : (
            <ModalDescription {...slotProps?.description}>{description}</ModalDescription>
          )}
        </ModalHeader>
      ) : null}
      {children ? <ModalBody {...slotProps?.body}>{children}</ModalBody> : null}
      {footer === undefined ? null : (
        <ModalFooter hasDivider={hasFooterDivider} justify={footerJustify} {...slotProps?.footer}>
          {footer}
        </ModalFooter>
      )}
    </>
  );
}

function resolveModalSlotStyles(
  styles: ReturnType<typeof modalRecipe>,
  classNames: ModalProps['classNames'],
  slotProps: ModalProps['slotProps'],
  className: ModalProps['className'],
  style: ModalProps['style'],
): {
  overlayClass: string;
  dialogClass: string;
  handleClass: string;
  dialogStyle: ModalProps['style'];
} {
  return {
    overlayClass: cn(styles.overlay(), classNames?.overlay, slotProps?.overlay?.className),
    dialogClass: cn(styles.dialog(), classNames?.dialog, slotProps?.dialog?.className, className),
    handleClass: cn(styles.handle(), classNames?.handle, slotProps?.handle?.className),
    dialogStyle: slotProps?.dialog?.style ? { ...slotProps.dialog.style, ...style } : style,
  };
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
    slotProps,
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

  const { overlayClass, dialogClass, handleClass, dialogStyle } = resolveModalSlotStyles(
    styles,
    classNames,
    slotProps,
    className,
    style,
  );
  const contextValue = useMemo(
    () => ({ size, descriptionId, close, styles, classNames }),
    [size, descriptionId, close, styles, classNames],
  );
  const hasShorthand = title !== undefined || description !== undefined || footer !== undefined;

  return (
    <ModalContext.Provider value={contextValue}>
      <AriaModalOverlay
        {...(slotProps?.overlay as Record<string, unknown> | undefined)}
        className={overlayClass}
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
          {...(slotProps?.dialog as Record<string, unknown> | undefined)}
          ref={setDialogRef}
          className={dialogClass}
          data-slot="modal-content"
          style={dialogStyle}
        >
          <AriaDialog
            aria-describedby={descriptionId}
            className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden outline-none"
            role={role}
          >
            {renderModalHandle(shouldShowHandle, canDragSheet, handleClass, dragHandlers)}
            {hideCloseButton ? null : <ModalCloseButton {...slotProps?.closeButton} />}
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
