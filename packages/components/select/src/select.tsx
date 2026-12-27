'use client';

import type { SelectOptionConfig, SelectProps } from './select.types';
import type { JSX, ReactNode } from 'react';
import type { Key } from 'react-aria-components';

import { forwardRef, useCallback, useId, useMemo, useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { select as selectRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { resolveLabelScope, resolveValueScope } from './resolve-scope';
import { SelectContext } from './select-context';
import { SelectDescription } from './select-description';
import { SelectError } from './select-error';
import { SelectLabel } from './select-label';
import { SelectListBox } from './select-listbox';
import { SelectOption } from './select-option';
import { SelectPopover } from './select-popover';
import { SelectSection } from './select-section';
import { SelectTrigger } from './select-trigger';
import { SelectValue } from './select-value';

function toKeySet(
  mode: 'single' | 'multiple',
  singleKey: Key | null | undefined,
  multiKeys: Iterable<Key> | undefined,
): Set<Key> {
  if (mode === 'multiple') {
    return new Set<Key>(multiKeys);
  }

  return singleKey === null || singleKey === undefined ? new Set<Key>() : new Set<Key>([singleKey]);
}

function buildInitialLabels<T extends object>(
  items: readonly T[] | undefined,
  labelScope: SelectProps<T>['labelScope'],
  valueScope: SelectProps<T>['valueScope'],
): Map<Key, ReactNode> {
  const map = new Map<Key, ReactNode>();

  if (!items) {
    return map;
  }
  for (const [index, item] of items.entries()) {
    map.set(resolveValueScope(item, valueScope, index), resolveLabelScope(item, labelScope));
  }

  return map;
}

function useSelectLabelRegistry<T extends object>(
  items: readonly T[] | undefined,
  labelScope: SelectProps<T>['labelScope'],
  valueScope: SelectProps<T>['valueScope'],
): {
  readonly labelMap: Map<Key, ReactNode>;
  readonly registerLabel: (key: Key, node: ReactNode) => void;
} {
  const [registeredLabels, setRegisteredLabels] = useState<Map<Key, ReactNode>>(() => new Map());

  const registerLabel = useCallback((key: Key, node: ReactNode): void => {
    setRegisteredLabels((previous) => {
      if (previous.get(key) === node) {
        return previous;
      }
      const next = new Map(previous);

      next.set(key, node);

      return next;
    });
  }, []);

  const labelMap = useMemo(() => {
    const merged = buildInitialLabels(items, labelScope, valueScope);

    for (const [k, v] of registeredLabels.entries()) {
      if (!merged.has(k)) {
        merged.set(k, v);
      }
    }

    return merged;
  }, [items, labelScope, valueScope, registeredLabels]);

  return { labelMap, registerLabel };
}

function useSelectSelection(props: SelectProps<SelectOptionConfig>): {
  readonly isOpen: boolean;
  readonly setIsOpen: (next: boolean) => void;
  readonly selectedKeys: Set<Key>;
  readonly handleSelectionChange: (nextKeys: Set<Key>) => void;
  readonly removeKey: (key: Key) => void;
} {
  const {
    selectionMode = 'single',
    selectedKey: controlledSingleKey,
    defaultSelectedKey,
    onSelectionChange: onSingleChange,
    selectedKeys: controlledMultiKeys,
    defaultSelectedKeys,
    onSelectedKeysChange: onMultiChange,
    isOpen: controlledOpen,
    defaultOpen = false,
    onOpenChange,
    isDisabled = false,
    isReadOnly = false,
  } = props;

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = controlledOpen ?? uncontrolledOpen;

  const setIsOpen = useCallback(
    (next: boolean): void => {
      if (isDisabled || isReadOnly) {
        return;
      }
      if (controlledOpen === undefined) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [controlledOpen, isDisabled, isReadOnly, onOpenChange],
  );

  const [uncontrolledKeys, setUncontrolledKeys] = useState<Set<Key>>(() =>
    toKeySet(selectionMode, defaultSelectedKey, defaultSelectedKeys),
  );
  const isControlledSelection =
    selectionMode === 'multiple'
      ? controlledMultiKeys !== undefined
      : controlledSingleKey !== undefined;

  const selectedKeys = useMemo(
    () =>
      isControlledSelection
        ? toKeySet(selectionMode, controlledSingleKey, controlledMultiKeys)
        : uncontrolledKeys,
    [
      isControlledSelection,
      selectionMode,
      controlledSingleKey,
      controlledMultiKeys,
      uncontrolledKeys,
    ],
  );

  const handleSelectionChange = useCallback(
    (nextKeys: Set<Key>): void => {
      if (isDisabled || isReadOnly) {
        return;
      }
      if (!isControlledSelection) {
        setUncontrolledKeys(nextKeys);
      }
      if (selectionMode === 'multiple') {
        onMultiChange?.(nextKeys);
      } else {
        onSingleChange?.([...nextKeys][0] ?? null);
      }
    },
    [isDisabled, isReadOnly, isControlledSelection, selectionMode, onMultiChange, onSingleChange],
  );

  const removeKey = useCallback(
    (key: Key): void => {
      const next = new Set(selectedKeys);

      next.delete(key);
      handleSelectionChange(next);
    },
    [selectedKeys, handleSelectionChange],
  );

  return { isOpen, setIsOpen, selectedKeys, handleSelectionChange, removeKey };
}

function renderShorthandBody(props: SelectProps<SelectOptionConfig>): JSX.Element {
  const {
    label,
    placeholder = 'Select an option',
    description,
    errorMessage,
    items,
    labelScope,
    valueScope,
    startContent,
    endContent,
    slotProps,
  } = props;

  return (
    <>
      {label ? <SelectLabel>{label}</SelectLabel> : null}
      <SelectTrigger endContent={endContent} startContent={startContent}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectPopover {...slotProps?.popover}>
        <SelectListBox>
          {(items ?? []).map((item, index) => {
            const key = resolveValueScope(item, valueScope, index);
            const itemLabel = resolveLabelScope(item, labelScope);

            return (
              <SelectOption
                key={key}
                description={item.description}
                endContent={item.endContent}
                id={key}
                isDisabled={item.isDisabled}
                startContent={item.startContent}
                textValue={
                  item.textValue ?? (typeof itemLabel === 'string' ? itemLabel : String(key))
                }
              >
                {itemLabel}
              </SelectOption>
            );
          })}
        </SelectListBox>
      </SelectPopover>
      {description ? <SelectDescription>{description}</SelectDescription> : null}
      {errorMessage ? <SelectError>{errorMessage}</SelectError> : null}
    </>
  );
}

const SELECT_OWN_PROP_KEYS = new Set([
  'id',
  'name',
  'variant',
  'labelVariant',
  'size',
  'selectionMode',
  'label',
  'placeholder',
  'description',
  'errorMessage',
  'items',
  'labelScope',
  'valueScope',
  'selectedKey',
  'defaultSelectedKey',
  'onSelectionChange',
  'selectedKeys',
  'defaultSelectedKeys',
  'onSelectedKeysChange',
  'maxVisibleChips',
  'disabledKeys',
  'isOpen',
  'defaultOpen',
  'onOpenChange',
  'placement',
  'shouldFlip',
  'isKeyboardDismissDisabled',
  'startContent',
  'endContent',
  'isDisabled',
  'isReadOnly',
  'isRequired',
  'isInvalid',
  'classNames',
  'slotProps',
  'className',
  'style',
  'children',
]);

function pickDomProps(props: SelectProps<SelectOptionConfig>): Record<string, unknown> {
  const domProps: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(props)) {
    if (!SELECT_OWN_PROP_KEYS.has(key)) {
      domProps[key] = value;
    }
  }

  return domProps;
}

/**
 * Select supports single and multiple selection, InputField prop parity,
 * auto-flip `@ideasui/overlay` positioning, `labelScope`/`valueScope`,
 * and both Compound and Single Component (Shorthand) APIs.
 */
const SelectBase = forwardRef<HTMLDivElement, SelectProps<SelectOptionConfig>>(
  (props, reference): JSX.Element => {
    const {
      id,
      name,
      variant = 'outline',
      labelVariant = 'default',
      size = 'md',
      selectionMode = 'single',
      placeholder = 'Select an option',
      items,
      labelScope,
      valueScope,
      maxVisibleChips,
      disabledKeys,
      placement = 'bottom start',
      shouldFlip = true,
      isKeyboardDismissDisabled = false,
      isDisabled = false,
      isReadOnly = false,
      isRequired = false,
      isInvalid = false,
      classNames,
      slotProps,
      className,
      style,
      children,
    } = props;

    const rest = pickDomProps(props);

    const autoId = useId();
    const triggerId = id ?? `ideasui-select-${autoId}`;
    const labelId = `${triggerId}-label`;
    const descriptionId = `${triggerId}-description`;
    const errorId = `${triggerId}-error`;

    const { isOpen, setIsOpen, selectedKeys, handleSelectionChange, removeKey } =
      useSelectSelection(props);
    const { labelMap, registerLabel } = useSelectLabelRegistry(items, labelScope, valueScope);
    const styles = useMemo(
      () => selectRecipe({ variant, size, labelVariant, isOpen, isInvalid, isDisabled }),
      [variant, size, labelVariant, isOpen, isInvalid, isDisabled],
    );

    const contextValue = useMemo(
      () => ({
        triggerId,
        labelId,
        descriptionId,
        errorId,
        variant,
        labelVariant,
        size,
        selectionMode,
        placeholder,
        isOpen,
        setIsOpen,
        selectedKeys,
        onSelectionChange: handleSelectionChange,
        removeKey,
        disabledKeys,
        labelMap,
        registerLabel,
        maxVisibleChips,
        placement,
        shouldFlip,
        isKeyboardDismissDisabled,
        isDisabled,
        isReadOnly,
        isRequired,
        isInvalid,
        styles,
        classNames,
      }),
      [
        triggerId,
        labelId,
        descriptionId,
        errorId,
        variant,
        labelVariant,
        size,
        selectionMode,
        placeholder,
        isOpen,
        setIsOpen,
        selectedKeys,
        handleSelectionChange,
        removeKey,
        disabledKeys,
        labelMap,
        registerLabel,
        maxVisibleChips,
        placement,
        shouldFlip,
        isKeyboardDismissDisabled,
        isDisabled,
        isReadOnly,
        isRequired,
        isInvalid,
        styles,
        classNames,
      ],
    );

    return (
      <SelectContext.Provider value={contextValue}>
        <div
          {...slotProps?.root}
          {...rest}
          ref={reference}
          className={cn(styles.root(), classNames?.root, className)}
          data-disabled={isDisabled || undefined}
          data-invalid={isInvalid || undefined}
          data-open={isOpen || undefined}
          data-slot="select"
          style={style}
        >
          {name ? <input name={name} type="hidden" value={[...selectedKeys].join(',')} /> : null}
          <DialogTrigger isOpen={isOpen} onOpenChange={setIsOpen}>
            {children ?? renderShorthandBody(props)}
          </DialogTrigger>
        </div>
      </SelectContext.Provider>
    );
  },
);

SelectBase.displayName = 'IdeasUI.Select';

export type SelectComponent = typeof SelectBase & {
  Label: typeof SelectLabel;
  Trigger: typeof SelectTrigger;
  Value: typeof SelectValue;
  Popover: typeof SelectPopover;
  ListBox: typeof SelectListBox;
  Option: typeof SelectOption;
  Section: typeof SelectSection;
  Description: typeof SelectDescription;
  Error: typeof SelectError;
};

export const Select = SelectBase as SelectComponent;

Select.Label = SelectLabel;
Select.Trigger = SelectTrigger;
Select.Value = SelectValue;
Select.Popover = SelectPopover;
Select.ListBox = SelectListBox;
Select.Option = SelectOption;
Select.Section = SelectSection;
Select.Description = SelectDescription;
Select.Error = SelectError;
