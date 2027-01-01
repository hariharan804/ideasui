import type { BoxOwnProps, BoxSizing, BoxSpacing } from './box.types';
import type { CSSProperties } from 'react';

import { cn } from '@ideasui/utils';

type SpacingPrefix =
  | 'p'
  | 'px'
  | 'py'
  | 'pt'
  | 'pr'
  | 'pb'
  | 'pl'
  | 'm'
  | 'mx'
  | 'my'
  | 'mt'
  | 'mr'
  | 'mb'
  | 'ml'
  | 'gap'
  | 'gap-x'
  | 'gap-y';

type SizingPrefix = 'w' | 'h' | 'min-w' | 'min-h' | 'max-w' | 'max-h';

const SPACING_VALUES: readonly BoxSpacing[] = [
  '0',
  'px',
  '0.5',
  '1',
  '1.5',
  '2',
  '2.5',
  '3',
  '3.5',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '14',
  '16',
  '20',
  '24',
  '28',
  '32',
  '36',
  '40',
  '44',
  '48',
  '52',
  '56',
  '60',
  '64',
  '72',
  '80',
  '96',
  'auto',
];

const EXTRA_SIZING_VALUES: readonly BoxSizing[] = [
  'full',
  'screen',
  'svh',
  'lvh',
  'dvh',
  'min',
  'max',
  'fit',
  'prose',
  '1/2',
  '1/3',
  '2/3',
  '1/4',
  '3/4',
];

const SPACING_SET = new Set<string>(SPACING_VALUES);
const SIZING_SET = new Set<string>([...SPACING_VALUES, ...EXTRA_SIZING_VALUES]);

const GRID_COLS_CLASS: Readonly<Record<number, string>> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  7: 'grid-cols-7',
  8: 'grid-cols-8',
  9: 'grid-cols-9',
  10: 'grid-cols-10',
  11: 'grid-cols-11',
  12: 'grid-cols-12',
};

const GRID_ROWS_CLASS: Readonly<Record<number, string>> = {
  1: 'grid-rows-1',
  2: 'grid-rows-2',
  3: 'grid-rows-3',
  4: 'grid-rows-4',
  5: 'grid-rows-5',
  6: 'grid-rows-6',
};

/**
 * Formats a spacing utility class when the value belongs to the scale.
 */
function spacingClass(prefix: SpacingPrefix, value?: BoxSpacing): string {
  if (!value || !SPACING_SET.has(value)) {
    return '';
  }

  return `${prefix}-${value}`;
}

/**
 * Formats a sizing utility class when the value belongs to the scale.
 */
function sizingClass(prefix: SizingPrefix, value?: BoxSizing): string {
  if (!value || !SIZING_SET.has(value)) {
    return '';
  }

  return `${prefix}-${value}`;
}

export interface BoxLayoutProps {
  readonly p?: NonNullable<BoxOwnProps['p']>;
  readonly px?: NonNullable<BoxOwnProps['px']>;
  readonly py?: NonNullable<BoxOwnProps['py']>;
  readonly pt?: NonNullable<BoxOwnProps['pt']>;
  readonly pr?: NonNullable<BoxOwnProps['pr']>;
  readonly pb?: NonNullable<BoxOwnProps['pb']>;
  readonly pl?: NonNullable<BoxOwnProps['pl']>;
  readonly m?: NonNullable<BoxOwnProps['m']>;
  readonly mx?: NonNullable<BoxOwnProps['mx']>;
  readonly my?: NonNullable<BoxOwnProps['my']>;
  readonly mt?: NonNullable<BoxOwnProps['mt']>;
  readonly mr?: NonNullable<BoxOwnProps['mr']>;
  readonly mb?: NonNullable<BoxOwnProps['mb']>;
  readonly ml?: NonNullable<BoxOwnProps['ml']>;
  readonly gap?: NonNullable<BoxOwnProps['gap']>;
  readonly gapX?: NonNullable<BoxOwnProps['gapX']>;
  readonly gapY?: NonNullable<BoxOwnProps['gapY']>;
  readonly w?: NonNullable<BoxOwnProps['w']>;
  readonly h?: NonNullable<BoxOwnProps['h']>;
  readonly minW?: NonNullable<BoxOwnProps['minW']>;
  readonly minH?: NonNullable<BoxOwnProps['minH']>;
  readonly maxW?: NonNullable<BoxOwnProps['maxW']>;
  readonly maxH?: NonNullable<BoxOwnProps['maxH']>;
  readonly cols?: NonNullable<BoxOwnProps['cols']>;
  readonly rows?: NonNullable<BoxOwnProps['rows']>;
}

/**
 * Builds combined spacing, sizing, and grid utility class names for Box.
 */
export function resolveBoxLayoutClasses(props: BoxLayoutProps): string {
  const colsClass = typeof props.cols === 'number' ? (GRID_COLS_CLASS[props.cols] ?? '') : '';
  const rowsClass = typeof props.rows === 'number' ? (GRID_ROWS_CLASS[props.rows] ?? '') : '';

  return cn(
    spacingClass('p', props.p),
    spacingClass('px', props.px),
    spacingClass('py', props.py),
    spacingClass('pt', props.pt),
    spacingClass('pr', props.pr),
    spacingClass('pb', props.pb),
    spacingClass('pl', props.pl),
    spacingClass('m', props.m),
    spacingClass('mx', props.mx),
    spacingClass('my', props.my),
    spacingClass('mt', props.mt),
    spacingClass('mr', props.mr),
    spacingClass('mb', props.mb),
    spacingClass('ml', props.ml),
    spacingClass('gap', props.gap),
    spacingClass('gap-x', props.gapX),
    spacingClass('gap-y', props.gapY),
    sizingClass('w', props.w),
    sizingClass('h', props.h),
    sizingClass('min-w', props.minW),
    sizingClass('min-h', props.minH),
    sizingClass('max-w', props.maxW),
    sizingClass('max-h', props.maxH),
    colsClass,
    rowsClass,
  );
}

/**
 * Computes inline CSS overrides for arbitrary string `cols` / `rows` grid templates.
 */
export function resolveGridTemplateStyle(
  cols: number | string | undefined,
  rows: number | string | undefined,
  baseStyle?: CSSProperties,
): CSSProperties | undefined {
  const hasCustomCols = typeof cols === 'string' && cols.length > 0;
  const hasCustomRows = typeof rows === 'string' && rows.length > 0;

  if (!hasCustomCols && !hasCustomRows) {
    return baseStyle;
  }

  return {
    ...baseStyle,
    ...(hasCustomCols ? { gridTemplateColumns: cols } : {}),
    ...(hasCustomRows ? { gridTemplateRows: rows } : {}),
  };
}
