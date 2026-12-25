'use client';

import type { BoxProps } from './box.types';
import type { ElementType, JSX, Ref } from 'react';

import { forwardRef, useMemo } from 'react';
import { box as boxRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { resolveBoxLayoutClasses, resolveGridTemplateStyle } from './box.utils';

const DEFAULT_TAG = 'div';

const LAYOUT_PROP_KEYS = new Set<string>([
  'p',
  'px',
  'py',
  'pt',
  'pr',
  'pb',
  'pl',
  'm',
  'mx',
  'my',
  'mt',
  'mr',
  'mb',
  'ml',
  'gap',
  'gapX',
  'gapY',
  'w',
  'h',
  'minW',
  'minH',
  'maxW',
  'maxH',
  'cols',
  'rows',
]);

function splitLayoutProps(props: Record<string, unknown>): {
  layout: Record<string, unknown>;
  rest: Record<string, unknown>;
} {
  const layout: Record<string, unknown> = {};
  const rest: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(props)) {
    if (LAYOUT_PROP_KEYS.has(key)) {
      layout[key] = value;
    } else {
      rest[key] = value;
    }
  }

  return { layout, rest };
}

/**
 * Box is a polymorphic, theme-aware layout primitive that maps curated layout,
 * spacing, surface, border, radius, shadow, and positioning props to IdeasUI tokens.
 *
 * @example
 * ```tsx
 * <Box as="section" p="6" surface="raised" radius="lg" shadow="md">
 *   Content
 * </Box>
 * ```
 */
const BoxInner = <T extends ElementType = 'div'>(
  props: BoxProps<T>,
  reference: Ref<Element>,
): JSX.Element => {
  const {
    as,
    cols,
    rows,
    surface,
    border = false,
    borderColor = 'default',
    borderStyle = 'solid',
    radius,
    shadow,
    display,
    direction,
    align,
    justify,
    wrap,
    overflow,
    overflowX,
    overflowY,
    position,
    isDisabled = false,
    srOnly = false,
    className,
    classNames,
    slotProps,
    style,
    children,
    ...remaining
  } = props;

  const { layout, rest } = splitLayoutProps(remaining as Record<string, unknown>);
  const Component = (as ?? DEFAULT_TAG) as ElementType;

  const recipeClassName = useMemo(
    () =>
      boxRecipe({
        surface,
        radius,
        shadow,
        display,
        direction,
        align,
        justify,
        wrap,
        overflow,
        overflowX,
        overflowY,
        position,
        border: border ? true : undefined,
        borderColor: border ? borderColor : undefined,
        borderStyle: border ? borderStyle : undefined,
        isDisabled,
        srOnly,
      }),
    [
      surface,
      radius,
      shadow,
      display,
      direction,
      align,
      justify,
      wrap,
      overflow,
      overflowX,
      overflowY,
      position,
      border,
      borderColor,
      borderStyle,
      isDisabled,
      srOnly,
    ],
  );

  const layoutClassName = resolveBoxLayoutClasses({ ...layout, cols, rows });
  const baseSlotStyle = slotProps?.base?.style;
  const mergedStyle = useMemo(
    () =>
      resolveGridTemplateStyle(
        cols,
        rows,
        baseSlotStyle || style ? { ...baseSlotStyle, ...style } : undefined,
      ),
    [cols, rows, baseSlotStyle, style],
  );

  const ariaDisabled = isDisabled
    ? 'true'
    : (rest['aria-disabled'] as boolean | 'true' | 'false' | undefined);

  return (
    <Component
      ref={reference}
      {...slotProps?.base}
      {...rest}
      aria-disabled={ariaDisabled}
      className={cn(
        recipeClassName,
        layoutClassName,
        classNames?.base,
        slotProps?.base?.className,
        className,
      )}
      data-disabled={isDisabled || undefined}
      data-slot={(rest['data-slot'] as string | undefined) ?? 'box'}
      style={mergedStyle}
    >
      {children}
    </Component>
  );
};

export const Box = forwardRef(BoxInner) as (<T extends ElementType = 'div'>(
  props: BoxProps<T>,
) => JSX.Element) & {
  displayName?: string;
};

Box.displayName = 'IdeasUI.Box';
