import type {
  ToastAction,
  ToastClassNames,
  ToastIcons,
  ToastItem,
  ToastPosition,
} from './toast.types';
import type { CSSProperties, ReactElement, ReactNode } from 'react';

import { memo, useLayoutEffect, useMemo, useRef } from 'react';
import { toast as toastRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { CloseIcon, ToastIconSlot } from './toast-icons';
import { removeToastById } from './toast-store';
import { useToastItem } from './use-toast-item';

function isToastAction(value: ToastAction | ReactNode): value is ToastAction {
  return (
    typeof value === 'object' &&
    value !== null &&
    'label' in value &&
    'onClick' in value &&
    typeof (value as ToastAction).onClick === 'function'
  );
}

interface ActionControlProps {
  readonly id: string | number;
  readonly control: ToastAction | ReactNode;
  readonly slot: 'toast-action' | 'toast-cancel';
  readonly className: string;
  readonly style?: CSSProperties;
}

function ToastActionControl({
  id,
  control,
  slot,
  className,
  style,
}: Readonly<ActionControlProps>): ReactElement {
  if (!isToastAction(control)) {
    return (
      <span data-slot={slot} style={style}>
        {control}
      </span>
    );
  }

  return (
    <button
      className={className}
      data-slot={slot}
      style={style}
      type="button"
      onClick={(event) => {
        control.onClick(event);
        if (!event.defaultPrevented) {
          removeToastById(id, 'dismiss');
        }
      }}
    >
      {control.label}
    </button>
  );
}

function ToastActionsRow({
  item,
  styles,
  toasterClassNames,
}: Readonly<{
  item: ToastItem;
  styles: ReturnType<typeof toastRecipe>;
  toasterClassNames?: ToastClassNames;
}>): ReactElement | null {
  if (item.action === undefined && item.cancel === undefined) {
    return null;
  }

  return (
    <div
      className={cn(styles.actions(), toasterClassNames?.actions, item.classNames?.actions)}
      data-slot="toast-actions"
    >
      {item.action !== undefined && (
        <ToastActionControl
          className={cn(styles.action(), toasterClassNames?.action, item.classNames?.action)}
          control={item.action}
          id={item.id}
          slot="toast-action"
          style={item.actionButtonStyle}
        />
      )}
      {item.cancel !== undefined && (
        <ToastActionControl
          className={cn(styles.cancel(), toasterClassNames?.cancel, item.classNames?.cancel)}
          control={item.cancel}
          id={item.id}
          slot="toast-cancel"
          style={item.cancelButtonStyle}
        />
      )}
    </div>
  );
}

interface ToastItemBodyProps {
  readonly item: ToastItem;
  readonly styles: ReturnType<typeof toastRecipe>;
  readonly closeButton: boolean;
  readonly dismissible: boolean;
  readonly toasterIcons?: ToastIcons;
  readonly toasterClassNames?: ToastClassNames;
  readonly onDismiss: () => void;
}

function ToastItemBody({
  item,
  styles,
  closeButton,
  dismissible,
  toasterIcons,
  toasterClassNames,
  onDismiss,
}: Readonly<ToastItemBodyProps>): ReactElement {
  const role = item.type === 'error' || item.type === 'warning' ? 'alert' : 'status';

  return (
    <>
      <ToastIconSlot
        className={cn(styles.icon(), toasterClassNames?.icon, item.classNames?.icon)}
        customIcon={item.icon}
        toasterIcons={toasterIcons}
        type={item.type}
      />
      <div
        aria-live={role === 'alert' ? 'assertive' : 'polite'}
        className={cn(styles.content(), toasterClassNames?.content, item.classNames?.content)}
        data-slot="toast-content"
        role={role}
      >
        {item.title !== undefined && (
          <div
            className={cn(styles.title(), toasterClassNames?.title, item.classNames?.title)}
            data-slot="toast-title"
          >
            {item.title}
          </div>
        )}
        {item.description !== undefined && (
          <div
            className={cn(
              styles.description(),
              toasterClassNames?.description,
              item.classNames?.description,
            )}
            data-slot="toast-description"
          >
            {item.description}
          </div>
        )}
        <ToastActionsRow item={item} styles={styles} toasterClassNames={toasterClassNames} />
      </div>
      {closeButton && dismissible ? (
        <button
          aria-label="Close toast"
          className={cn(
            styles.closeButton(),
            toasterClassNames?.closeButton,
            item.classNames?.closeButton,
          )}
          data-slot="toast-close-button"
          type="button"
          onClick={onDismiss}
        >
          {toasterIcons?.close ?? <CloseIcon />}
        </button>
      ) : null}
    </>
  );
}

interface ToastItemViewProps {
  readonly item: ToastItem;
  readonly index: number;
  readonly expandedOffset: number;
  readonly isExpanded: boolean;
  readonly isPaused: boolean;
  readonly position: ToastPosition;
  readonly richColors: boolean;
  readonly defaultCloseButton: boolean;
  readonly defaultInvert: boolean;
  readonly defaultDuration: number;
  readonly toasterIcons?: ToastIcons;
  readonly toasterClassNames?: ToastClassNames;
  readonly onHeightChange?: (id: string | number, height: number) => void;
}

function ToastItemViewComponent(props: Readonly<ToastItemViewProps>): ReactElement {
  const {
    item,
    index,
    expandedOffset,
    isExpanded,
    isPaused,
    position,
    richColors,
    defaultCloseButton,
    defaultInvert,
    defaultDuration,
    toasterIcons,
    toasterClassNames,
    onHeightChange,
  } = props;

  const itemRef = useRef<HTMLLIElement>(null);
  const duration = item.duration ?? defaultDuration;
  const closeButton = item.closeButton ?? defaultCloseButton;
  const invert = item.invert ?? defaultInvert;
  const dismissible = item.dismissible ?? true;

  const isTop = position.startsWith('top');
  const sign = isTop ? 1 : -1;
  const stackOffset = isExpanded ? expandedOffset : index * 12;
  const baseScale = isExpanded ? 1 : Math.max(0.9, 1 - index * 0.04);
  const baseTranslateY = sign * stackOffset;
  const isCompact =
    item.jsx === undefined &&
    item.description === undefined &&
    item.action === undefined &&
    item.cancel === undefined;

  useLayoutEffect(() => {
    const el = itemRef.current;

    if (!el || !onHeightChange) {
      return;
    }

    const measure = (): void => {
      const measured = Math.ceil(el.getBoundingClientRect().height);

      if (measured > 0) {
        onHeightChange(item.id, measured);
      }
    };

    measure();

    if (typeof ResizeObserver === 'undefined') {
      return;
    }

    const observer = new ResizeObserver(measure);

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [item.id, onHeightChange]);

  const { handleDismiss, handlePointerDown, handlePointerMove, handlePointerUp } = useToastItem({
    id: item.id,
    createdAt: item.createdAt,
    duration,
    isPaused,
    dismissible,
    position,
    baseTranslateY,
    baseScale,
  });

  const styles = useMemo(
    () => toastRecipe({ position, type: item.type, richColors, invert }),
    [position, item.type, richColors, invert],
  );

  return (
    <li
      ref={itemRef}
      className={cn(
        styles.toast(),
        isCompact && 'items-center',
        toasterClassNames?.toast,
        item.classNames?.toast,
      )}
      data-index={index}
      data-invert={invert || undefined}
      data-mounted="true"
      data-position={position}
      data-rich-colors={richColors || undefined}
      data-slot="toast"
      data-testid={item.testId}
      data-type={item.type}
      style={{
        position: 'absolute',
        insetInlineStart: 0,
        insetInlineEnd: 0,
        insetBlockStart: isTop ? 0 : undefined,
        insetBlockEnd: isTop ? undefined : 0,
        zIndex: 100 - index,
        opacity: 1,
        transformOrigin: isTop ? 'top center' : 'bottom center',
        transform: `translate3d(0px, ${baseTranslateY}px, 0) scale(${baseScale})`,
      }}
      onLostPointerCapture={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      {item.jsx ?? (
        <ToastItemBody
          closeButton={closeButton}
          dismissible={dismissible}
          item={item}
          styles={styles}
          toasterClassNames={toasterClassNames}
          toasterIcons={toasterIcons}
          onDismiss={handleDismiss}
        />
      )}
    </li>
  );
}

export const ToastItemView = memo(ToastItemViewComponent);
ToastItemView.displayName = 'IdeasUI.ToastItem';
