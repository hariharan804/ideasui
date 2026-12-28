import type { DrawerContentProps } from './drawer.types';

import { forwardRef } from 'react';
import { Dialog, Modal, ModalOverlay } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useDrawerContext } from './drawer-context';

export const DrawerContent = forwardRef<HTMLDivElement, DrawerContentProps>(
  ({ className, children, 'aria-label': ariaLabel, ...rest }, ref) => {
    const {
      styles,
      placement,
      variant,
      isDismissable,
      isKeyboardDismissDisabled,
      classNames,
      slotProps,
      hasTrigger,
      isOpen,
      defaultOpen,
      onOpenChange,
    } = useDrawerContext('DrawerContent');

    const controlledOverlayProps = hasTrigger ? undefined : { isOpen, defaultOpen, onOpenChange };

    return (
      <ModalOverlay
        data-placement={placement}
        data-slot="drawer-overlay"
        data-variant={variant}
        isDismissable={isDismissable}
        isKeyboardDismissDisabled={isKeyboardDismissDisabled}
        {...controlledOverlayProps}
        {...slotProps?.overlay}
        className={cn(styles.overlay(), classNames?.overlay, slotProps?.overlay?.className)}
      >
        <Modal
          ref={ref}
          data-placement={placement}
          data-slot="drawer-content"
          data-variant={variant}
          isDismissable={isDismissable}
          isKeyboardDismissDisabled={isKeyboardDismissDisabled}
          {...slotProps?.content}
          {...rest}
          className={cn(
            styles.content(),
            classNames?.content,
            slotProps?.content?.className,
            className,
          )}
        >
          <Dialog
            aria-label={ariaLabel}
            data-slot="drawer-dialog"
            {...slotProps?.dialog}
            className={cn(styles.dialog(), classNames?.dialog, slotProps?.dialog?.className)}
          >
            {children}
          </Dialog>
        </Modal>
      </ModalOverlay>
    );
  },
);

DrawerContent.displayName = 'IdeasUI.DrawerContent';
