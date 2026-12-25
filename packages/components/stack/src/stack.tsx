'use client';

import type { HStackProps, StackProps, VStackProps } from './stack.types';
import type { ElementType, HTMLAttributes, JSX, ReactNode, Ref } from 'react';

import { Children, forwardRef, isValidElement, useMemo } from 'react';
import { Box } from '@ideasui/box';
import { stack as stackRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

interface InjectDividersOptions {
  readonly children: ReactNode;
  readonly divider: ReactNode;
  readonly dividerClassName: string;
  readonly dividerSlotProps?: HTMLAttributes<HTMLSpanElement>;
}

/**
 * Injects a visual divider wrapper between each valid React element child.
 * Null, undefined, boolean, and empty children are excluded before injection.
 */
function injectDividers({
  children,
  divider,
  dividerClassName,
  dividerSlotProps,
}: InjectDividersOptions): ReactNode[] {
  const validChildren = Children.toArray(children).filter(isValidElement);

  return validChildren.flatMap((child, index) => {
    if (index >= validChildren.length - 1) {
      return [child];
    }

    const dividerKey = child.key ?? `index-${index}`;

    return [
      child,
      <span
        key={`stack-divider-${String(dividerKey)}`}
        {...dividerSlotProps}
        aria-hidden="true"
        className={cn(dividerClassName, dividerSlotProps?.className)}
        data-slot="stack-divider"
      >
        {divider}
      </span>,
    ];
  });
}

/**
 * Stack is a one-dimensional flex layout primitive built on top of `Box`.
 * Supports configurable axis, spacing, alignment, justification, wrapping, and divider injection.
 *
 * @example
 * ```tsx
 * <Stack gap="4">
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 * </Stack>
 * ```
 */
const StackInner = <T extends ElementType = 'div'>(
  props: StackProps<T>,
  reference: Ref<Element>,
): JSX.Element => {
  const {
    direction = 'column',
    gap,
    align = 'stretch',
    justify = 'start',
    wrap = 'nowrap',
    isInline = false,
    divider,
    className,
    classNames,
    slotProps,
    children,
    ...rest
  } = props;

  const styles = useMemo(
    () => stackRecipe({ direction, align, justify, wrap, isInline }),
    [direction, align, justify, wrap, isInline],
  );

  const rootClassName = cn(styles.base(), classNames?.base, slotProps?.base?.className, className);
  const dividerClassName = cn(styles.divider(), classNames?.divider);

  const resolvedChildren = divider
    ? injectDividers({
        children,
        divider,
        dividerClassName,
        dividerSlotProps: slotProps?.divider,
      })
    : children;

  return (
    <Box
      {...(slotProps?.base as object)}
      {...(rest as object)}
      ref={reference as Ref<HTMLDivElement>}
      align={align}
      className={rootClassName}
      data-slot="stack"
      direction={direction}
      display={isInline ? 'inline-flex' : 'flex'}
      gap={gap}
      justify={justify}
      wrap={wrap}
    >
      {resolvedChildren}
    </Box>
  );
};

export type StackComponent = (<T extends ElementType = 'div'>(
  props: StackProps<T>,
) => JSX.Element) & {
  displayName?: string;
  H: typeof HStack;
  V: typeof VStack;
};

export const Stack = forwardRef(StackInner) as unknown as StackComponent;

Stack.displayName = 'IdeasUI.Stack';

/**
 * HStack is a horizontal Stack convenience alias (`direction="row"`, default `align="center"`).
 */
const HStackInner = <T extends ElementType = 'div'>(
  props: HStackProps<T>,
  reference: Ref<Element>,
): JSX.Element => {
  const { align = 'center', ...rest } = props;

  return (
    <Stack
      {...(rest as StackProps<T>)}
      ref={reference as Ref<HTMLDivElement>}
      align={align}
      direction="row"
    />
  );
};

export const HStack = forwardRef(HStackInner) as (<T extends ElementType = 'div'>(
  props: HStackProps<T>,
) => JSX.Element) & {
  displayName?: string;
};

HStack.displayName = 'IdeasUI.HStack';

/**
 * VStack is a vertical Stack convenience alias (`direction="column"`, default `align="stretch"`).
 */
const VStackInner = <T extends ElementType = 'div'>(
  props: VStackProps<T>,
  reference: Ref<Element>,
): JSX.Element => {
  const { align = 'stretch', ...rest } = props;

  return (
    <Stack
      {...(rest as StackProps<T>)}
      ref={reference as Ref<HTMLDivElement>}
      align={align}
      direction="column"
    />
  );
};

export const VStack = forwardRef(VStackInner) as (<T extends ElementType = 'div'>(
  props: VStackProps<T>,
) => JSX.Element) & {
  displayName?: string;
};

VStack.displayName = 'IdeasUI.VStack';

Stack.H = HStack;
Stack.V = VStack;
