import type { DrawerProps } from './drawer.types';
import type { DrawerContextValue } from './drawer-context';
import type { ReactElement } from 'react';

import { Children, isValidElement, useEffect, useMemo, useRef } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { drawer } from '@ideasui/theme/recipes';

import { DrawerBody } from './drawer-body';
import { DrawerCloseButton } from './drawer-close-button';
import { DrawerContent } from './drawer-content';
import { DrawerContext } from './drawer-context';
import { DrawerDescription } from './drawer-description';
import { DrawerFooter } from './drawer-footer';
import { DrawerHeader } from './drawer-header';
import { DrawerTitle } from './drawer-title';
import { DrawerTrigger } from './drawer-trigger';

function DrawerRoot(props: Readonly<DrawerProps>): ReactElement {
  const {
    placement = 'end',
    variant = 'default',
    size = 'md',
    backdrop = 'blur',
    isOpen,
    defaultOpen,
    onOpenChange,
    isDismissable = true,
    isKeyboardDismissDisabled = false,
    showCloseButton = true,
    classNames,
    slotProps,
    children,
  } = props;

  const hasTrigger = useMemo(
    () =>
      Children.toArray(children).some(
        (child) => isValidElement(child) && child.type === DrawerTrigger,
      ),
    [children],
  );

  const onOpenChangeRef = useRef(onOpenChange);

  useEffect(() => {
    onOpenChangeRef.current = onOpenChange;
  }, [onOpenChange]);

  const stableOnOpenChange = useMemo(
    () => (open: boolean) => {
      onOpenChangeRef.current?.(open);
    },
    [],
  );

  const styles = useMemo(
    () => drawer({ placement, variant, size, backdrop }),
    [placement, variant, size, backdrop],
  );

  const contextValue = useMemo<DrawerContextValue>(
    () => ({
      styles,
      placement,
      variant,
      isDismissable,
      isKeyboardDismissDisabled,
      showCloseButton,
      classNames,
      slotProps,
      hasTrigger,
      isOpen,
      defaultOpen,
      onOpenChange: stableOnOpenChange,
    }),
    [
      styles,
      placement,
      variant,
      isDismissable,
      isKeyboardDismissDisabled,
      showCloseButton,
      classNames,
      slotProps,
      hasTrigger,
      isOpen,
      defaultOpen,
      stableOnOpenChange,
    ],
  );

  return (
    <DrawerContext.Provider value={contextValue}>
      {hasTrigger ? (
        <DialogTrigger defaultOpen={defaultOpen} isOpen={isOpen} onOpenChange={stableOnOpenChange}>
          {children}
        </DialogTrigger>
      ) : (
        children
      )}
    </DrawerContext.Provider>
  );
}

DrawerRoot.displayName = 'IdeasUI.Drawer';

export type DrawerComponent = typeof DrawerRoot & {
  Trigger: typeof DrawerTrigger;
  Content: typeof DrawerContent;
  Header: typeof DrawerHeader;
  Title: typeof DrawerTitle;
  Description: typeof DrawerDescription;
  Body: typeof DrawerBody;
  Footer: typeof DrawerFooter;
  CloseButton: typeof DrawerCloseButton;
};

export const Drawer = Object.assign(DrawerRoot, {
  Trigger: DrawerTrigger,
  Content: DrawerContent,
  Header: DrawerHeader,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Body: DrawerBody,
  Footer: DrawerFooter,
  CloseButton: DrawerCloseButton,
}) as DrawerComponent;
