'use client';

import type { GridItemProps, GridNumericCols, GridNumericRows, GridProps } from './grid.types';
import type { CSSProperties, ElementType, JSX, Ref } from 'react';

import { forwardRef, useMemo } from 'react';
import { Box } from '@ideasui/box';
import { grid as gridRecipe, gridItem as gridItemRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

function resolveRecipeCols(cols: GridProps['cols']): GridNumericCols | 'none' | undefined {
  if (cols === 'none') {
    return 'none';
  }
  if (typeof cols === 'number') {
    return cols;
  }

  return undefined;
}

function resolveRecipeRows(rows: GridProps['rows']): GridNumericRows | 'none' | undefined {
  if (rows === 'none') {
    return 'none';
  }
  if (typeof rows === 'number') {
    return rows;
  }

  return undefined;
}

function resolveGridInlineStyle(
  cols: GridProps['cols'],
  rows: GridProps['rows'],
  areas: string | undefined,
  baseStyle?: CSSProperties,
): CSSProperties | undefined {
  const stringCols = typeof cols === 'string' && cols !== 'none' ? cols : undefined;
  const stringRows = typeof rows === 'string' && rows !== 'none' ? rows : undefined;

  if (!stringCols && !stringRows && !areas) {
    return baseStyle;
  }

  return {
    ...(stringCols ? { gridTemplateColumns: stringCols } : {}),
    ...(stringRows ? { gridTemplateRows: stringRows } : {}),
    ...(areas ? { gridTemplateAreas: areas } : {}),
    ...baseStyle,
  };
}

/**
 * Grid is a two-dimensional CSS Grid layout primitive built on top of `Box`.
 * Supports equal numeric columns, custom CSS template strings, named areas,
 * auto-flow packing, and full `Box` prop passthrough.
 *
 * @example
 * ```tsx
 * <Grid cols={3} gap="6">
 *   <GridItem colSpan={2}>Wide</GridItem>
 *   <GridItem>Narrow</GridItem>
 * </Grid>
 * ```
 */
const GridInner = <T extends ElementType = 'div'>(
  props: GridProps<T>,
  reference: Ref<Element>,
): JSX.Element => {
  const {
    cols,
    rows,
    areas,
    gap,
    gapX,
    gapY,
    align = 'stretch',
    justify = 'stretch',
    alignContent,
    justifyContent,
    autoFlow = 'row',
    autoCols,
    autoRows,
    isInline = false,
    className,
    style,
    children,
    ...rest
  } = props;

  const recipeClass = useMemo(
    () =>
      gridRecipe({
        cols: resolveRecipeCols(cols),
        rows: resolveRecipeRows(rows),
        align,
        justify,
        alignContent,
        justifyContent,
        autoFlow,
        autoCols,
        autoRows,
        isInline,
      }),
    [
      cols,
      rows,
      align,
      justify,
      alignContent,
      justifyContent,
      autoFlow,
      autoCols,
      autoRows,
      isInline,
    ],
  );

  const mergedStyle = useMemo(
    () => resolveGridInlineStyle(cols, rows, areas, style),
    [cols, rows, areas, style],
  );

  return (
    <Box
      {...(rest as object)}
      ref={reference as Ref<HTMLDivElement>}
      className={cn(recipeClass, className)}
      data-slot="grid"
      display={isInline ? 'inline-grid' : 'grid'}
      gap={gap}
      gapX={gapX}
      gapY={gapY}
      style={mergedStyle}
    >
      {children}
    </Box>
  );
};

export type GridComponent = (<T extends ElementType = 'div'>(
  props: GridProps<T>,
) => JSX.Element) & {
  displayName?: string;
  Item: typeof GridItem;
};

export const Grid = forwardRef(GridInner) as unknown as GridComponent;

Grid.displayName = 'IdeasUI.Grid';

/**
 * GridItem controls placement, spanning, named area assignment, and self-alignment
 * for an individual cell inside a `Grid`.
 */
const GridItemInner = <T extends ElementType = 'div'>(
  props: GridItemProps<T>,
  reference: Ref<Element>,
): JSX.Element => {
  const {
    colSpan,
    rowSpan,
    colStart,
    colEnd,
    rowStart,
    rowEnd,
    area,
    alignSelf,
    justifySelf,
    className,
    style,
    children,
    ...rest
  } = props;

  const recipeClass = useMemo(
    () =>
      gridItemRecipe({
        colSpan,
        rowSpan,
        colStart,
        colEnd,
        rowStart,
        rowEnd,
        alignSelf,
        justifySelf,
      }),
    [colSpan, rowSpan, colStart, colEnd, rowStart, rowEnd, alignSelf, justifySelf],
  );

  const mergedStyle = useMemo(() => (area ? { gridArea: area, ...style } : style), [area, style]);

  return (
    <Box
      {...(rest as object)}
      ref={reference as Ref<HTMLDivElement>}
      className={cn(recipeClass, className)}
      data-slot="grid-item"
      style={mergedStyle}
    >
      {children}
    </Box>
  );
};

export const GridItem = forwardRef(GridItemInner) as (<T extends ElementType = 'div'>(
  props: GridItemProps<T>,
) => JSX.Element) & {
  displayName?: string;
};

GridItem.displayName = 'IdeasUI.GridItem';

Grid.Item = GridItem;
