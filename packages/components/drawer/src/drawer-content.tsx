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
      hasTrigger,
      isOpen,
      defaultOpen,
      onOpenChange,
    } = useDrawerContext('DrawerContent');

    const controlledOverlayProps = hasTrigger ? undefined : { isOpen, defaultOpen, onOpenChange };

    return (
      <ModalOverlay
        className={cn(styles.overlay(), classNames?.overlay)}
        data-placement={placement}
        data-slot="drawer-overlay"
        data-variant={variant}
        isDismissable={isDismissable}
        isKeyboardDismissDisabled={isKeyboardDismissDisabled}
        {...controlledOverlayProps}
      >
        <Modal
          ref={ref}
          className={cn(styles.content(), classNames?.content, className)}
          data-placement={placement}
          data-slot="drawer-content"
          data-variant={variant}
          isDismissable={isDismissable}
          isKeyboardDismissDisabled={isKeyboardDismissDisabled}
          {...rest}
        >
          <Dialog
            aria-label={ariaLabel}
            className={cn(styles.dialog(), classNames?.dialog)}
            data-slot="drawer-dialog"
          >
            {children}
          </Dialog>
        </Modal>
      </ModalOverlay>
    );
  },
);

DrawerContent.displayName = 'IdeasUI.DrawerContent';
