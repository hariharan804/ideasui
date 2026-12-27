import type { AlertProps } from './alert.types';
import type { AlertContextValue } from './alert-context';

import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { alert } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { AlertAction } from './alert-action';
import { AlertCloseButton } from './alert-close-button';
import { AlertContent } from './alert-content';
import { AlertContext } from './alert-context';
import { AlertDescription } from './alert-description';
import { AlertIcon } from './alert-icon';
import { AlertTitle } from './alert-title';

interface AlertInnerProps extends Omit<AlertProps, 'isVisible' | 'defaultVisible' | 'onClose'> {
  readonly onDismiss: () => void;
}

const AlertInner = forwardRef<HTMLDivElement, AlertInnerProps>((props, ref) => {
  const {
    status = 'default',
    variant = 'soft',
    size = 'md',
    radius = 'lg',
    title,
    description,
    icon,
    hideIcon = false,
    action,
    isDismissable = false,
    closeLabel = 'Dismiss alert',
    role,
    className,
    classNames,
    slotProps,
    children,
    onDismiss,
    ...rest
  } = props;

  const styles = useMemo(
    () => alert({ status, variant, size, radius }),
    [status, variant, size, radius],
  );

  const contextValue = useMemo<AlertContextValue>(
    () => ({
      styles,
      status,
      classNames,
      slotProps,
      closeLabel,
      onDismiss,
    }),
    [styles, status, classNames, slotProps, closeLabel, onDismiss],
  );

  const resolvedRole = role ?? (status === 'danger' || status === 'warning' ? 'alert' : 'status');
  const resolvedAriaLive = resolvedRole === 'alert' ? 'assertive' : 'polite';

  return (
    <AlertContext.Provider value={contextValue}>
      <div
        ref={ref}
        aria-live={resolvedAriaLive}
        className={cn(styles.base(), classNames?.base, className)}
        data-slot="alert"
        data-status={status}
        data-variant={variant}
        role={resolvedRole}
        {...rest}
      >
        {children ?? (
          <>
            {!hideIcon && <AlertIcon>{icon}</AlertIcon>}
            {(title !== undefined || description !== undefined) && (
              <AlertContent>
                {title !== undefined && <AlertTitle>{title}</AlertTitle>}
                {description !== undefined && <AlertDescription>{description}</AlertDescription>}
              </AlertContent>
            )}
            {action !== undefined && <AlertAction>{action}</AlertAction>}
            {isDismissable ? <AlertCloseButton /> : null}
          </>
        )}
      </div>
    </AlertContext.Provider>
  );
});

AlertInner.displayName = 'IdeasUI.AlertInner';

const AlertRoot = forwardRef<HTMLDivElement, AlertProps>((props, ref) => {
  const { isVisible: controlledVisible, defaultVisible = true, onClose, ...rest } = props;

  const isControlled = controlledVisible !== undefined;
  const [internalVisible, setInternalVisible] = useState(defaultVisible);
  const visible = isControlled ? controlledVisible : internalVisible;

  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const handleDismiss = useCallback(() => {
    if (!isControlled) {
      setInternalVisible(false);
    }
    onCloseRef.current?.();
  }, [isControlled]);

  if (!visible) {
    return null;
  }

  return <AlertInner ref={ref} {...rest} onDismiss={handleDismiss} />;
});

AlertRoot.displayName = 'IdeasUI.Alert';

export type AlertComponent = typeof AlertRoot & {
  Icon: typeof AlertIcon;
  Content: typeof AlertContent;
  Title: typeof AlertTitle;
  Description: typeof AlertDescription;
  Action: typeof AlertAction;
  CloseButton: typeof AlertCloseButton;
};

export const Alert = Object.assign(AlertRoot, {
  Icon: AlertIcon,
  Content: AlertContent,
  Title: AlertTitle,
  Description: AlertDescription,
  Action: AlertAction,
  CloseButton: AlertCloseButton,
}) as AlertComponent;
